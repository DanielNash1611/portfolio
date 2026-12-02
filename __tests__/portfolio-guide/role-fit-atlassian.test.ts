import assert from "node:assert/strict";
import test from "node:test";
import { makeRoleEvidenceSearch } from "../../lib/portfolio-guide/role-fit-evidence";
import { coversNamedAtlassianTools } from "../../lib/portfolio-guide/role-fit-atlassian";
import { buildRoleFit } from "../../lib/portfolio-guide/role-fit-service";

test("exact skill wording in a JD finds configured Jira alongside existing JPD proof", () => {
  const search = makeRoleEvidenceSearch();
  const jira = search(
    "team collaboration and sprint delivery",
    false,
    false,
    "Hands-on proficiency in Jira and Confluence",
  ).evidence[0];
  assert.equal(jira.skillDepth?.skill, "Jira");
  assert.equal(jira.skillDepth?.level, "administered");
  const jpd = search("JPD running product discovery").evidence[0];
  assert.equal(jpd.skillDepth?.skill, "Jira Product Discovery");
  assert.equal(jpd.skillDepth?.level, "led-rollout-and-taught");
  assert.ok(!coversNamedAtlassianTools("Hands-on Jira experience", [jpd]));
  assert.ok(
    coversNamedAtlassianTools("Hands-on Jira or Confluence experience", [jira]),
  );
  assert.ok(
    !coversNamedAtlassianTools("Hands-on Jira and Confluence experience", [
      jira,
      jpd,
    ]),
  );
});

test("public Confluence and licensing evidence are separately discoverable", () => {
  const search = makeRoleEvidenceSearch();
  const rows = search(
    "Jira and Confluence",
    false,
    false,
    "Must know Jira and Confluence",
  ).evidence;
  assert.ok(coversNamedAtlassianTools("Must know Jira and Confluence", rows));
  assert.equal(
    rows.find((row) => row.skillDepth?.skill === "Confluence")?.skillDepth
      ?.level,
    "coached",
  );
  const licensing = search(
    "Atlassian Jira Product Discovery licensing",
  ).evidence;
  assert.ok(
    licensing.some((row) => row.skillDepth?.level === "advised-on-licensing"),
  );
  assert.doesNotMatch(
    JSON.stringify(licensing),
    /atlassian-home-skill-focus|600 licenses/,
  );
});

test("combined skills requirement shows related Jira proof without substituting it for Confluence", async () => {
  const quote = "Hands-on proficiency in Jira and Confluence";
  const alteredPunctuation = quote.replace("-", "\u2011");
  const report = await buildRoleFit(
    quote,
    async (name, _instructions, input) => {
      if (name === "role_requirements")
        return {
          requirements: [
            {
              quote: alteredPunctuation,
              search: "team collaboration and sprint delivery",
              priority: "required",
            },
          ],
        };
      const pool = input as Array<
        ReturnType<ReturnType<typeof makeRoleEvidenceSearch>>
      >;
      const record = pool[0].evidence.find(
        (item) => item.skillDepth?.skill === "Jira",
      );
      assert.ok(record);
      return {
        rows: [
          {
            index: 0,
            status: "direct",
            evidenceIds: [record.id],
            recommendationIds: [],
          },
        ],
      };
    },
  );
  assert.equal(report.requirements[0].quote, quote);
  assert.equal(report.requirements[0].evidence[0].skillDepth?.skill, "Jira");
  assert.equal(report.requirements[0].status, "transferable");
});
