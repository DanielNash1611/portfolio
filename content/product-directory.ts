import {
  creativeEntries,
  productEntries,
  workEntries,
  type ActionLink,
} from "./portfolio";
import {
  independentShelves,
  independentStudyHref,
} from "./independent-product-studies";

export type DirectoryItem = {
  title: string;
  href: string;
  field: string;
  status: string;
  description: string;
  question: string;
  art?: string;
  demo?: ActionLink;
};

const productQuestions: Record<string, string> = {
  "ai-career-operating-system":
    "How can AI help me tell an honest, well-supported career story?",
  launchmuse: "How do I turn the story behind a song into a release campaign?",
  "immunology-scout":
    "How can researchers trace a connection back to its evidence?",
  "oms-chatgpt-app":
    "Can a support agent look up an order and review a cancellation in one conversation?",
};
const creativeQuestions: Record<string, string> = {
  gravity: "What would my concert piece sound like from the cellist’s seat?",
  "tabletop-symphony":
    "Can music follow a tabletop session without distracting the Game Master?",
  "jumping-on-coals": "What if you could play your way through an album?",
  "gravity-astra":
    "Could Astra help me build a musical world you can move through?",
  "eeg-music": "Can biometric music express the challenges of being biracial?",
};
const creativeStatus: Record<string, string> = {
  gravity: "Playable browser work",
  "tabletop-symphony": "Private working alpha",
  "jumping-on-coals": "Playable browser game",
  "gravity-astra": "Working experiment",
  "eeg-music": "Exhibited composition",
};

const products: DirectoryItem[] = productEntries.map((entry) => ({
  title: entry.title,
  href: entry.href,
  field: entry.eyebrow,
  description: entry.summary,
  status: entry.status,
  question: productQuestions[entry.slug] ?? entry.title,
  art: entry.heroImage,
}));
const creative: DirectoryItem[] = creativeEntries.map((entry) => ({
  title: entry.title,
  href: entry.href,
  field: entry.eyebrow,
  description: entry.summary,
  status: creativeStatus[entry.slug] ?? "Creative project",
  question: creativeQuestions[entry.slug] ?? entry.title,
  art: entry.heroImage,
}));

export const featuredBooks = [
  ...creative.filter((item) => item.href === "/creative/gravity"),
  ...products.filter((item) => item.href === "/products/launchmuse"),
];
const digitalFusion = workEntries.find(({ slug }) => slug === "digitalfusion");
const workplace: DirectoryItem[] = digitalFusion
  ? [
      {
        title: "DigitalFusion",
        href: digitalFusion.href,
        field: "B2B workflow design",
        description: digitalFusion.summary,
        status: "Workplace case study",
        question: "How can print orders reach the team that produces them?",
        art: digitalFusion.heroImage,
      },
    ]
  : [];

export const directorySections = [
  {
    id: "built-products",
    title: "Products & prototypes",
    items: products.filter((item) => !featuredBooks.includes(item)),
  },
  ...independentShelves.map((shelf) => ({
    id: shelf.id,
    title: shelf.title,
    items: [
      ...shelf.studies.map(
        (study): DirectoryItem => ({
          title: study.title,
          href: independentStudyHref(study.slug),
          field: study.field,
          description: study.summary,
          status: study.status,
          question: study.question,
          art: study.image?.src,
        }),
      ),
      ...(shelf.id === "product-practice" ? workplace : []),
    ],
  })),
  {
    id: "creative-experiments",
    title: "Creative experiments",
    items: creative.filter((item) => !featuredBooks.includes(item)),
  },
];
