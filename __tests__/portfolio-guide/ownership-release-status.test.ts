import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import fixture from "./fixtures/ownership-release-status.json";
import {
  getPageContextBySlug,
  getPortfolioContext,
} from "../../lib/portfolio-guide/context";
import {
  renderClaimSelection,
  blockExcerpt,
  pageClaimBlocks,
  type ClaimBlock,
} from "../../lib/portfolio-guide/factual-answers";
import {
  getPortfolioSearchCatalog,
  getPortfolioSearchDocuments,
} from "../../lib/portfolio-guide/search";
import {
  buildIndex,
  hashText,
  validIndex,
  type EmbeddingIndex,
} from "../../lib/search/hybrid";
import type { CopilotRequest } from "../../lib/portfolio-guide/types";

const request: CopilotRequest = {
  message: fixture.question,
  scope: "portfolio",
  pageContext: getPageContextBySlug(fixture.pageSlug)!,
  portfolioContext: {
    ...getPortfolioContext(),
    recommendations: { currentPage: [], projectLinked: [], broader: [] },
  },
  sessionContext: {
    visitedPages: [],
    clickedPrompts: [],
    askedQuestions: [],
    inferredInterestTags: [],
  },
};

test("saved ownership selection repairs only the dated release qualifier, preserving credit and limits", (t) => {
  let calls = 0;
  t.mock.method(globalThis, "fetch", async () => {
    calls++;
    throw Error("No inference for a saved-capture regression");
  });
  const render = (blocks: ClaimBlock[]) =>
    renderClaimSelection({
      request,
      blocks,
      rawText: fixture.rawText,
      relatedPages: fixture.relatedPages,
    });
  const original = render(fixture.originalBlocks as ClaimBlock[]);
  assert.equal(original.response.answer, fixture.originalAnswer);
  const current = getPortfolioSearchCatalog();
  const blocks = fixture.originalBlocks.map(
    (old) => current.find((b) => b.id === old.id)!,
  );
  assert.ok(blocks.every(Boolean));
  const revised = render(blocks);
  const oldQualifier = fixture.originalBlocks.find(
    (b) => b.id === "ai-career-operating-system:ownership",
  )!.qualifications[0];
  const newQualifier = blocks.find(
    (b) => b.id === "ai-career-operating-system:ownership",
  )!.qualifications[0];
  assert.equal(
    revised.response.answer,
    fixture.originalAnswer.replace(oldQualifier, newQualifier),
  );
  assert.equal(revised.status, "selected-blocks");
  assert.deepEqual(revised.selectedIds, JSON.parse(fixture.rawText).blockIds);
  for (const b of blocks)
    assert.ok(revised.response.answer.includes(blockExcerpt(b)));
  assert.match(
    revised.response.answer,
    /AI development agents assisted implementation/,
  );
  assert.match(revised.response.answer, /no claim of sole hand-coding/);
  assert.match(revised.response.answer, /Deployed source includes authenticated resume jobs/);
  assert.match(
    revised.response.answer,
    /career-evidence backend has a verified synthetic hybrid result/,
  );
  assert.match(
    revised.response.answer,
    /Portfolio retrieval remains opt-in/,
  );
  assert.match(
    revised.response.answer,
    /no end-to-end production answer-quality result is established/,
  );
  assert.doesNotMatch(
    revised.response.answer,
    /Decisions routing and career retrieval remain local or unshipped/,
  );
  assert.equal(calls, 0);
});

test("release-status source contracts retain both authored blocks after boundary hash refresh", () => {
  const blocks = pageClaimBlocks(
    getPageContextBySlug("ai-career-operating-system")!,
  );
  assert.ok(
    blocks.some((b) => b.id === "ai-career-operating-system:ownership"),
  );
  assert.ok(
    blocks.some((b) => b.id === "ai-career-operating-system:retrieval"),
  );
});

test("historical fixture preserves compatible texts after the approved page refresh", () => {
  const documents = getPortfolioSearchDocuments().filter((doc) => !["contact-center-roadmap", "digitalfusion"].includes(doc.projectId));
  assert.equal(documents.length, 76);
  const old = fixture.originalPortfolioDocumentHashes as Record<string, string>;
  const changed = documents
    .filter((d) => old[d.id] !== hashText(d.text))
    .map((d) => d.id)
    .sort();
  assert.deepEqual(changed, [
  "ai-career-operating-system:evaluation",
  "ai-career-operating-system:ownership",
  "ai-career-operating-system:page-aware-guide-release",
  "ai-career-operating-system:perspective",
  "ai-career-operating-system:private-local-profile",
  "ai-career-operating-system:retrieval",
  "chatgpt-enterprise:evidence-0",
  "chatgpt-enterprise:evidence-1",
  "chatgpt-enterprise:evidence-2",
  "chatgpt-enterprise:evidence-3",
  "chatgpt-enterprise:evidence-4",
  "chatgpt-enterprise:evidence-5",
  "chatgpt-enterprise:ownership",
  "chatgpt-enterprise:perspective",
  "immunology-scout:evidence-0",
  "immunology-scout:evidence-1",
  "immunology-scout:evidence-2",
  "immunology-scout:evidence-3",
  "immunology-scout:ownership",
  "immunology-scout:perspective",
  "oms-chatgpt-app:evidence-0",
  "oms-chatgpt-app:evidence-1",
  "oms-chatgpt-app:evidence-2",
  "oms-chatgpt-app:ownership",
  "oms-chatgpt-app:perspective",
  "tabletop-symphony:evidence-2",
  "tabletop-symphony:evidence-3",
  "zimmer-ai-prototypes:evidence-0",
  "zimmer-ai-prototypes:evidence-1",
  "zimmer-ai-prototypes:evidence-2",
  "zimmer-ai-prototypes:evidence-3",
  "zimmer-ai-prototypes:ownership"
]);
  assert.equal(documents.length - changed.length, 44);
});

test("reconciled corpus replaces every stale text and preserves every compatible cached vector", async (t) => {
  const docs = getPortfolioSearchDocuments().filter((doc) => !["contact-center-roadmap", "digitalfusion"].includes(doc.projectId));
  const previous: EmbeddingIndex = JSON.parse(
    readFileSync("content/search-index/portfolio-cache.json", "utf8"),
  );
  assert.equal(previous.records.length, 61);
  assert.equal(
    validIndex(previous, docs),
    false,
    "A partial cache cannot be a complete runtime index",
  );
  const missing = docs.filter(
    (d) =>
      !previous.records.some(
        (r) => r.id === d.id && r.hash === hashText(d.text),
      ),
  );
  assert.deepEqual(missing.map((d) => d.id).sort(), [
  "ai-career-operating-system:evaluation",
  "ai-career-operating-system:ownership",
  "ai-career-operating-system:page-aware-guide-release",
  "ai-career-operating-system:perspective",
  "ai-career-operating-system:retrieval",
  "chatgpt-enterprise:evidence-0",
  "chatgpt-enterprise:evidence-1",
  "chatgpt-enterprise:evidence-2",
  "chatgpt-enterprise:evidence-3",
  "chatgpt-enterprise:evidence-4",
  "chatgpt-enterprise:evidence-5",
  "chatgpt-enterprise:ownership",
  "chatgpt-enterprise:perspective",
  "immunology-scout:evidence-0",
  "immunology-scout:evidence-1",
  "immunology-scout:evidence-2",
  "immunology-scout:evidence-3",
  "immunology-scout:ownership",
  "immunology-scout:perspective",
  "oms-chatgpt-app:evidence-0",
  "oms-chatgpt-app:evidence-1",
  "oms-chatgpt-app:evidence-2",
  "oms-chatgpt-app:ownership",
  "oms-chatgpt-app:perspective",
  "tabletop-symphony:evidence-2",
  "tabletop-symphony:evidence-3",
  "zimmer-ai-prototypes:evidence-0",
  "zimmer-ai-prototypes:evidence-1",
  "zimmer-ai-prototypes:evidence-2",
  "zimmer-ai-prototypes:evidence-3",
  "zimmer-ai-prototypes:ownership"
]);
  assert.equal(
    missing.reduce((sum, d) => sum + Buffer.byteLength(d.text), 0),
    29800,
  );
  const reusable = previous.records.filter((record) =>
    docs.some((doc) => doc.id === record.id && record.hash === hashText(doc.text)),
  );
  const stale = previous.records.filter((record) => !reusable.includes(record));
  assert.equal(reusable.length, 45);
  assert.deepEqual(stale.map((record) => record.id), ["tabletop-symphony:evidence-2", "chatgpt-enterprise:evidence-0", "chatgpt-enterprise:evidence-1", "chatgpt-enterprise:evidence-2", "chatgpt-enterprise:perspective", "chatgpt-enterprise:ownership", "ai-career-operating-system:evaluation", "immunology-scout:evidence-0", "immunology-scout:evidence-1", "immunology-scout:ownership", "immunology-scout:perspective", "oms-chatgpt-app:evidence-0", "oms-chatgpt-app:evidence-1", "oms-chatgpt-app:evidence-2", "oms-chatgpt-app:ownership", "oms-chatgpt-app:perspective"]);
  let attempts = 0;
  t.mock.method(
    globalThis,
    "fetch",
    async (url: RequestInfo | URL, init?: RequestInit) => {
      attempts++;
      assert.equal(String(url), "https://api.openai.com/v1/embeddings");
      const body = JSON.parse(String(init?.body));
      assert.deepEqual(body, {
        model: "text-embedding-3-small",
        input: missing.map((d) => d.text),
      });
      // Synthetic vectors test assembly/validation only, never semantic quality.
      return new Response(
        JSON.stringify({
          data: missing.map((_, index) => ({
            index,
            embedding: Array(1536).fill(index + 1),
          })),
        }),
        { status: 200 },
      );
    },
  );
  const index = await buildIndex(docs, "SYNTHETIC_ONLY", previous, 1);
  assert.equal(attempts, 1);
  assert.equal(validIndex(index, docs), true);
  for (const record of reusable)
    assert.deepEqual(
      index.records.find((r) => r.id === record.id),
      record,
    );
  for (const record of stale) {
    const replacement = index.records.find((r) => r.id === record.id)!;
    assert.equal(replacement.hash, hashText(docs.find((doc) => doc.id === record.id)!.text));
    assert.notEqual(replacement.hash, record.hash);
    assert.notDeepEqual(replacement.vector, record.vector);
  }
});

test("current refresh stops after the first synthetic denial without retry", async (t) => {
  const previous = JSON.parse(
    readFileSync("content/search-index/portfolio-cache.json", "utf8"),
  );
  let attempts = 0;
  t.mock.method(globalThis, "fetch", async () => {
    attempts++;
    return new Response("synthetic denied", { status: 429 });
  });
  await assert.rejects(
    buildIndex(getPortfolioSearchDocuments(), "SYNTHETIC_ONLY", previous, 1),
    /429/,
  );
  assert.equal(attempts, 1);
});
