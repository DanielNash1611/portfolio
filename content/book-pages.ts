import type { DirectoryItem } from "./product-directory";
import {
  independentStudies,
  independentStudyHref,
} from "./independent-product-studies";
import {
  creativeEntries,
  productEntries,
  workEntries,
  type ActionLink,
} from "./portfolio";

export type StudyImage = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};
export type BookPage = {
  title: string;
  paragraphs?: string[];
  steps?: string[];
  image?: StudyImage;
  links?: ActionLink[];
  imprint?: string;
};
export type StudyBook = {
  item: DirectoryItem;
  worked: string;
  pages: BookPage[];
  indexText: string;
};

export function getBookPages(item: DirectoryItem): BookPage[] {
  const creative = creativeEntries.find((entry) => entry.href === item.href);
  const product = productEntries.find((entry) => entry.href === item.href);
  const work = workEntries.find((entry) => entry.href === item.href);
  const pages: BookPage[] = [
    {
      title: item.question,
      imprint: item.status,
      paragraphs: [item.description],
    },
  ];
  const study = independentStudies.find(
    ({ slug }) => independentStudyHref(slug) === item.href,
  );
  if (study) {
    if (study.image) pages[0].image = study.image;
    for (const section of study.sections) {
      pages.push({ title: section.title, paragraphs: [section.body] });
    }
    pages.push(
      {
        title: study.example.title,
        steps: [...study.example.steps],
        imprint: "Illustrative workflow",
      },
      { title: "What this study shows", paragraphs: [study.boundary] },
    );
    return pages;
  }
  const image = product?.heroImage ?? creative?.heroImage ?? work?.heroImage;
  if (image)
    pages[0].image = {
      src: image,
      alt:
        product?.heroImageAlt ??
        creative?.heroImageAlt ??
        work?.heroImageAlt ??
        item.title,
      width: 960,
      height: 600,
    };
  if (creative) {
    for (const section of creative.sections)
      pages.push({ title: section.title, paragraphs: section.body });
  } else if (product) {
    pages.push(
      { title: "The problem", paragraphs: product.problem },
      { title: "The approach", paragraphs: product.solution },
    );
    for (const feature of product.productExperience)
      pages.push({ title: feature.title, paragraphs: [feature.description] });
    if (product.evaluationAndTrust?.length)
      pages.push({
        title: "Evaluation and trust",
        paragraphs: product.evaluationAndTrust,
      });
    if (product.buildStory?.length)
      pages.push({ title: "Building it", paragraphs: product.buildStory });
    pages.push({ title: "What I learned", paragraphs: product.learnings });
  } else if (work) {
    pages.push(
      { title: "The problem", paragraphs: work.problem },
      { title: "The approach", paragraphs: work.strategicInsight },
    );
    if (work.results?.length)
      pages.push({ title: "What changed", paragraphs: work.results });
  }
  return pages;
}
