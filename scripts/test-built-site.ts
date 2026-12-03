import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { once } from "node:events";
import { crestaCoaching } from "../content/projects/cresta-coaching";
import { launchMuseScope } from "../content/projects/launchmuse-scope";
import { CASE_STUDIES } from "../data/caseStudies";
import { systemChapters, systemHref } from "../content/product-system";
import { getPublicSurfaceCatalog } from "../lib/portfolio-agent/catalog";
import { resolvePageEndGuide } from "../lib/portfolio-agent/page-end-guide";
import { resumeVariants, workEntries } from "../content/portfolio";

async function main() {
  // Run only against our own child process, with no provider or database credentials.
  const probe = createServer();
  probe.listen(0, "127.0.0.1");
  await once(probe, "listening");
  const address = probe.address();
  assert.ok(address && typeof address !== "string");
  const port = address.port;
  await new Promise<void>((resolve) => probe.close(() => resolve()));
  const child = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      String(port),
    ],
    {
      env: {
        PATH: process.env.PATH,
        NODE_ENV: "production",
        NEXT_TELEMETRY_DISABLED: "1",
      },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  let output = "";
  child.stdout.on("data", (data) => {
    output += data;
  });
  child.stderr.on("data", (data) => {
    output += data;
  });
  const base = `http://127.0.0.1:${port}`;
  try {
    let ready = false;
    for (let attempt = 0; attempt < 100; attempt++) {
      if (child.exitCode !== null) throw new Error(output);
      try {
        ready = (await fetch(base)).ok;
      } catch {}
      if (ready) break;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    assert.ok(ready, output);
    const home = await (await fetch(base)).text();
    assert.match(home, /I help teams see what’s possible and make it happen/);
    assert.match(home, /data-leadership-home/);
    assert.match(home, /data-work-glass/);
    for (const proof of ["3-year", "Higher checkout conversion", "ChatGPT Enterprise licenses"]) {
      assert.ok(home.includes(proof), `Homepage shows ${proof}`);
    }
    const artwork = await fetch(`${base}/images/home/sunlight.webp`);
    assert.equal(artwork.status, 200);
    assert.match(artwork.headers.get("content-type") ?? "", /image\/webp/);
    assert.doesNotMatch(home, /data-home-pacing=/);
    for (const path of ["/work", "/resume", "/work/contact-center-roadmap", "/experience"]) {
      assert.ok(home.includes(`href="${path}"`), `Homepage links to ${path}`);
    }
    const immersive = await fetch(`${base}/experience`);
    assert.equal(immersive.status, 200);
    const immersiveHtml = await immersive.text();
    assert.match(immersiveHtml, /data-home-pacing="true"/);
    assert.doesNotMatch(immersiveHtml, /data-studio-navigation=/);
    const resume = await (await fetch(`${base}/resume`)).text();
    assert.match(resume, /Senior AI Product Manager<\/strong>, Zimmer Biomet/);
    for (const entry of CASE_STUDIES) {
      const response = await fetch(`${base}/case-studies/${entry.slug}`);
      assert.equal(response.status, 200, entry.slug);
      assert.ok(
        (await response.text()).includes(entry.title.replaceAll("&", "&amp;")),
        entry.slug,
      );
    }
    const shelf = await fetch(`${base}/case-studies`);
    assert.equal(shelf.status, 200);
    const shelfHtml = await shelf.text();
    const products = await fetch(`${base}/products`);
    assert.equal(products.status, 200);
    const productsHtml = await products.text();
    for (const catalog of [shelfHtml, productsHtml]) {
      assert.match(catalog, /data-catalog-hero(?:=|[ >])/);
      assert.match(catalog, /data-catalog-card(?:=|[ >])/);
      assert.doesNotMatch(catalog, /<a\b[^>]*aria-haspopup="dialog"/);
    }
    const checkout = await (await fetch(`${base}/work/checkout-redesign`)).text();
    assert.match(checkout, /aria-label="Show before checkout screen"/);
    assert.doesNotMatch(checkout, /cf-hero-dialog/);
    const practice = await (await fetch(`${base}/thinking/product-philosophy`)).text();
    const guideMarker = 'id="portfolio-guide"';
    assert.equal((practice.match(/<section\b[^>]*id="portfolio-guide"/g) ?? []).length, 1);
    const essayEnd = practice.indexOf("If this point of view feels aligned");
    assert.ok(essayEnd >= 0 && practice.indexOf(guideMarker) > essayEnd);
    assert.equal((home.match(/<section\b[^>]*id="portfolio-guide"/g) ?? []).length, 1);
    assert.ok(home.indexOf(guideMarker) > home.indexOf("I build outside of work, too."));
    assert.doesNotMatch(immersiveHtml, /data-guide-page=/);
    const catalog = getPublicSurfaceCatalog();
    for (const page of catalog.filter(({ href }) => href !== "/")) {
      const guide = resolvePageEndGuide(page.href, catalog);
      assert.ok(guide && guide.questions.length >= 2, page.href);
      const response = await fetch(base + page.href);
      assert.equal(response.status, 200, page.href);
      const html = await response.text();
      assert.equal((html.match(/<section\b[^>]*id="portfolio-guide"/g) ?? []).length, 1, page.href);
      assert.ok(html.includes(`data-guide-page="${page.slug}"`), page.href);
      assert.ok(html.indexOf(guideMarker) < html.lastIndexOf("</main>"), page.href);
    }
    const missing = await fetch(base + "/not-a-real-portfolio-route");
    assert.equal(missing.status, 404);
    assert.doesNotMatch(await missing.text(), /<section\b[^>]*id="portfolio-guide"/);

    for (const study of [crestaCoaching, launchMuseScope]) {
      assert.ok(
        shelfHtml.includes(`href="${study.item.href}"`),
        study.item.href,
      );
      const response = await fetch(`${base}${study.item.href}`);
      assert.equal(response.status, 200, study.item.href);
      const html = await response.text();
      assert.ok(html.includes(study.item.title), study.item.title);
      assert.ok(!html.includes('content="noindex'), study.item.href);
      assert.ok(study.item.art);
      const artwork = await fetch(`${base}${study.item.art}`);
      assert.equal(artwork.status, 200, study.item.art);
    }
    for (const entry of workEntries) {
      const response = await fetch(`${base}${entry.href}`);
      assert.equal(response.status, 200, entry.href);
      assert.ok((await response.text()).includes("<h1"), entry.href);
    }
    for (const route of [
      "/product-system",
      ...systemChapters.map((chapter) => systemHref(chapter.slug)),
    ]) {
      const response = await fetch(`${base}${route}`);
      assert.equal(response.status, 200, route);
      assert.ok((await response.text()).includes("<h1"), route);
    }
    for (const route of [
      "/work", "/products", "/case-studies", "/about", "/resume",
      "/work/contact-center-roadmap", "/work/checkout-redesign",
      "/work/chatgpt-enterprise", "/thinking/product-philosophy",
      "/creative/tabletop-symphony", "/thinking", "/creative",
      "/product-system", "/contact", "/recommendations",
    ]) {
      const response = await fetch(base + route);
      assert.equal(response.status, 200, route);
      const html = await response.text();
      assert.match(html, /data-studio-navigation=/, route);
      assert.match(html, /<details\b[^>]*studio-disclosure/, route);
    }
    for (const template of [
      "idea-intake",
      "living-prd",
      "agent-context",
      "evidence-review",
    ]) {
      const response = await fetch(
        `${base}/downloads/product-system/${template}.md`,
      );
      assert.equal(response.status, 200, template);
      assert.ok((await response.text()).length > 100, template);
    }
    for (const variant of resumeVariants) {
      const response = await fetch(`${base}/resumes/${variant.filename}`);
      assert.equal(response.status, 200);
      assert.ok(
        response.headers.get("content-type")?.includes("application/pdf"),
      );
      assert.equal(
        Buffer.from(await response.arrayBuffer())
          .subarray(0, 5)
          .toString(),
        "%PDF-",
      );
    }
    console.log(
      `Built site passed: ${CASE_STUDIES.length} case studies, ${workEntries.length} work pages, ${resumeVariants.length} PDF downloads, ${systemChapters.length + 1} Product System routes, 4 templates.`,
    );
  } finally {
    if (child.exitCode === null) {
      child.kill("SIGTERM");
      await once(child, "exit");
    }
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
