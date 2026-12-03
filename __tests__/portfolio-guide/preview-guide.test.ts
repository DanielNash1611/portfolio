import assert from "node:assert/strict";
import test from "node:test";
import { getPublicSurfaceCatalog } from "@/lib/portfolio-agent/catalog";
import {
  guideStarters,
  previewGuideAnswer,
} from "@/lib/portfolio-agent/preview-guide";

const catalog = getPublicSurfaceCatalog();
const checkout = catalog.find(({ slug }) => slug === "checkout-redesign")!;
const practices = catalog.find(({ slug }) => slug === "product-philosophy")!;

test("chat and in-page Guide can use the same page-specific questions", () => {
  for (const page of catalog.filter(({ href }) => href !== "/")) {
    const prompts = guideStarters(page, "page");
    assert.ok(prompts.length >= 2, page.href);
    const prompt = prompts[0];
    const result = previewGuideAnswer(catalog, page, prompt.text, "page");
    assert.equal(result.answer, prompt.answer);
    assert.ok(result.relatedPages?.[0].href.startsWith("/"));
  }
});

test("sample mode keeps scope and offers real follow-ups rather than making up an answer", () => {
  const prompt = guideStarters(checkout, "page")[0];
  const exact = previewGuideAnswer(
    catalog,
    checkout,
    prompt.text.toUpperCase(),
    "page",
  );
  assert.equal(exact.answer, prompt.answer);
  const generic = previewGuideAnswer(
    catalog,
    practices,
    "not present in curated examples",
    "page",
  );
  assert.match(generic.answer, /doesn’t generate new answers/);
  assert.deepEqual(
    generic.suggestedFollowUps,
    guideStarters(practices, "page")
      .slice(0, 2)
      .map(({ text }) => text),
  );
  assert.equal(
    guideStarters(practices, "portfolio")[0].text,
    "How did Daniel scale AI?",
  );
});
