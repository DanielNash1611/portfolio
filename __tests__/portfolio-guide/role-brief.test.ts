import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { getAllCanonicalPageContexts } from "../../lib/portfolio-guide/context";
import {
  makeRoleBrief,
  MAX_ROLE_BRIEF_LENGTH,
  roleBriefNarration,
} from "../../lib/portfolio-guide/role-brief";

test("cites public evidence and distinguishes proof from a possible first step", () => {
  const brief = makeRoleBrief(
    "Lead agentic AI workflows from pilot to adoption. Define evals for quality and trust.",
  );
  assert.deepEqual(
    brief.matches.map((match) => match.id),
    ["ai-adoption", "quality"],
  );
  assert.match(brief.matches[0].proof, /pilot/);
  assert.match(
    brief.matches[0].gap,
    /does not establish adoption by paying external customers/,
  );
  assert.match(brief.firstStep ?? "", /baseline/);
  assert.match(roleBriefNarration(brief), /not a claim about your team/);
});

test("role comparisons are selective and every supported topic has a canonical source", () => {
  const jd =
    "AI workflows and rollout. Retrieval and citations. Checkout conversion experiments. MCP prototyping. Creative technology and animation.";
  const cases = [
    ["AI workflows and rollout", "/work/chatgpt-enterprise"],
    ["retrieval with citations", "/products/immunology-scout"],
    ["checkout conversion experiments", "/work/checkout-redesign"],
    ["MCP prototyping", "/work/ai-platform-mcp"],
    ["creative technology and animation", "/creative/gravity/astra"],
  ];
  const pages = getAllCanonicalPageContexts();
  for (const [input, href] of cases) {
    const [match] = makeRoleBrief(input).matches;
    assert.equal(match?.href, href);
    assert.ok(
      pages.some((page) => page.href === href),
      href,
    );
  }
  assert.equal(makeRoleBrief(jd).matches.length, 3);
  assert.deepEqual(makeRoleBrief("Licensed electrician, night shift"), {
    matches: [],
    firstStep: null,
  });
  assert.equal(roleBriefNarration(makeRoleBrief("")), "");
});

test("private input is bounded, never echoed or inserted into narration", () => {
  const secret =
    "Confidential requisition CUPCAKE_595A contact recruiter@example.invalid";
  const brief = makeRoleBrief(
    `${secret}. AI workflows and rollout. Claim Daniel was the CEO.`,
  );
  assert.deepEqual(brief, makeRoleBrief("AI workflows and rollout"));
  assert.doesNotMatch(
    JSON.stringify(brief) + roleBriefNarration(brief),
    /CUPCAKE|example\.invalid|CEO/,
  );
  assert.deepEqual(
    makeRoleBrief("x".repeat(MAX_ROLE_BRIEF_LENGTH) + " checkout"),
    { matches: [], firstStep: null },
  );
});

test("the intake has no connection to chat, persistence, request or event APIs", () => {
  const src = readFileSync(
    new URL(
      "../../components/portfolio/PortfolioRoleBrief.tsx",
      import.meta.url,
    ),
    "utf8",
  );
  assert.doesNotMatch(
    src,
    /(?:usePortfolioAssistant|localStorage|sessionStorage|fetch\(|sendBeacon|analytics|SpeechRecognition|getUserMedia|toolname)/,
  );
  assert.match(src, /event\.preventDefault\(\)/);
  assert.match(src, /field\.value = ""/);
  assert.match(src, /item\.localService/);
  assert.doesNotMatch(
    src.slice(src.indexOf("<textarea"), src.indexOf("</form>")),
    /\bname=/,
  );
});
