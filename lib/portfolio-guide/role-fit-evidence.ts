import publicCareer from "@/content/evidence/role-career-public.json";
import { selectedRecommendations } from "@/content/recommendations";
import { getAllCanonicalPageContexts } from "./context";
import { pageClaimBlocks } from "./factual-answers";
import { rankHybrid, tokens } from "../search/hybrid";
import type { RoleEvidence } from "./role-fit-types";

const path = (href: string | null | undefined) =>
  href && /^\/(?!\/)[a-z0-9/#-]*$/i.test(href) ? href : null;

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
        .filter((block) => block.kind !== "recommendation")
        .map((block) => ({
          id: `portfolio:${block.id}`,
          kind: "portfolio" as const,
          title: block.pageTitle,
          claims: block.claims,
          boundaries: block.qualifications,
          href: path(page.href),
        })),
  );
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

const unique = (items: RoleEvidence[]) => [
  ...new Map(items.map((item) => [item.id, item])).values(),
];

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
  return (query: string, forceDirect = false) => {
    const haystack = ` ${words(query)} `;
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
    return {
      evidence:
        forceDirect || viaSkills.length === 0
          ? unique([
              ...viaSkills,
              ...rank(portfolio, query, 3),
              ...rank(career, query, 3),
            ]).slice(0, 8)
          : viaSkills,
      recommendations: rank(recommendations, query, 2),
      canExpand: !forceDirect && viaSkills.length > 0,
    };
  };
}
