import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { getBookPages } from "../content/book-pages";
import { directorySections, featuredBooks } from "../content/product-directory";
import {
  independentStudies,
  independentStudyHref,
} from "../content/independent-product-studies";
import sitemap from "../app/sitemap";

test("each product case has one shelf entry, a canonical URL, and bounded reader copy", () => {
  assert.equal(independentStudies.length, 18);
  const hrefs = [
    ...featuredBooks,
    ...directorySections.flatMap(({ items }) => items),
  ];
  const urls = sitemap().map(({ url }) => new URL(url).pathname);
  assert.equal(new Set(hrefs.map(({ href }) => href)).size, hrefs.length);
  for (const study of independentStudies) {
    const href = independentStudyHref(study.slug);
    const matches = hrefs.filter((item) => item.href === href);
    assert.equal(matches.length, 1, href);
    assert.equal(urls.filter((url) => url === href).length, 1, href);
    const pages = getBookPages(matches[0]);
    assert.deepEqual(pages.at(-1)?.paragraphs, [study.boundary], href);
    assert.equal(pages.at(-2)?.steps?.length, 3, href);
    if (study.image)
      assert.ok(existsSync(resolve("public", "." + study.image.src)));
    if (study.related)
      assert.match(study.related.href, /^\/(?:work|products)(?:\/|$)/);
  }
});

test("sensitive studies retain their public capability and privacy limits", () => {
  const find = (slug: string) =>
    independentStudies.find((study) => study.slug === slug)?.boundary ?? "";
  assert.match(
    find("personal-pm-agent"),
    /No internal documents, prompts, or data/,
  );
  assert.match(find("root-and-record"), /no family records, scans, names/);
  assert.match(find("lds-exegesis-evaluation"), /not an endorsement/);
  assert.match(find("music-notation-assistant"), /one completed score/);
  assert.match(find("form-12"), /No workout history, photos/);
  assert.match(
    find("temple-trip-scavenger-hunt"),
    /No family photos, names, access codes/,
  );
});
