import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";
import { strategyBooks } from "@/app/case-studies/collections";
import { crestaCoaching } from "@/content/projects/cresta-coaching";
import { launchMuseScope } from "@/content/projects/launchmuse-scope";

test("case-study shelf links to unique, illustrated dedicated Cresta and LaunchMuse chapters", () => {
  for (const { item, pages } of [crestaCoaching, launchMuseScope]) {
    assert.equal(
      strategyBooks.filter((book) => book.item.href === item.href).length,
      1,
    );
    assert.equal(pages.length, 3);
    assert.ok(existsSync(`app${item.href}/page.tsx`));
    assert.ok(item.art && existsSync(`public${item.art}`));
  }
});

test("recovered case chapters preserve rollout and adoption boundaries", () => {
  const coaching = crestaCoaching.pages
    .map((page) => page.paragraphs?.join(" "))
    .join(" ");
  assert.match(coaching, /scope of the rollout, not active use/);
  assert.match(coaching, /does not isolate a conversion or revenue effect/);
  const launch = launchMuseScope.pages
    .map((page) => page.paragraphs?.join(" "))
    .join(" ");
  assert.match(launch, /build time for this prototype/);
  assert.match(launch, /remained a question for follow-up testing/);
});
