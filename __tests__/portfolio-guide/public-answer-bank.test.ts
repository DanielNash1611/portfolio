import assert from "node:assert/strict";
import test from "node:test";
import entries from "@/content/projects/public-guide-answers.json";
import { getGuideSurfaceContext } from "@/lib/portfolio-agent/catalog";
import { getPortfolioContext } from "@/lib/portfolio-guide/context";
import { handlePortfolioGuideRequest } from "@/lib/portfolio-guide/http";
import { findPublicQuickAnswer } from "@/lib/portfolio-guide/public-answer-bank";
import { generatePortfolioGuideResponse } from "@/lib/portfolio-guide/service";
import type { CopilotRequest } from "@/lib/portfolio-guide/types";

function request(slug: string, message: string, extra: Partial<CopilotRequest> = {}): CopilotRequest {
  const page = getGuideSurfaceContext(slug);
  assert.ok(page, slug);
  return {
    pageContext: page,
    scope: "auto",
    portfolioContext: getPortfolioContext(),
    message,
    sessionContext: { visitedPages: [], clickedPrompts: [], askedQuestions: [], inferredInterestTags: [] },
    ...extra,
  };
}
const prioritization = "How did Daniel standardize prioritization?";
const source = "product-philosophy";

test("every reviewed question returns only its scoped, currently pinned public evidence", () => {
  assert.equal(entries.length, 12);
  assert.equal(new Set(entries.map(({ id }) => id)).size, entries.length);
  for (const entry of entries) {
    for (const entrySlug of entry.entrySlugs) {
      for (const question of entry.questions) {
        const answer = findPublicQuickAnswer(request(entrySlug, question));
        assert.equal(answer?.id, entry.id, `${entrySlug}: ${question}`);
        assert.equal(answer!.response.citations?.[0].url, getGuideSurfaceContext(entry.page)?.href);
        assert.equal(answer!.response.citations?.[0].kind, "portfolio");
        assert.equal(answer!.response.evidenceMeta?.publicAnswerId, entry.id);
        assert.equal(answer!.response.evidenceMeta?.resumeCustomizerEvidenceUsed, false);
      }
    }
  }
});

test("loose, multi-part, personalized, and out-of-scope questions do not share an answer", () => {
  assert.equal(findPublicQuickAnswer(request(source, " HOW did Daniel standardize   prioritization!? "))?.id, "product-practices-prioritization");
  for (const question of [
    "How did Daniel standardize prioritization in Snowflake?",
    "How did Daniel standardize prioritization and how many PMs adopted it?",
    "How did Daniel standardize prioritization? Here is my JD: prioritize the next release.",
    "Did Daniel fail to standardize prioritization?",
    "Who actually made those prioritization decisions?",
  ]) assert.equal(findPublicQuickAnswer(request(source, question)), undefined, question);
  assert.equal(findPublicQuickAnswer(request("checkout-redesign", prioritization)), undefined);
  assert.equal(findPublicQuickAnswer(request(source, prioritization, { scope: "portfolio" })), undefined);
  assert.equal(findPublicQuickAnswer(request(source, prioritization, { entryPoint: "webmcp" })), undefined);
  const scoped = request(source, prioritization);
  scoped.sessionContext.visitorIntent = { rawInput: "Product Platform Director" };
  assert.equal(findPublicQuickAnswer(scoped), undefined);
});

test("revised or withdrawn public proof invalidates a reviewed answer", () => {
  const input = request(source, prioritization);
  assert.ok(findPublicQuickAnswer(input));
  assert.equal(findPublicQuickAnswer(input, () => null), undefined);
  const edited = structuredClone(input.pageContext);
  edited.authoredSections![3].snippets[1] = "No longer an approved claim.";
  assert.equal(findPublicQuickAnswer(input, () => edited), undefined);
});

test("a public match works with no provider key and leaves other questions on the normal route", async () => {
  let generations = 0;
  const finishLogs: unknown[] = [];
  const override = {
    logger: { start: async () => {}, finish: async (item: unknown) => { finishLogs.push(item); } },
    getApiKey: () => undefined,
    generateResponse: async () => { generations++; throw Error("Must not call a model"); },
  };
  const match = await handlePortfolioGuideRequest(request(source, prioritization), override);
  const miss = await handlePortfolioGuideRequest(request(source, "Who had final approval on hiring staff in your department?"), override);
  assert.equal(match.status, 200);
  assert.equal(miss.status, 503);
  assert.equal(generations, 0);
  assert.match(JSON.stringify(finishLogs[0]), /reviewed-public-answer/);
  assert.match(JSON.stringify(match.body), /RICE/);
});

test("a reviewed answer streams before an optional deeper lookup and skips the initial model call", async (t) => {
  let release!: (value: Response) => void;
  const evidence = new Promise<Response>((resolve) => { release = resolve; });
  t.mock.method(globalThis, "fetch", async () => evidence);
  let emit!: (value: string) => void;
  const first = new Promise<string>((resolve) => { emit = resolve; });
  let modelCalls = 0;
  const result = handlePortfolioGuideRequest(request(source, prioritization), {
    logger: { start: async () => {}, finish: async () => {} },
    getApiKey: () => "synthetic",
    getEvidenceEnabled: () => true,
    getEvidenceApiKey: () => "synthetic",
    getEvidenceApiUrl: () => "https://synthetic.invalid",
    onFirstAnswer: (answer) => emit(answer.answer),
    generateResponse: (input, config) => generatePortfolioGuideResponse(input, {
      ...config,
      client: { responses: { create: async () => { modelCalls++; throw Error("No model for an empty deep result"); } } } as never,
    }),
  });
  const firstAnswer = await first;
  assert.match(firstAnswer, /RICE/);
  release(Response.json({ answerability: "none", evidence: [] }));
  assert.equal((await result).status, 200);
  assert.equal(modelCalls, 0);
});
