import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import {
  leadershipBooks,
  strategyBooks,
} from "../app/case-studies/collections";
import { CASE_STUDIES } from "../data/caseStudies";
import { getBookPages } from "../content/book-pages";
import { directorySections, featuredBooks } from "../content/product-directory";
import { creativeEntries, productEntries } from "../content/portfolio";

const catalog = [
  ...featuredBooks,
  ...directorySections.flatMap(({ items }) => items),
];
const cases = [...leadershipBooks, ...strategyBooks];

test("the shelves preserve the existing product and case-study links", () => {
  for (const { href } of [...creativeEntries, ...productEntries])
    assert.ok(
      catalog.some((item) => item.href === href),
      href,
    );
  for (const { slug, href } of CASE_STUDIES)
    assert.ok(
      leadershipBooks.some(
        ({ item }) => item.href === (href ?? `/case-studies/${slug}`),
      ),
      slug,
    );
  for (const group of [catalog, cases.map(({ item }) => item)]) {
    assert.equal(new Set(group.map(({ href }) => href)).size, group.length);
    for (const { href } of group)
      assert.match(
        href,
        /^\/(?:work|products|creative|case-studies|experience\/cases)\/[a-z0-9/-]+$/,
      );
  }
});

test("every book has readable pages and uses only committed-site media", () => {
  for (const { item, pages } of [
    ...cases,
    ...catalog.map((item) => ({ item, pages: getBookPages(item) })),
  ]) {
    assert.ok(pages.length >= 3, item.title);
    for (const src of [item.art, ...pages.map(({ image }) => image?.src)]) {
      if (src)
        assert.ok(
          src.startsWith("/images/") && existsSync(`public${src}`),
          src,
        );
    }
  }
});
