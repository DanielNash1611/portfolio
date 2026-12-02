import assert from "node:assert/strict";
import test from "node:test";
import {
  digitalFusion,
  digitalFusionBoundary,
  digitalFusionClaim,
} from "@/content/projects/digitalfusion";
import { getPublicSurfaceCatalog } from "@/lib/portfolio-agent/catalog";
import { getPageContextBySlug } from "@/lib/portfolio-guide/context";
import { pageClaimBlocks } from "@/lib/portfolio-guide/factual-answers";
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
