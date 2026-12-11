import test from "node:test";
import assert from "node:assert/strict";
import { getPageContextBySlug } from "../../lib/portfolio-guide/context";
import { pageClaimBlocks } from "../../lib/portfolio-guide/factual-answers";
import { getPublicProductRecord } from "../../lib/portfolio-guide/public-product-evidence";

test("enterprise ownership credits the grassroots COE separately from Champions", () => {
  const page = getPageContextBySlug("chatgpt-enterprise")!;
  const ownership = pageClaimBlocks(page).find((block) => block.id === "chatgpt-enterprise:ownership");
  assert.match(ownership!.claims.join(" "), /grassroots ChatGPT Center of Excellence and continued running it after leadership backed it/);
  const championBoundary = page.evidenceHighlights?.find((item) => item.label === "ChatGPT Center of Excellence ownership")?.detail;
  assert.match(championBoundary ?? "", /40\+ figure refers to the separate ChatGPT Champions program, not COE headcount/);
});

test("the page-aware Guide release evidence distinguishes feature count from outcomes", () => {
  const page = getPageContextBySlug("ai-career-operating-system")!;
  const release = pageClaimBlocks(page).find((block) => block.id === "ai-career-operating-system:page-aware-guide-release");
  assert.match(release!.claims.join(" "), /12 reviewed answers.+not a measured speed or quality improvement.+off at launch/);
});

test("reader case evidence describes exact selections and saved highlights without advertising public access", () => {
  for (const id of ["original-reader-edition-navigation-public-description", "lds-exegesis-fixture-mcp"]) {
    const record = getPublicProductRecord(id)!;
    assert.match(record.claim, /private standalone/i);
    assert.match(record.claim, /exact words/);
    assert.match(record.claim, /saved highlight/);
    assert.match([record.claim, ...record.boundaries].join(" "), /extension is a separate private test/);
    assert.doesNotMatch(record.claim, /https?:/);
  }
});
