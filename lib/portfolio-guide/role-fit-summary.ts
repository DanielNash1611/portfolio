import type { RoleFitReport } from "./role-fit-types";

export type MatchStatus = RoleFitReport["requirements"][number]["status"];

export const matchLabels: Record<MatchStatus, string> = {
  direct: "Evidence meets this requirement",
  transferable: "Relevant experience, partial match",
  "not-established": "Not verified by public evidence",
};

export function summarizeRoleFit(requirements: RoleFitReport["requirements"]) {
  const counts: Record<MatchStatus, number> = {
    direct: 0,
    transferable: 0,
    "not-established": 0,
  };
  let required = 0;
  let requiredDirect = 0;
  for (const row of requirements) {
    counts[row.status]++;
    if (row.priority === "required") {
      required++;
      if (row.status === "direct") requiredDirect++;
    }
  }
  const total = requirements.length;
  return {
    counts,
    total,
    required,
    requiredDirect,
    percent: total
      ? Math.round((100 * (counts.direct + counts.transferable / 2)) / total)
      : null,
  };
}

// A duration is a separate fact from having done similar work. A missing match
// tells the reader what the sources do not verify, not what Daniel has not done.
export function unverifiedRequirementNote(quote: string, status: MatchStatus) {
  if (status === "direct") return null;
  if (
    /(?:\b\d+|\b(?:one|two|three|four|five|six|seven|eight|nine|ten))\s*[+\-–]?\s*(?:years?|yrs?\.?|months?|mos\.?)(?=\W|$)/i.test(
      quote,
    )
  )
    return "The public sources don’t verify the requested length of experience in this specific area.";
  return status === "not-established"
    ? "The Guide didn’t find public evidence to verify this requirement. That doesn’t mean Daniel lacks the experience."
    : null;
}
