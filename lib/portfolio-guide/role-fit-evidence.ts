import { atlassianEvidence } from "./role-fit-atlassian";
import publicWindows from "@/content/evidence/role-experience-public.json";
import { isExperienceWindow } from "./role-fit-tenure";
import publicCareer from "@/content/evidence/role-career-public.json";
import { selectedRecommendations } from "@/content/recommendations";
import { getAllCanonicalPageContexts } from "./context";
import { pageClaimBlocks } from "./factual-answers";
import { rankHybrid, tokens } from "../search/hybrid";
import { independentProjects } from "./role-fit-independent";
import type { RoleEvidence } from "./role-fit-types";

const path = (href: string | null | undefined) =>
  href && /^\/(?!\/)[a-z0-9/#-]*$/i.test(href) ? href : null;

// Explicit role-fit opt-in. A newly authored Guide block is not automatically
// exposed to the public JD flow (including blocks on an already approved page).
const approvedPageBlocks: Readonly<Record<string, readonly string[]>> = {
  "zimmer-ai-prototypes": ["evidence-0", "evidence-1", "ownership"],
  "gravity-astra": ["evidence-0", "evidence-1", "evidence-2", "perspective"],
  "contact-center-roadmap": ["initiative", "discovery", "sequencing", "handoff", "results", "ownership"],
  "chatgpt-enterprise": ["evidence-0", "evidence-1", "evidence-2", "evidence-3", "evidence-4", "perspective", "ownership"],
  "ai-platform-mcp": ["perspective", "validation", "patterns", "timeline", "ownership"],
  "checkout-redesign": ["evidence-0", "evidence-1", "evidence-2", "ownership", "perspective"],
  launchmuse: ["evidence-0", "evidence-1", "ownership", "perspective"],
  "ai-career-operating-system": ["evaluation", "media", "ownership", "retrieval"],
  "immunology-scout": ["evidence-0", "evidence-1", "evidence-2", "evidence-3", "ownership", "perspective"],
  "oms-chatgpt-app": ["evidence-0", "evidence-1", "evidence-2", "ownership", "perspective"],
  "jira-product-discovery": ["evidence-0", "evidence-1", "evidence-2", "ownership", "perspective"],
  "ai-strategy": ["perspective", "rollout", "workflow", "ownership"],
  "the-side-of-ai-i-want-to-be-on": ["evidence-0", "evidence-1", "evidence-2", "ownership"],
  "product-philosophy": ["evidence-0", "evidence-1", "evidence-2", "ownership"],
};

function approvedEvidence() {
  const career: RoleEvidence[] = publicCareer.records.map((r) => ({
    id: `career:${r.id}`,
    kind: "career",
    title: r.title,
    claims: [r.claim],
    boundaries: r.boundaries,
    href: path(r.contextHref),
  }));
  const portfolio: RoleEvidence[] = getAllCanonicalPageContexts().flatMap(
    (page) =>
      pageClaimBlocks(page)
        .filter(
          (block) =>
            block.kind !== "recommendation" &&
            Object.hasOwn(approvedPageBlocks, page.slug) &&
            approvedPageBlocks[page.slug].some((key) => block.id === `${page.slug}:${key}`),
        )
        .map((block) => ({
          id: `portfolio:${block.id}`,
          kind: "portfolio" as const,
          title: block.pageTitle,
          claims: block.claims,
          boundaries: block.qualifications,
          href: path(page.href),
        })),
  );
  // Public source: the frontline ideation caption on the ChatGPT Enterprise case.
  // Keep this role-fit projection separate from the site's indexed claim corpus.
  portfolio.push({
    id: "portfolio:chatgpt-enterprise:gear-companion",
    kind: "portfolio",
    title: "ChatGPT Enterprise from pilot to operating model",
    claims: [
      "Created and launched Gear Companion, an internal ChatGPT workflow for Guitar Center contact-center agents that recommended products to complement a customer's primary purchase. The idea came from structured discovery and ideation with frontline stakeholders, and it became one of the most-used GPT workflows after launch.",
    ],
    boundaries: [
      "This was an internal contact-center workflow. The case does not establish external paying users or attribute the enterprise rollout or pilot metrics to this GPT.",
    ],
    href: "/work/chatgpt-enterprise",
  });

  // Public Sound Seeker demo and case: keep prototype and commercial ownership separate.
  portfolio.push({
    id: "portfolio:sound-seeker:customer-prototype",
    kind: "portfolio",
    title: "Sound Seeker: customer-facing AI prototype",
    claims: [
      "Designed an AI gear discovery prototype for musicians that turns a target sound into contextual product and setup recommendations. A public interactive prototype is available.",
    ],
    boundaries: [
      "Customer-facing prototype and public demo; this does not establish that Daniel owned the Guitar Center commercial launch or that the demo served paying users.",
    ],
    href: "/sound-seeker",
  });

  portfolio.push(...independentProjects.map(({ evidence }) => evidence));

  const recommendations: RoleEvidence[] = selectedRecommendations.map((r) => ({
    id: `recommendation:${r.testimonial.id}`,
    kind: "recommendation",
    title: r.topic,
    claims: [r.testimonial.short],
    boundaries: [],
    attribution: `${r.testimonial.name}, ${r.title}`,
    href: path(r.href),
  }));
  return { career, portfolio, recommendations };
}

const unique = (items: RoleEvidence[]) => {
  const seen = new Set<string>();
  return items.filter(({ id }) => {
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
};

function words(text: string): string {
  return tokens(text).join(" ");
}
function rank(items: RoleEvidence[], query: string, limit: number) {
  const rows = items.map((item) => ({
    id: item.id,
    projectId: item.href ?? item.id,
    text: [item.title, ...item.claims].join(" "),
    revision: "",
  }));
  const itemById = new Map(items.map((item) => [item.id, item]));
  const ranked = rankHybrid(rows, query, { limit }).map(
    (hit) => itemById.get(hit.id)!,
  );
  return ranked;
}

/** Public projection only. Never query raw résumé notes or skills with no approved claim. */
export function makeRoleEvidenceSearch() {
  const { career, portfolio, recommendations } = approvedEvidence();
  const careerById = new Map(career.map((item) => [item.id, item]));
  const asOf = new Date().toISOString().slice(0, 7);
  type PublicWindow = {
    id: string; summary: string; boundaries: string[];
    startMonth: string; endMonthExclusive: string; href: string | null;
  };
  const dated: RoleEvidence[] = (publicWindows.records as PublicWindow[]).flatMap((record) => {
    const { startMonth, endMonthExclusive } = record;
    const experienceWindow = { startMonth, endMonthExclusive };
    return isExperienceWindow(experienceWindow, asOf) ? [{
      id: `career:dated:${record.id}`, title: "Dated career evidence", kind: "career",
      claims: [record.summary], boundaries: record.boundaries, href: path(record.href), experienceWindow,
    }] : [];
  });
  return (query: string, forceDirect = false, needsTenure = false, quote = "") => {
    const haystack = ` ${words(query)} `;
    // A specialized consumer example should get a fair hearing even if a
    // generic skill matches an enterprise bullet. The model still picks it or
    // passes on it using the exact requirement, not the search hint.
    const specialized = independentProjects
      .filter(({ searchPhrases }) =>
        searchPhrases.some((phrase) => haystack.includes(` ${words(phrase)} `)),
      )
      .map(({ evidence }) => evidence);
    const linked = unique(
      publicCareer.skills
        .filter((skill) =>
          [skill.label, ...skill.aliases].some((label) => {
            const phrase = words(label);
            return phrase.length >= 3 && haystack.includes(` ${phrase} `);
          }),
        )
        .flatMap((skill) =>
          skill.evidenceIds
            .map((id) => careerById.get(`career:${id}`))
            .filter((item): item is RoleEvidence => Boolean(item)),
        ),
    );
    const viaSkills = linked.length
      ? [...rank(linked, query, 4), ...linked]
          .filter(
            (item, i, all) =>
              all.findIndex((candidate) => candidate.id === item.id) === i,
          )
          .slice(0, 4)
      : [];
    const preferred = needsTenure ? rank(dated, query, 4) : [];
    const namedTools = atlassianEvidence(query, quote);
    return {
      evidence:
        forceDirect || viaSkills.length === 0
          ? unique([
              ...namedTools,
              ...specialized,
              ...viaSkills,
              ...preferred,
              ...rank(portfolio, query, 3),
              ...rank(career, query, 3),
            ]).slice(0, 8)
          : unique([...namedTools, ...specialized, ...viaSkills, ...preferred]).slice(0, 8),
      recommendations: rank(recommendations, query, 2),
      canExpand: !forceDirect && viaSkills.length > 0,
    };
  };
}
