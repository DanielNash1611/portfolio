import type { RoleEvidence } from "./role-fit-types";

type IndependentProject = {
  evidence: RoleEvidence;
  searchPhrases: readonly string[];
};

/** Reviewed public summaries only; never import the underlying project data. */
export const independentProjects: readonly IndependentProject[] = [
  {
    evidence: {
      id: "portfolio:tabletop-symphony:consumer-product-design",
      kind: "portfolio",
      title: "Tabletop Symphony · Consumer product design",
      claims: [
        "Daniel designed and built a working private alpha for tabletop game masters: a composer-built adaptive score with a tap-first interface that lets the game master stay in control. He used replayable scenes and live conversation to test pacing and when people needed direct control.",
      ],
      boundaries: [
        "Independent working private alpha. The public case study shows the product design and recorded interface, not a public launch, measured adoption, or paying customers.",
      ],
      href: "/creative/tabletop-symphony",
    },
    searchPhrases: [
      "tabletop symphony", "tabletop gaming", "game master", "game masters",
      "adaptive music", "adaptive audio", "consumer product design",
      "consumer products", "consumer app", "consumer apps", "consumer experience",
      "interactive entertainment", "creative tools", "creative technology",
    ],
  },
  {
    evidence: {
      id: "portfolio:iep-scout:family-document-workflow",
      kind: "portfolio",
      title: "IEP Scout · Family document workflow",
      claims: [
        "Daniel built an independent prototype for families navigating individualized education programs, focused on making a complex special-education document workflow easier to understand.",
      ],
      boundaries: [
        "Prototype evidence only. It does not establish a paid launch, usage metrics, legal advice, or educational outcomes. No private family or student material is included.",
      ],
      href: null,
    },
    searchPhrases: [
      "iep scout", "iep compass", "special education", "individualized education",
      "parent advocacy", "family document", "family paperwork", "document workflow for families",
    ],
  },
  {
    evidence: {
      id: "portfolio:exegesis:source-grounded-study",
      kind: "portfolio",
      title: "Exegesis · Source-grounded study",
      claims: [
        "Daniel built a study-tool foundation that helps readers evaluate scripture interpretations against source material. Deterministic MCP tools resolve scripture references, surface source candidates, and validate structured results, while ChatGPT handles synthesis.",
      ],
      boundaries: [
        "Independent, fixture-backed MVP. The public repository demonstrates tool design and source traceability, not comprehensive source coverage, measured accuracy gains, or paid adoption.",
      ],
      href: "https://github.com/DanielNash1611/lds-exegesis-evaluation",
    },
    searchPhrases: [
      "exegesis", "scripture study", "source grounded study", "source grounded research",
      "citation validation", "citation integrity", "source traceability",
      "source backed interpretation", "structured evaluation",
    ],
  },
];
