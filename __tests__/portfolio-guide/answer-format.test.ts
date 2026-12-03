import assert from "node:assert/strict";
import test from "node:test";
import { formatGuideAnswer } from "../../lib/portfolio-guide/answer-format";
import entries from "../../content/projects/public-guide-answers.json";

test("short replies stay in one paragraph and blank answers stay empty", () => {
  const text = "Checkout was roughly 30% faster in usability testing.";
  assert.deepEqual(formatGuideAnswer(text), [{ kind: "paragraph", text }]);
  assert.deepEqual(formatGuideAnswer(" \r\n "), []);
});

test("a long approved answer gets breathing room without changing a claim", () => {
  const answer = entries.find(
    ({ id }) => id === "chatgpt-enterprise-scale",
  )!.answer;
  const blocks = formatGuideAnswer(answer);
  assert.ok(blocks.length > 1);
  assert.ok(blocks.every(({ kind }) => kind === "paragraph"));
  assert.equal(
    blocks.map((block) => "text" in block && block.text).join(" "),
    answer,
  );
  const last = blocks.at(-1);
  assert.ok(last && "text" in last);
  assert.match(last.text, /activity window wasn’t specified/);
});

test("headings and explicit list items keep their order and numbering", () => {
  const blocks = formatGuideAnswer(
    "## What changed\r\n- A shorter flow.\r\n• Separate usability testing.\r\n\r\n3. Review the data.\r\n4) Verify the claim.\r\n6. Share the work.\r\n\r\nThe findings are not booked revenue.",
  );
  assert.deepEqual(blocks, [
    { kind: "heading", text: "What changed" },
    {
      kind: "list",
      items: ["A shorter flow.", "Separate usability testing."],
      start: undefined,
    },
    {
      kind: "list",
      items: ["Review the data.", "Verify the claim."],
      start: 3,
    },
    { kind: "list", items: ["Share the work."], start: 6 },
    { kind: "paragraph", text: "The findings are not booked revenue." },
  ]);
});

test("known source labels get headings, without treating ordinary colons as headings", () => {
  assert.deepEqual(
    formatGuideAnswer(
      "On this page — Checkout Redesign: About a 3% conversion lift.\n\nTiming: 2:03.",
    ),
    [
      { kind: "heading", text: "On this page — Checkout Redesign:" },
      { kind: "paragraph", text: "About a 3% conversion lift." },
      { kind: "paragraph", text: "Timing: 2:03." },
    ],
  );
});

test("sentence breaks preserve decimals, abbreviations, and literal markup", () => {
  const text =
    "The study documents a 2.5% estimate and captures the scope of a pilot that took place in the U.S. The broader rollout was separate from the pilot and used a different measurement period with a different audience. The source does not claim that the estimate was a verified company-wide result.";
  const blocks = formatGuideAnswer(text);
  assert.equal(
    blocks.map((block) => "text" in block && block.text).join(" "),
    text,
  );
  assert.ok(
    !blocks.some((block) => "text" in block && block.text.startsWith("S.")),
  );
  const literal =
    "[proof](javascript:example) and <em>not a rendered tag</em>.";
  assert.deepEqual(formatGuideAnswer(literal), [
    { kind: "paragraph", text: literal },
  ]);
});
