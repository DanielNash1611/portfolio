import { strict as assert } from "node:assert";
import { existsSync } from "node:fs";
import test from "node:test";
import { findEvidenceVisuals } from "../../lib/portfolio-agent/evidence-visuals";

test("visuals come from linked, reviewed public evidence, not model image URLs", () => {
  const cards = findEvidenceVisuals([
    null,
    "https://evil.example/products/launchmuse",
    "javascript:alert(1)",
    "https://www.danielnash.co/products/launchmuse#results",
    "/products/launchmuse",
    "/creative/gravity/astra",
    "/products/oms-chatgpt-app",
  ]);
  assert.deepEqual(cards.map((card) => card.href), ["/products/launchmuse", "/creative/gravity/astra"]);
  for (const card of cards) {
    assert.ok(existsSync(`public${card.image}`));
    assert.ok(card.alt && card.caption);
  }
});
