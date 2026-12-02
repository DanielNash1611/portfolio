import type { WorkEntry } from "@/content/portfolio";
import type { PageContext } from "@/lib/portfolio-guide/types";

export const digitalFusionOutcome =
  "The workflow was a key contributor to the department’s move from operating at a loss to profitability.";
export const digitalFusionBoundary =
  "The case shows a qualitative contribution to profitability, not sole causation or a quantified change in revenue or margin.";
export const digitalFusionClaim =
  "Built a self-service ordering workflow connecting Shopify, Zapier, and Trello for DigitalFusion’s fine-art production customers. " +
  digitalFusionOutcome;

export const digitalFusion: WorkEntry = {
  slug: "digitalfusion",
  href: "/work/digitalfusion",
  title: "From artist order to print production",
  eyebrow: "DigitalFusion · B2B workflow design",
  summary:
    "I gave artists a way to manage orders and print specifications themselves, and connected those orders to the production team’s Trello board. The workflow was a key contributor to the department’s turnaround to profitability.",
  description:
    "A self-service ordering workflow for fine-art production customers, with a look at cross-team handoffs and custom frame quoting.",
  company: "DigitalFusion",
  role: "Workflow design and implementation",
  timeframe: "2017–2020",
  heroImage: "/images/digitalfusion/print-to-production.svg",
  heroImageAlt:
    "Editorial illustration of a framed coastal print and its print production ticket. Not a historical artifact.",
  tags: [
    "B2B ecommerce",
    "Self-service ordering",
    "Workflow automation",
    "Production operations",
    "Shopify",
    "Zapier",
    "Trello",
  ],
  featuredMetrics: [],
  context: [
    "Independent artists bought digitizing, printing, and framing from us, then sold their work to their own clients. DigitalFusion was the production partner, not their sales channel.",
  ],
  problem: [
    "A print order could take days of back-and-forth to pin down specifications. Artists had to wait for a response, and the team had to translate the conversation into work it could start.",
  ],
  strategicInsight: [
    "Let artists enter their own order details and send that information straight to the board the production team already used.",
  ],
  optionsAndTradeoffs: [],
  execution: [
    {
      title: "Order to production",
      body: "I connected Shopify to Trello through Zapier. The artist managed the order and its specifications in Shopify, and the production team received a card it could act on.",
    },
    {
      title: "Production to billing",
      body: "I set up Trello workflows across departments with automated handoffs. For example, staff could filter delivered jobs to see which still needed invoicing, and recurring exceptions could be documented for the next person. That made work visible; it did not issue invoices.",
    },
    {
      title: "Quote custom frames",
      body: "I built a spreadsheet calculator for custom framing. The 2019 calculator survives in Excel and Google Sheets. Moulding used perimeter, while mat board, backing, and acrylic used area; the spreadsheet also modeled labor, waste, and bulk buying.",
    },
  ],
  impact: [],
  results: [
    "The production team could act on a complete order as soon as it arrived instead of waiting on the usual correspondence.",
    digitalFusionOutcome,
  ],
  reflection: [
    "The biggest improvement was giving artists control over their order details and giving the next team enough information to act, without making either group move to another tool.",
  ],
  visuals: [],
  testimonialIds: [],
};

export const digitalFusionGuide: Partial<PageContext> = {
  category: "B2B commerce and workflow automation",
  domains: ["B2B commerce", "Fine-art production", "Workflow automation"],
  tools: ["Shopify", "Zapier", "Trello", "Excel", "Google Sheets"],
  strengths: [
    "Self-service ordering",
    "Production handoffs",
    "Operational workflow design",
  ],
  evidenceHighlights: [
    {
      label: "External customer workflow",
      type: "outcome",
      detail: digitalFusionClaim,
    },
    {
      label: "Internal handoffs",
      type: "workflow",
      detail:
        "Designed a multi-workspace Trello setup that guided tasks from intake to completion and made the work visible to the next team. The billing example shows a queue of delivered jobs that still needed invoicing.",
    },
    {
      label: "Custom quoting",
      type: "artifact",
      detail:
        "Built a frame calculator; the public demo uses fictional rates and a sample print.",
    },
  ],
  claimBoundaries: {
    directOwnership: [
      "Daniel designed and built the ordering integration, set up cross-department Trello workflows, and built the framing spreadsheet.",
    ],
    explicitUnknowns: [
      "The billing example does not establish automated invoice issuance.",
    ],
    implementation: [
      digitalFusionBoundary,
      "DigitalFusion sold production services to artists. It was not the artists’ sales channel. The workflow illustration and prices on the page are fictional examples.",
    ],
  },
  recruiterPrompts: [
    "How did Daniel turn a Shopify order into work the print team could start?",
    "What was Daniel responsible for at DigitalFusion?",
    "What does this case establish about business impact?",
  ],
  relatedProjectSlugs: ["checkout-redesign", "contact-center-roadmap"],
};
