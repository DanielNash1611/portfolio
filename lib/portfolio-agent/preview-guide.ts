import { findRelevantWork } from "./capabilities";
import { homeGuideQuestions, pageGuideQuestions } from "./page-guide-questions";
import type { GuideScope, PublicSurface } from "./types";
import type { RelatedPage } from "@/lib/portfolio-guide/types";

export function guideStarters(surface: PublicSurface, scope: GuideScope) {
  return scope !== "portfolio"
    ? (pageGuideQuestions[surface.href] ?? homeGuideQuestions)
    : homeGuideQuestions;
}

export function previewGuideAnswer(
  catalog: PublicSurface[],
  surface: PublicSurface,
  question: string,
  scope: GuideScope,
): {
  answer: string;
  relatedPages?: RelatedPage[];
  suggestedFollowUps?: string[];
} {
  const normalized = (text: string) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[?!.]+$/, "");
  const example = guideStarters(surface, scope).find(
    (item) => normalized(item.text) === normalized(question),
  );
  if (example) {
    const href = example.href.startsWith("#")
      ? surface.href + example.href
      : example.href;
    return {
      answer: example.answer,
      relatedPages: [{ slug: href, title: example.title, href }],
    };
  }
  const suggestions = findRelevantWork(catalog, question.slice(0, 1000));
  const relevant = (
    scope === "page"
      ? suggestions.filter(({ slug }) => slug === surface.slug)
      : suggestions
  ).slice(0, 2);
  return {
    answer: relevant.length
      ? "This preview doesn’t generate new answers. Here’s published work you can explore:"
      : "This preview doesn’t generate new answers, but you can try one of these samples.",
    relatedPages: relevant,
    suggestedFollowUps: relevant.length
      ? undefined
      : guideStarters(surface, scope)
          .slice(0, 2)
          .map(({ text }) => text),
  };
}
