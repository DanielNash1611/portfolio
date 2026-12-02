import assert from "node:assert/strict";
import test from "node:test";
import {
  digitalFusion,
  digitalFusionBoundary,
  digitalFusionClaim,
} from "@/content/projects/digitalfusion";
import { getPublicSurfaceCatalog } from "@/lib/portfolio-agent/catalog";
import {
  getPageContextBySlug,
  getPortfolioContext,
} from "@/lib/portfolio-guide/context";
import {
  buildClaimInventory,
  pageClaimBlocks,
  renderClaimSelection,
} from "@/lib/portfolio-guide/factual-answers";
import { getNamedProjectIds } from "@/lib/portfolio-guide/project-references";
import { makeRoleEvidenceSearch } from "@/lib/portfolio-guide/role-fit-evidence";
import { getPortfolioSearchDocuments } from "@/lib/portfolio-guide/search";

test("DigitalFusion has a canonical work link and scoped Guide blocks", () => {
  const page = getPageContextBySlug("digitalfusion");
  assert.ok(page);
  assert.equal(page.href, digitalFusion.href);
  assert.ok(
    getPublicSurfaceCatalog().some((work) => work.href === digitalFusion.href),
  );
  assert.deepEqual(
    getNamedProjectIds("What was Daniel responsible for at Digital Fusion?"),
    ["digitalfusion"],
  );
  const blocks = pageClaimBlocks(page);
  const ordering = blocks.find(
    (block) => block.id === "digitalfusion:ordering",
  );
  assert.deepEqual(ordering?.claims, [digitalFusionClaim]);
  assert.ok(ordering?.qualifications.includes(digitalFusionBoundary));
  assert.match(
    ordering?.qualifications.join(" ") ?? "",
    /not the artists’ sales channel/,
  );
  assert.match(
    blocks.find((b) => b.id === "digitalfusion:handoffs")?.qualifications[0] ??
      "",
    /does not establish automated invoice issuance/,
  );
  assert.equal(
    getPortfolioSearchDocuments().filter(({ id }) =>
      id.startsWith("digitalfusion:"),
    ).length,
    4,
  );
});

test("B2B JD retrieval finds the approved DigitalFusion contribution and its public case", () => {
  const result = makeRoleEvidenceSearch()(
    "Lead B2B ecommerce and self-service ordering for production customers",
  );
  const record = result.evidence.find(
    ({ id }) => id === "career:digitalfusion-profitability-contribution",
  );
  assert.ok(record);
  assert.deepEqual(record.claims, [digitalFusionClaim]);
  assert.match(record.boundaries[0], /not sole causation/);
  assert.equal(record.href, digitalFusion.href);
  assert.doesNotMatch(
    JSON.stringify(record),
    /mail\.google|@digitalfusion|post delivery board/i,
  );
});

test("DigitalFusion impact and invoicing questions keep the specific proof and its boundary", () => {
  const cases = [
    {
      page: "ai-platform-mcp",
      scope: "portfolio" as const,
      message:
        "What did Daniel build at DigitalFusion for artists, and how did it affect the business?",
      key: "digitalfusion:ordering",
      boundary: /not sole causation/,
    },
    {
      page: "digitalfusion",
      scope: "page" as const,
      message:
        "How did work get handed off for invoicing, and did the automation send the invoice?",
      key: "digitalfusion:handoffs",
      boundary: /does not establish automated invoice issuance/,
    },
  ];
  for (const { page, scope, message, key, boundary } of cases) {
    const pageContext = getPageContextBySlug(page);
    assert.ok(pageContext);
    const request = {
      pageContext,
      scope,
      message,
      portfolioContext: getPortfolioContext(),
      sessionContext: {
        visitedPages: [],
        clickedPrompts: [],
        askedQuestions: [],
        inferredInterestTags: [],
      },
    };
    const blocks = buildClaimInventory(request, [], undefined, []);
    assert.deepEqual(
      blocks.map((block) => block.id),
      [key],
    );
    const result = renderClaimSelection({
      request,
      blocks,
      rawText: "invalid",
      relatedPages: [],
    });
    assert.match(result.response.answer, boundary);
  }
});
