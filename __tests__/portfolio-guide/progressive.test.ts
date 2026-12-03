import assert from "node:assert/strict";
import test from "node:test";
import { getGuideSurfaceContext } from "@/lib/portfolio-agent/catalog";
import { getPortfolioContext } from "@/lib/portfolio-guide/context";
import { createPortfolioGuideConversationStore } from "@/lib/portfolio-guide/conversation-store";
import { generatePortfolioGuideResponse } from "@/lib/portfolio-guide/service";
import { createGuideStream, GUIDE_STREAM_TYPE, readGuideTurn } from "@/lib/portfolio-guide/progressive-transport";
import type { CopilotRequest } from "@/lib/portfolio-guide/types";

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => { resolve = done; });
  return { promise, resolve };
}
const request: CopilotRequest = {
  scope: "auto",
  pageContext: getGuideSurfaceContext("product-philosophy")!,
  portfolioContext: getPortfolioContext(),
  message: "How did Daniel standardize prioritization?",
  sessionContext: { visitedPages: [], clickedPrompts: [], askedQuestions: [], inferredInterestTags: [] },
};
const firstIds = ["product-philosophy:prioritization", "product-philosophy:operating-value"];
const approved = {
  id: "verified-proof",
  projectId: "product-philosophy",
  project: "Synthetic Product Practices",
  claim: "Synthetic extra detail that directly answers the question.",
  claimBoundaries: ["This is a synthetic source and does not show measured impact."],
  visibility: "public_safe",
  sourceAudit: { status: "verified" },
  sources: [{ title: "Public context", kind: "portfolio", url: "https://www.danielnash.co/thinking/product-philosophy" }],
};

test("the public answer arrives while a single scoped career lookup is still running; a new cited answer follows", async (t) => {
  const remote = deferred<Response>();
  const firstSeen = deferred<string>();
  const stages: string[] = [];
  const lookupCalls: Array<Record<string, unknown>> = [];
  t.mock.method(globalThis, "fetch", async (_: string, init: RequestInit) => {
    lookupCalls.push(JSON.parse(init.body as string));
    return remote.promise;
  });
  const stream = createGuideStream(new AbortController().signal, async (first, signal) => {
    const result = await generatePortfolioGuideResponse(request, {
      apiKey: "fake",
      signal,
      evidenceConfig: { apiKey: "fake", apiUrl: "https://synthetic.invalid" },
      onFirstAnswer: first,
      client: { responses: { create: async (params: { text: { format: { name: string } }; input: { content: string }[] }) => {
        const input = JSON.parse(params.input[1].content);
        stages.push(params.text.format.name);
        if (params.text.format.name === "career_follow_up") {
          assert.deepEqual(input.candidates.map((item: { id: string }) => item.id), ["verified-proof"]);
          return { output_text: '{"ids":["verified-proof"]}' };
        }
        assert.doesNotMatch(JSON.stringify(input), /Synthetic extra detail/);
        return { output_text: JSON.stringify({ blockIds: firstIds }) };
      } } } as never,
    });
    return result.response;
  });
  const finish = readGuideTurn(new Response(stream, { headers: { "Content-Type": GUIDE_STREAM_TYPE } }), (result) => firstSeen.resolve(result.answer!));
  assert.match(await firstSeen.promise, /RICE/);
  assert.equal(lookupCalls.length, 1);
  assert.equal(stages.length, 1);
  assert.deepEqual(lookupCalls[0].context, { source: "portfolio_chatbot", questionScope: "project", targetProjectId: "product-philosophy", currentPortfolioPage: "product-philosophy" });
  remote.resolve(Response.json({ answerability: "high", confidence: "high", evidence: [
    approved,
    { ...approved, id: "duplicate" },
    { ...approved, id: "different-project", projectId: "elsewhere", sources: [], claim: "Unrelated project detail." },
    { ...approved, id: "private", visibility: "private", claim: "Private detail." },
    { ...approved, id: "unverified", sourceAudit: { status: "unverified" }, claim: "Unverified detail." },
    { ...approved, id: "repeat", claim: "Gave teams a shared language for comparing work, aligning across functions, and connecting delivery to impact." },
  ] }));
  const completed = await finish;
  assert.equal(stages.length, 2);
  assert.match(completed.answer!, /RICE/);
  assert.equal(completed.evidenceFollowUp?.citations[0].sourceId, "career:verified-proof");
  assert.match(completed.evidenceFollowUp!.answer, /does not show measured impact/);
  assert.doesNotMatch(completed.evidenceFollowUp!.answer, /private|unverified|unrelated/i);
});

test("lookup deadline ends only the optional search and does not replace or repeat the initial answer", async (t) => {
  const deadline = new AbortController();
  t.mock.method(AbortSignal, "timeout", (ms: number) => {
    assert.equal(ms, 30_000);
    return deadline.signal;
  });
  t.mock.method(globalThis, "fetch", async (_: string, init: RequestInit) => {
    return new Promise<Response>((_, reject) => init.signal!.addEventListener("abort", () => reject(init.signal!.reason), { once: true }));
  });
  let firstAnswer = "";
  let modelCalls = 0;
  const result = await generatePortfolioGuideResponse(request, {
    apiKey: "fake",
    evidenceConfig: { apiKey: "fake", apiUrl: "https://synthetic.invalid", timeoutMs: 4_000 },
    onFirstAnswer: ({ answer }) => {
      firstAnswer = answer;
      deadline.abort(new DOMException("Synthetic retrieval timeout", "TimeoutError"));
    },
    client: { responses: { create: async () => {
      modelCalls++;
      return { output_text: JSON.stringify({ blockIds: firstIds }) };
    } } } as never,
  });
  assert.match(firstAnswer, /RICE/);
  assert.equal(result.response.answer, firstAnswer);
  assert.equal(result.response.evidenceFollowUp, undefined);
  assert.equal(result.response.evidenceMeta?.evidenceUnavailableReason, "timeout");
  assert.equal(modelCalls, 1);
});

test("stream cancel aborts optional work, and completed durable history preserves one question and both replies", async () => {
  const abortSeen = deferred<boolean>();
  const stream = createGuideStream(new AbortController().signal, async (first, signal) => {
    first({ answer: "Initial." });
    await new Promise<void>((done) => signal.addEventListener("abort", () => {
      abortSeen.resolve(true);
      done();
    }, { once: true }));
    return { answer: "Initial." };
  });
  const reader = stream.getReader();
  const first = await reader.read();
  assert.match(new TextDecoder().decode(first.value), /"type":"first"/);
  await reader.cancel();
  assert.equal(await abortSeen.promise, true);
  const store = createPortfolioGuideConversationStore({ sql: { query: async () => [{
    id: "turn", prompt_text: "Question", assistant_text: "First",
    page_slug: "product-philosophy", created_at: "2026-12-03T16:00:00Z",
    evidence_follow_up: { answer: "More", citations: [] },
  }] } });
  const messages = await store.loadMessages("test");
  assert.deepEqual(messages.map(({ role, content }) => [role, content]), [["user", "Question"], ["assistant", "First"], ["assistant", "More"]]);
  assert.equal(messages[2].id, "turn:assistant:evidence");
  assert.equal(messages[2].evidenceFollowUp, true);
});
