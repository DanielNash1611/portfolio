import type { RoleEvidence } from "./role-fit-types";

export const payingUserRequirement =
  /external[ ,]+paying|paying external|(?:llm|generative ai).{0,80}paying (?:users|customers)/i;

const relevanceRequirement =
  /(?:measur\w*|improv\w*).{0,48}(?:search )?relevance|(?:search )?relevance.{0,48}(?:gain|improv)\w*/i;

// These bridges paraphrase individual approved records. The model chooses
// evidence, but does not write applicant-facing claims about it.
const bridges: Record<string, string | undefined> = {
  "career:zimmer-biomet-snowflake-semantic-workflows":
    "Daniel’s work with a data engineer at Zimmer Biomet shows he’s handled a related problem: defining which data an AI agent should use and what that data means.",
  "career:immunology-scout-prototype-production":
    "Daniel’s work on Immunology Scout shows he’s handled a related problem: using retrieval and evaluations to improve the reliability of AI answers on a measured set.",
  "career:oms-chatgpt-app-prototype-production-pilot":
    "Daniel brought an internal AI workflow for looking up and canceling orders from prototype into production, with human confirmation for sensitive actions.",
  "portfolio:oms-chatgpt-app:ownership":
    "Daniel led the design and pilot of an internal AI workflow for order management.",
  "portfolio:chatgpt-enterprise:gear-companion":
    "Daniel took Gear Companion from frontline discovery to a launch for Guitar Center’s contact-center agents.",
  "career:launchmuse-mvp-campaign-planning":
    "Daniel took LaunchMuse from prototype to a customer-facing MVP that gives independent artists a structured release plan.",
  "portfolio:sound-seeker:customer-prototype":
    "Daniel’s work on Sound Seeker shows he’s designed a customer-facing AI experience that turns a musician’s goal into useful gear recommendations.",
};

export function transferableAssessment(
  requirement: string,
  evidence: RoleEvidence[],
): string | null {
  const closest = evidence[0];
  if (!closest) return null;
  const gap = payingUserRequirement.test(requirement)
    ? "The available evidence doesn’t establish the requested experience shipping AI features to external paying customers."
    : relevanceRequirement.test(requirement)
      ? "The available evidence doesn’t establish that Daniel shipped a measured improvement in search relevance."
      : "The available evidence doesn’t establish a direct match for this requirement.";
  const bridge = Object.hasOwn(bridges, closest.id) ? bridges[closest.id] : null;
  const lead = bridge ?? closest.claims[0];
  return lead ? `${lead} ${gap}` : gap;
}
