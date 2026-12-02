import { strict as assert } from "node:assert";
import test from "node:test";
import {
  matchLabels,
  summarizeRoleFit,
  unverifiedRequirementNote,
} from "../../lib/portfolio-guide/role-fit-summary";
import type { RoleFitReport } from "../../lib/portfolio-guide/role-fit-types";

type Row = RoleFitReport["requirements"][number];
const row = (status: Row["status"], priority: Row["priority"]): Row => ({
  quote: "An item from the job description",
  priority,
  status,
  evidence: [],
});

test("fit summary counts each reviewed item once and flags required items separately", () => {
  assert.deepEqual(
    summarizeRoleFit([
      row("direct", "required"),
      row("direct", "preferred"),
      row("direct", "responsibility"),
      row("transferable", "required"),
      row("not-established", "required"),
    ]),
    {
      counts: { direct: 3, transferable: 1, "not-established": 1 },
      percent: 70,
      required: 3,
      requiredDirect: 1,
      total: 5,
    },
  );
});

test("fit summary distinguishes no items from zero verified coverage", () => {
  assert.equal(summarizeRoleFit([]).percent, null);
  assert.equal(
    summarizeRoleFit([row("not-established", "required")]).percent,
    0,
  );
  assert.equal(summarizeRoleFit([row("transferable", "required")]).percent, 50);
  assert.equal(summarizeRoleFit([row("direct", "preferred")]).percent, 100);
});

test("tenure caveat does not turn an evidence gap into a claim about Daniel", () => {
  for (const quote of [
    "5+ years of project management experience",
    "Five years’ experience managing complex projects",
    "At least 5 yrs. of hands-on practice",
  ]) {
    for (const status of ["not-established", "transferable"] as const) {
      assert.match(
        unverifiedRequirementNote(quote, status) ?? "",
        /sources don’t verify the requested length/,
      );
    }
    assert.equal(unverifiedRequirementNote(quote, "direct"), null);
  }
  assert.match(
    unverifiedRequirementNote("PMP certificate", "not-established") ?? "",
    /doesn’t mean Daniel lacks/,
  );
  assert.equal(
    unverifiedRequirementNote("Manage a team", "transferable"),
    null,
  );
  assert.match(matchLabels.direct, /meets this requirement/);
});
