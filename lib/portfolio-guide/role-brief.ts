export const MAX_ROLE_BRIEF_LENGTH = 25_000;

type Topic = {
  id: string;
  label: string;
  signals: RegExp[];
  title: string;
  href: string;
  proof: string;
  gap: string;
  firstStep: string;
};

// Each entry is an editorial summary of the linked public case, not a
// generated claim or a lookup into the private résumé evidence corpus.
const topics: Topic[] = [
  {
    id: "ai-adoption",
    label: "AI rollout and adoption",
    signals: [
      /\b(?:generative ai|applied ai|ai workflows?|ai products?|llms?|agentic|chatgpt)\b/i,
      /\b(?:pilot|adoption|rollout|enablement|contact cent(?:er|re)|frontline)\b/i,
    ],
    title: "ChatGPT Enterprise at Guitar Center",
    href: "/work/chatgpt-enterprise",
    proof:
      "Daniel led a contact-center AI pilot, shaped workflows and guardrails with partners, and helped build the enablement program for wider adoption.",
    gap: "The case documents an internal rollout. It does not establish adoption by paying external customers.",
    firstStep:
      "Pick one high-friction workflow with the people doing it. Agree on a baseline and on what would make a pilot worth expanding.",
  },
  {
    id: "quality",
    label: "Evidence, evaluation, and trust",
    signals: [
      /\b(?:evaluation|evaluations|evals|grounding|grounded|retrieval|rag|citations?|reliability|human[- ]review)\b/i,
      /\b(?:quality|trust|research|accuracy|hallucinations?|search)\b/i,
    ],
    title: "Immunology Scout",
    href: "/products/immunology-scout",
    proof:
      "Daniel built an early-stage research prototype that surfaces literature and patent leads with citations and room for expert review.",
    gap: "The prototype does not prove production-scale search quality or clinical validation.",
    firstStep:
      "Collect examples where a plausible answer would still be wrong. Use them to agree on a quality bar before expanding the workflow.",
  },
  {
    id: "conversion",
    label: "Checkout, conversion, and experimentation",
    signals: [
      /\b(?:checkout|e[- ]?commerce|conversion|commerce|cart|customer journey)\b/i,
      /\b(?:experiment|experiments|a\/b|funnel|payments|usability)\b/i,
    ],
    title: "Guitar Center checkout redesign",
    href: "/work/checkout-redesign",
    proof:
      "Daniel led product work on the checkout redesign, using usability tasks and a controlled conversion comparison to evaluate the change.",
    gap: "This case is scoped to checkout; it does not establish sole ownership of the broader commerce platform.",
    firstStep:
      "Find the highest-friction step in the funnel and choose a customer and business metric before changing the flow.",
  },
  {
    id: "platform",
    label: "Platform and agent tool prototypes",
    signals: [
      /\b(?:mcp|model context protocol|developer tooling|tool integration|tooling|agent interoperability|api integration)\b/i,
      /\b(?:prototype|prototypes|platform|agents?|integrations?)\b/i,
    ],
    title: "Sound Seeker platform exploration",
    href: "/work/ai-platform-mcp",
    proof:
      "Daniel led a hackathon team building a working gear-discovery prototype that informed his platform thinking.",
    gap: "This case is prototype evidence; it does not establish a production platform launch or sole engineering ownership.",
    firstStep:
      "Prototype one end-to-end tool interaction and identify where the user needs to see, correct, or stop the system.",
  },
  {
    id: "creative",
    label: "Creative and interactive product building",
    signals: [
      /\b(?:creative tools?|creative technolog(?:y|ies)|interactive experiences?|computer vision|hand tracking|gesture|experiential)\b/i,
      /\b(?:music|audio|sound|creative|animation)\b/i,
    ],
    title: "Gravity × Astra",
    href: "/creative/gravity/astra",
    proof:
      "Daniel built an interactive experience that lets visitors explore a simulated system using hand gestures.",
    gap: "The experience does not establish measured commercial adoption.",
    firstStep:
      "Prototype one interaction with the target audience and watch whether people can discover it and recover without a tutorial.",
  },
];

export type RoleBrief = {
  matches: Array<
    Pick<Topic, "id" | "label" | "title" | "href" | "proof" | "gap">
  >;
  firstStep: string | null;
};

export function makeRoleBrief(input: string): RoleBrief {
  // Only published copy can leave this function. Do not return excerpts, raw
  // labels, IDs derived from input, or wording a visitor supplied.
  const text = input.trim().slice(0, MAX_ROLE_BRIEF_LENGTH);
  const ranked = topics
    .flatMap((topic, index) => {
      const score =
        (topic.signals[0].test(text) ? 2 : 0) +
        (topic.signals[1].test(text) ? 1 : 0);
      return score >= 2 ? [{ topic, index, score }] : [];
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 3);
  return {
    matches: ranked.map(
      ({ topic: { id, label, title, href, proof, gap } }) => ({
        id,
        label,
        title,
        href,
        proof,
        gap,
      }),
    ),
    firstStep: ranked[0]?.topic.firstStep ?? null,
  };
}

export const UNPROVEN_ROLE_FIT =
  "This brief highlights matching public evidence. It does not verify every requirement, years of experience, or required credentials.";

export function roleBriefNarration(brief: RoleBrief): string {
  if (!brief.matches.length) return "";
  return [
    "Portfolio Guide. Here is a quick read on the role.",
    ...brief.matches.map(
      ({ label, proof, gap }) => `${label}. ${proof} ${gap}`,
    ),
    UNPROVEN_ROLE_FIT,
    brief.firstStep &&
      `One possible starting point, not a claim about your team: ${brief.firstStep}`,
  ]
    .filter(Boolean)
    .join(" ");
}
