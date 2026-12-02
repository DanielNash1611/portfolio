import { crestaCoaching } from "@/content/projects/cresta-coaching";
import { launchMuseScope } from "@/content/projects/launchmuse-scope";
import type { StudyBook } from "@/content/book-pages";
import { CASE_STUDIES } from "@/data/caseStudies";
import { productEntries, workEntries } from "@/content/portfolio";

const editionArtwork: Record<string, string> = {
  "checkout-velocity": "/images/checkout-redesign/checkout-after.png",
  "contact-center-ai": "/images/chatgpt-enterprise/frontline-ideation.webp",
  "jira-product-discovery": "/images/checkout-redesign/jira-ticket.png",
  "chatgpt-org-scale":
    "/images/chatgpt-enterprise/grassroots-champions-model.webp",
};

export const leadershipBooks: StudyBook[] = CASE_STUDIES.map((study) => {
  const href = study.href ?? `/case-studies/${study.slug}`;
  const title = study.title;
  const metrics = (study.headlineMetrics ?? []).map(
    ({ label, value }) => `${value} · ${label}`,
  );
  const art = editionArtwork[study.slug];
  const published = [...productEntries, ...workEntries].find(
    (entry) => entry.href === href,
  );
  const work = workEntries.find((entry) => entry.href === href);
  const product = productEntries.find((entry) => entry.href === href);
  return {
    item: {
      title,
      description: study.summary,
      href,
      status: "Case study",
      field: published?.eyebrow ?? "Product leadership",
      question: title,
      art,
    },
    worked: "",
    pages: [
      { title, paragraphs: [study.summary] },
      {
        title: "The approach",
        paragraphs: product?.solution ??
          work?.strategicInsight ?? [study.summary],
      },
      {
        title: "Reported results",
        paragraphs: metrics.length ? metrics : [study.summary],
      },
    ],
    indexText: metrics.join(" / ") || study.summary,
  };
});

const workBooks: StudyBook[] = workEntries
  .filter(({ slug }) =>
    [
      "contact-center-roadmap",
      "ai-platform-mcp",
      "zimmer-ai-prototypes",
      "digitalfusion",
    ].includes(slug),
  )
  .map((entry) => ({
    item: {
      title: entry.title,
      description: entry.summary,
      href: entry.href,
      status: "Case study",
      field: entry.eyebrow,
      question: entry.title,
      art: entry.heroImage,
    },
    worked: entry.timeframe,
    pages: [
      { title: entry.title, paragraphs: [entry.summary] },
      { title: "The problem", paragraphs: entry.problem },
      { title: "The approach", paragraphs: entry.strategicInsight },
    ],
    indexText: entry.summary,
  }));

export const strategyBooks: StudyBook[] = [
  ...workBooks,
  crestaCoaching,
  launchMuseScope,
];
