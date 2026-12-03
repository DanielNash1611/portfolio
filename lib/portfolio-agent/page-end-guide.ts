import {
  pageGuideQuestions,
  type PageGuideQuestion,
} from "./page-guide-questions";
import type { PublicSurface } from "./types";

export function resolvePageEndGuide(
  pathname: string | null,
  catalog: PublicSurface[],
) {
  const path = pathname?.replace(/\/$/, "") || "/";
  // Home places the same component at its own end. Keep the immersive landing
  // experience and its scroll choreography intact.
  if (path === "/" || path === "/experience") return null;
  const surface = catalog.find((item) => item.href === path);
  if (!surface) return null;

  const overview =
    surface.oneLiner ??
    `Read the published page on ${surface.title} for context.`;
  const source = { title: surface.title, href: "#main" };
  const custom = pageGuideQuestions[path];
  if (custom?.length) return { surface, questions: custom };

  const highlights = surface.evidenceHighlights ?? [];
  // Preview questions without a hand-written answer describe the published
  // source rather than guessing at new results, dates, or ownership.
  const questions: PageGuideQuestion[] = [
    {
      ...source,
      text: `Why was ${surface.title} created?`,
      answer: overview,
    },
    ...highlights.slice(0, 2).map((item, index) => ({
      ...source,
      text: `What does “${item.label}” tell us${index === 0 ? "" : " about this work"}?`,
      answer: item.detail,
    })),
  ];

  if (questions.length === 1) {
    questions.push({
      ...source,
      text: `What does the ${surface.title} page show?`,
      answer: `${overview} Open the published page for the details and scope.`,
    });
  }

  return { surface, questions };
}
