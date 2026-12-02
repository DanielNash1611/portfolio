import publicCareer from "@/content/evidence/role-career-public.json";
import type { RoleEvidence } from "./role-fit-types";

const jpd = /\b(?:Jira Product Discovery|JPD)\b/gi;
const jira = /\bJira\b/i;
const confluence = /\bConfluence\b/i;
const atlassian = /\bAtlassian\b/i;

// Source: the published Jira Product Discovery case and the already-approved
// Zimmer first-pod résumé evidence. Do not derive admin permissions or broad
// mastery of neighboring products from either example.
const discovery: RoleEvidence = {
  id: "portfolio:jira-product-discovery:skill",
  kind: "portfolio",
  title: "Jira Product Discovery rollout and coaching",
  claims: [
    "Led the Jira Product Discovery rollout at Guitar Center, set up a shared planning workspace and dashboards, and ran training and coaching on how to use it.",
  ],
  boundaries: [
    "This establishes Jira Product Discovery rollout and enablement, not Confluence administration or administration across all Atlassian products.",
  ],
  href: "/case-studies/jira-product-discovery",
  skillDepth: {
    skill: "Jira Product Discovery",
    level: "led-rollout-and-taught",
  },
};

const delivery: RoleEvidence = {
  id: "career:zimmer-biomet-first-ai-product-pod-operating-model:jira",
  kind: "career",
  title: "Jira workflows for Zimmer Biomet’s first AI product pod",
  claims: [
    "Established Jira workflows and boards for the first AI product pod at Zimmer Biomet, covering sprint execution and reporting as part of the pod’s operating model.",
  ],
  boundaries: [
    "Workflow and board setup does not establish Jira site administration, a Confluence implementation, or ownership across all Atlassian products.",
  ],
  href: null,
  skillDepth: { skill: "Jira", level: "configured" },
};

function tools(text: string) {
  const productDiscovery = text.replace(jpd, "") !== text;
  const issueTracking = jira.test(text.replace(jpd, ""));
  const wiki = confluence.test(text);
  return { productDiscovery, issueTracking, wiki, suite: atlassian.test(text) };
}

function approvedSkill(
  id: string,
  skillDepth: NonNullable<RoleEvidence["skillDepth"]>,
): RoleEvidence[] {
  const record = publicCareer.records.find((entry) => entry.id === id);
  return record
    ? [
        {
          id: `career:${record.id}`,
          kind: "career",
          title: record.title,
          claims: [record.claim],
          boundaries: record.boundaries,
          href: record.contextHref,
          skillDepth,
        },
      ]
    : [];
}

const admin = approvedSkill("guitar-center-jira-admin-atlassian-licensing", {
  skill: "Jira",
  level: "administered",
});
const licensing = approvedSkill(
  "zimmer-jira-product-discovery-licensing-advice",
  {
    skill: "Jira Product Discovery",
    level: "advised-on-licensing",
  },
);
const coaching = approvedSkill("atlassian-permissions-confluence-coaching", {
  skill: "Confluence",
  level: "coached",
});

export function atlassianEvidence(query: string, quote: string) {
  const { productDiscovery, issueTracking, wiki, suite } = tools(
    `${query} ${quote}`,
  );
  return [
    ...(issueTracking || suite ? admin : []),
    ...(wiki || suite ? coaching : []),
    ...(productDiscovery || suite ? [discovery, ...licensing] : []),
    ...(issueTracking || suite ? [delivery] : []),
  ];
}

export function coversNamedAtlassianTools(
  quote: string,
  evidence: RoleEvidence[],
) {
  const required = tools(quote);
  const has = (name: "productDiscovery" | "issueTracking" | "wiki") =>
    evidence.some((item) => item.claims.some((claim) => tools(claim)[name]));
  if (
    required.issueTracking &&
    required.wiki &&
    !required.productDiscovery &&
    /\b(?:Jira\s+or\s+Confluence|Confluence\s+or\s+Jira)\b/i.test(quote)
  )
    return has("issueTracking") || has("wiki");
  return (
    (!required.productDiscovery || has("productDiscovery")) &&
    (!required.issueTracking || has("issueTracking")) &&
    (!required.wiki || has("wiki"))
  );
}
