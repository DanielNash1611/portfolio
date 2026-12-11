import { digitalFusionGuide } from "@/content/projects/digitalfusion";
import { zimmerGuide } from "@/content/projects/zimmer-ai-prototypes";
import type {
  InterestTag,
  PageArtifact,
  PageContext,
} from "@/lib/portfolio-guide/types";
import { creativeGuideMetadata } from "@/content/projects/creative-guide";
import {
  omsDeliveryBoundary,
  omsDeliveryMilestones,
} from "@/content/projects/oms-delivery";
import {
  decisionsEvaluation,
  modelBakeoff,
} from "@/content/projects/decisions-evaluation";

import {
  roadmapDiscoveryActivities,
  roadmapSequencingSummary,
  roadmapStory,
} from "@/content/projects/contact-center-roadmap";

type GuideOverlay = Partial<
  Pick<
    PageContext,
    | "category"
    | "oneLiner"
    | "role"
    | "companyOrProject"
    | "timeframe"
    | "problem"
    | "actions"
    | "outcomes"
    | "metrics"
    | "tools"
    | "leadershipSignals"
    | "relatedProjectSlugs"
    | "tags"
    | "roleLens"
    | "domains"
    | "strengths"
    | "senioritySignals"
    | "projectType"
    | "evidenceHighlights"
    | "claimBoundaries"
    | "recruiterPrompts"
    | "crossPageLinks"
    | "authoredSections"
  >
> & {
  artifacts?: PageArtifact[];
  interestTags?: InterestTag[];
};

export const portfolioGuideMetadata: Record<string, GuideOverlay> = {
  ...creativeGuideMetadata,
  "contact-center-roadmap": {
    category: "Product leadership and operations",
    roleLens: ["senior-product-manager", "product-leader"],
    strengths: ["leadership", "enablement", "operations", "contact-center"],
    interestTags: ["pm-leadership"],
    authoredSections: [
      {
        label: "How the first PM got started and when the roadmap request arrived",
        snippets: [
          roadmapStory.opening,
          "Daniel began discovery before the roadmap request, finding 16 systems where leadership expected about five. About six weeks into the assignment he felt ready to build the roadmap, and within days the Contact Center director relayed the CEO’s request for one.",
        ],
      },
      {
        label: "Discovery activities before the Contact Center roadmap",
        snippets: roadmapDiscoveryActivities.map(({ title, detail }) => `${title}. ${detail}`),
      },
      {
        label: "How the roadmap won support and why returns came first",
        snippets: [
          roadmapSequencingSummary,
          roadmapStory.longerTerm,
        ],
      },
      {
        label: "The planning practice and handoff to the incoming PM",
        snippets: [roadmapStory.practice, roadmapStory.handoff, roadmapStory.reflection],
      },
      {
        label: "One-year results and what accounted for the hold-time savings",
        snippets: [
          roadmapStory.results,
          "The circles’ quarterly stages are planned milestones. The earlier feature timeline is a separate reconstruction based on slide 36 and Daniel’s recollection.",
        ],
      },
    ],
    evidenceHighlights: [
      { label: "First dedicated PM", detail: roadmapStory.opening, type: "ownership" },
      { label: "Discovery before the executive request", detail: roadmapStory.request, type: "workflow" },
      { label: "Executive and cross-functional alignment", detail: roadmapStory.alignment, type: "workflow" },
      { label: "Incoming PM used the roadmap", detail: roadmapStory.handoff, type: "outcome" },
      { label: "One-year review", detail: roadmapStory.results, type: "metric" },
    ],
    claimBoundaries: {
      directOwnership: [
        "Daniel started discovery, created and presented the roadmap, and trained the incoming PM on it.",
      ],
      influence: [
        "In Daniel’s firsthand account, the incoming PM kept using the roadmap and quickly began contributing to meaningful decisions. Contact Center and Technology leaders backed the direction together.",
      ],
      explicitUnknowns: [
        "The original first draft, the successor’s specific decisions and ramp time, and sole implementation ownership are not established.",
      ],
    },
    recruiterPrompts: [
      "What did Daniel establish as the Contact Center’s first PM?",
      "How did he get leadership aligned?",
      "What did the next PM inherit?",
    ],
    relatedProjectSlugs: ["jira-product-discovery", "chatgpt-enterprise"],
    crossPageLinks: [
      { slug: "jira-product-discovery", bridge: "Read how Daniel helped build shared planning and prioritization practices across teams." },
      { slug: "chatgpt-enterprise", bridge: "Read the separate pilot and enterprise adoption case." },
    ],
  },
  "zimmer-ai-prototypes": zimmerGuide,
  digitalfusion: digitalFusionGuide,
  "ai-career-operating-system": {
    category: "AI product systems",
    oneLiner:
      "Designed a governed AI workflow that turns approved career evidence into recruiter-ready artifacts through bounded retrieval, configured advisory reviewers, and human approval.",
    role: "Product architecture, evidence boundaries, evaluation design, and quality control",
    companyOrProject: "DanielNash.co + ResumeCustomizer",
    timeframe: "2026",
    problem:
      "Hiring teams need fast access to credible proof, while AI-generated application materials introduce risks around unsupported claims, generic output, and unclear ownership.",
    actions: [
      "Separated recruiter-facing UX from the long-running resume engine through authenticated server-to-server APIs.",
      "Released a site-wide portfolio assistant connected to public-safe career evidence through authenticated hybrid retrieval. Decisions routing handles eligible broader questions; direct questions can bypass it. Daniel directed the AI-assisted implementation while retaining source and ownership boundaries.",
      "Defined role-aware generation, six configured advisory review agents, structural PDF checks, and explicit human accountability. Directed AI-assisted evaluation tooling that reuses recorded outputs and prepares source-cited Codex review packets, keeping deterministic regression checks separate from semantic answer review.",
    ],
    outcomes: [
      "Created an inspectable workflow spanning portfolio discovery, evidence retrieval, resume generation, evaluation, and PDF delivery.",
      "Released a page-aware Guide that can show a reviewed answer immediately and keep looking for stronger evidence in the background when useful.",
      "Stored historical acceptable-response counts of 5/12 and 11/12 on the same 12 authored cases after grounding and source-separation changes, with gpt-5 answers and gpt-5-mini judging.",
      "Made current limits visible, including process-local queueing, incomplete funnel instrumentation, and advisory final-judge rejection.",
    ],
    metrics: [
      "Portfolio Guide evaluation inventory: 43 authored cases.",
      "Resume review system: 6 configured advisory agents.",
      "Role positioning model: 3 template lanes.",
      "Historical Portfolio Guide comparison: 5/12 to 11/12 recorded acceptable responses, same 12 authored questions, model-judged March 30–31, 2026; not a current production score.",
    ],
    tools: [
      "Next.js and TypeScript",
      "OpenAI Responses API",
      "Ollama local models",
      "Authenticated server-to-server APIs",
      "Playwright and Chromium PDF rendering",
      "Deterministic role and source checks",
    ],
    leadershipSignals: [
      "Framed the work as a governed evidence workflow with explicit users, boundaries, failure modes, and quality definitions.",
      "Used AI development agents to accelerate implementation while retaining responsibility for product direction, acceptance criteria, evals, and public claims.",
      "Kept implementation gaps and missing instrumentation visible instead of presenting roadmap capabilities as current outcomes.",
    ],
    evidenceHighlights: [
      {
        label: "Cross-product boundary",
        detail:
          "The browser calls only Portfolio routes; Portfolio injects the shared bearer token for ResumeCustomizer server-to-server calls.",
        type: "workflow",
      },
      {
        label: "Source-audited retrieval",
        detail:
          "Released a site-wide portfolio assistant connected to public-safe career evidence through authenticated hybrid retrieval. Decisions routing handles eligible broader questions; direct questions can bypass it. The warm October 22 synthetic query verified authenticated career and Portfolio hybrid retrieval. Retrieval candidates are distinct from actually selected/cited evidence; canonical page grounding and safe fallback remain supported.",
        type: "workflow",
      },
      {
        label: "Qualified eval improvement",
        detail:
          "Historical March 30–31, 2026 stored runs recorded acceptable responses increasing from 5/12 to 11/12 on the same 12 authored cases, with gpt-5 answers and gpt-5-mini judging, after grounding and source-separation changes.",
        type: "metric",
      },
      {
        label: "Visible product limits",
        detail:
          "The page explicitly identifies durable queueing, joined funnel analytics, shared evidence identifiers, and a hard reject gate as future work.",
        type: "ownership",
      },
      {
        label: "Documented deployment asset reduction",
        detail:
          "Separated large portfolio recordings from deployment bundles, preserving the original media with checksum verification and adding asset-budget checks. Documented uncompressed static files decreased from 147.65 MiB to 81.58 MiB. Evidence: merged PR #11 (https://github.com/DanielNash1611/portfolio/pull/11), docs/deployment-storage.md, and docs/deployment-media.json; the inventory excludes server bundles and was not independently rerun by this content review. This file inventory establishes no runtime, billing, storage-reclamation or semantic AI-quality outcome.",
        type: "metric",
      },
      {
        label: "Bounded Decisions routing",
        detail:
          "Directed AI-assisted integration of Decisions API routing and bounded claim selection into the deployed site-wide assistant while preserving source attribution and ownership qualifications. Decisions handles eligible broader questions; the two October 22 live questions bypassed it. Portfolio PRs #13/#15/#18/#19 establish the released source, not a successful live Decisions call or universal answer/citation quality.",
        type: "workflow",
      },
      {
        // Approved 2026-10-09: Sentinel_702e0ce56d7c8191b47ef2e0af9b2086.
        // Verified local implementation: child01a11e60-9ce8-7047-9a2a-0b11c3bac016;
        // ResumeCustomizer docs/application-profile.md, not private profile contents.
        label: "Private local application profile",
        detail:
          "Added a private local application profile with reviewed facts, source references, confirmation dates, and employer-specific answers. Implemented locally in ResumeCustomizer on October 8, 2026; Daniel directed requirements and reviewed facts, with Codex assisting implementation. This remains a private local workflow.",
        type: "workflow",
      },
      {
        label: "Page-aware Guide release",
        detail:
          "The December 2026 release added 12 reviewed answers, page-aware scope, and optional background evidence retrieval after an initial answer. Twelve is the size of the answer set, not a measured speed or quality improvement. Topic collection was off at launch.",
        type: "workflow",
      },
    ],
    claimBoundaries: {
      directOwnership: [
        "Defined the product thesis, user experience, service boundaries, quality criteria, evaluation behavior, and public claim guardrails represented on the page.",
        "Directed the integration of Portfolio recruiter UX with ResumeCustomizer evidence retrieval and role-specific generation.",
        "Directed the portfolio media separation and preservation work; implementation was AI-assisted.",
        "Directed requirements and reviewed facts for the private local application profile; Codex assisted implementation.",
      ],
      influence: [
        "Used AI development agents to accelerate implementation and iteration while retaining product and quality accountability.",
      ],
      conceptualExploration: [
        "Durable queueing, joined recruiter-funnel analytics, shared page-to-evidence identifiers, and a hard reject gate are documented next investments.",
      ],
      implementation: [
        "Deployed source includes the site-wide assistant, authenticated public-safe career hybrid retrieval, conditional Decisions routing, bounded claim selection, resume-job boundaries, advisory reviews and PDF checks. The warm October 22 synthetic query verified career and Portfolio hybrid retrieval; both checked questions bypassed Decisions routing.",
        "The page does not claim sole hand-coding or independent implementation of every component.",
        "Portfolio PR #11 merged on October 15, 2026 at 04:09 UTC (merge 4d33ab9da2a9bece8522a9efee24b3f2b188bfe1). docs/deployment-storage.md and docs/deployment-media.json document media preservation, SHA-256 verification, and static asset-budget checks.",
        "The application profile was implemented locally in ResumeCustomizer on October 8, 2026. It remains a private local workflow, separate from hosted release status; its private contents are excluded from public portfolio evidence and hosted generation.",
      ],
      explicitUnknowns: [
        "The repositories do not establish external customer adoption, recruiter conversion, hiring outcomes, enterprise scale, or a current full-suite evaluation pass rate.",
        "The 5/12 to 11/12 result is historical recorded acceptance in the same 12 authored cases, with model judging; deterministic-only replay is 11/12 to 12/12. It is not raw judge-label counting, a current production/universal score, or an improvement caused by Decisions release or Codex review tooling.",
        "The site-wide assistant and authenticated public-safe hybrid retrieval are released. Source availability and selected/cited evidence remain distinct; neither the two live questions nor PR #19 establishes universal answer quality, citation success or measured cost savings.",
        "ResumeCustomizer PR #13 deployed the authenticated /api/evidence/search endpoint. One warm synthetic Portfolio question verified career hybrid retrieval on October 22, 2026, while the earlier question timed out; PR #19 repaired ownership selection and extended the single evidence attempt to 40 seconds without a new generated-answer or hosted cold-start check.",
        "The 147.65 MiB to 81.58 MiB figures are repository-documented uncompressed static file inventories, exclude server bundles, and were not independently rerun by this content review.",
        "Media separation does not establish lower bills, faster pages, reclaimed historical deployment storage, production verification by this review, or semantic AI-quality improvement.",
        "Decisions routing is implemented in deployed source and was enabled for the two checked direct questions, which bypassed it; successful live Decisions API use remains unverified. Linked resume skills require exact visible proof. Source-cited Codex review is author-assisted, with packet checks for structure/traceability rather than independent calibration or semantic entailment; no measured cost reduction follows.",
        "The private local application profile has no measured time savings, hiring outcomes, external adoption, application-quality gains, or semantic AI-quality gains.",
      ],
    },
    recruiterPrompts: [
      "What does this system prove about Daniel's AI product judgment?",
      "What particularly was Daniel responsible for?",
      "What's implemented versus still planned?",
      "What do the eval results actually prove?",
      "For the role I entered, what's most relevant here?",
    ],
    roleLens: ["builder-pm", "product-leader"],
    domains: ["ai-product", "platform", "career-workflows"],
    strengths: [
      "ai-product",
      "workflow-design",
      "platform",
      "evaluation",
      "source-grounding",
      "technical-depth",
    ],
    senioritySignals: ["senior", "group", "director"],
    projectType: "product",
    relatedProjectSlugs: [
      "ai-platform-mcp",
      "chatgpt-enterprise",
      "oms-chatgpt-app",
      "immunology-scout",
    ],
    artifacts: [
      {
        label: "Cross-product system map",
        type: "diagram",
        description:
          "Code-native diagram of recruiter UX, server API, tailoring engine, and reviewed output.",
      },
      {
        label: "Eval comparison",
        type: "case-study",
        description:
          "Qualified historical comparison of comparable stored 12-case Guide runs.",
      },
    ],
    crossPageLinks: [
      {
        slug: "ai-platform-mcp",
        bridge:
          "This case pairs with AI Platform MCP because both show Daniel turning repeated AI workflow needs into reusable system boundaries and product patterns.",
      },
      {
        slug: "chatgpt-enterprise",
        bridge:
          "This connects to ChatGPT Enterprise for measured organizational adoption, governance, and operating-model proof at a larger scale.",
      },
      {
        slug: "oms-chatgpt-app",
        bridge:
          "This connects to the OMS ChatGPT App for another concrete example of authenticated tools, human control, and AI operating inside a real workflow.",
      },
      {
        slug: "immunology-scout",
        bridge:
          "This connects to Immunology Scout for a high-stakes example of retrieval grounding, eval-driven iteration, and expert review.",
      },
    ],
    interestTags: [
      "ai-builder",
      "pm-leadership",
      "platform",
      "technical-depth",
    ],
    authoredSections: [
      {
        label: "Page summary",
        snippets: [
          "AI Career Operating System is a governed AI workflow for turning approved career evidence into recruiter-ready artifacts.",
          "It connects portfolio proof, source-audited evidence retrieval, role-aware resume generation, authenticated APIs, evals, and human review without hiding claim boundaries.",
          "It uses Daniel's job search as a personal operating context to demonstrate transferable AI product decisions without claiming external adoption or enterprise scale.",
        ],
      },
      {
        label: "Why this matters and responsibility",
        snippets: [
          "The product problem is that hiring teams often see polished claims without knowing what evidence supports them.",
          "Daniel defined the product architecture, evidence boundaries, claim-safety rules, workflow stages, evaluation criteria, and portfolio positioning.",
          "AI-assisted development accelerated implementation across the Portfolio Guide and ResumeCustomizer while human review remained the final approval layer.",
        ],
      },
      {
        label: "Product boundaries",
        snippets: [
          "DanielNash.co owns recruiter-facing UX, authored page grounding, Portfolio Guide interactions, direct download, and optional email delivery.",
          "ResumeCustomizer owns public-safe evidence retrieval, role mapping, drafting, specialized reviews, PDF rendering, and temporary job artifacts.",
          "The browser calls only Portfolio routes; the Portfolio server injects the ResumeCustomizer bearer token.",
        ],
      },
      {
        label: "Proof Engine",
        snippets: [
          "Authored current-page content remains the Portfolio Guide's primary source.",
          "Role context changes navigation and explanation, not the underlying facts.",
          "The role-specific resume generator is an action surface, not evidence of role fit.",
        ],
      },
      {
        label: "Tailoring Engine",
        snippets: [
          "ResumeCustomizer uses deterministic triage, three positioning lanes, approved evidence, bridge classification, six configured advisory review agents, and structural PDF validation.",
          "Unsupported requirements are treated as true gaps rather than inserted as candidate claims.",
          "Final-judge rejection is currently advisory even though structural failures can block canonical output or rendering.",
        ],
      },
      {
        label: "Claim-to-Evidence Engine",
        snippets: [
          "The current working trees implement an authenticated ResumeCustomizer evidence endpoint and a Portfolio Guide tool that calls it server-to-server.",
          "Retrieval defaults to publicSafeOnly and sourceAuditedOnly, returns structured evidence rather than raw resume bullets, and uses a safe fallback when evidence is insufficient.",
          "This is not yet a complete evidence graph; shared page-to-evidence identifiers remain future work.",
        ],
      },
      {
        label: "Evaluation evidence",
        snippets: [
          "The Portfolio Guide has 43 authored evaluation cases.",
          "Historical March 30–31, 2026 stored runs recorded acceptable responses increasing from 5/12 to 11/12 on the same 12 authored cases, with gpt-5 answers and gpt-5-mini judging, after grounding and source-separation changes.",
          "The 5/12 to 11/12 result is historical, model-judged and scoped to 12 authored cases; it is not a current full-suite pass claim. Recorded acceptance differs from raw judge-label counts and deterministic-only replay. Directed AI-assisted evaluation tooling that reuses recorded outputs and prepares source-cited Codex review packets, keeping deterministic regression checks separate from semantic answer review. The tooling is not the cause of that older metric, and it establishes no measured savings.",
          "The six configured reviewers are Recruiter Screen, Hiring Manager, Career Coach, Source Auditor, ATS Readability, and Positioning & Bridge Strategist.",
          "The baseline-template pass uses Recruiter Screen, Hiring Manager, Career Coach, and Positioning & Bridge Strategist; the final-resume pass runs all six.",
          "Each reviewer returns structured findings, 1-5 scores, issue severity, source status, and source-backed, needs-source, or reject recommendations.",
          "The review agents are advisory; structural checks can block output, while Daniel retains final approval.",
          "Resume review artifacts expose quality tradeoffs rather than proving universal uplift.",
        ],
      },
      {
        label: "Decisions evaluation journal",
        snippets: [
          decisionsEvaluation.status,
          ...decisionsEvaluation.stages.map((stage) =>
            [
              stage.label,
              stage.result,
              stage.method,
              stage.limit,
              stage.snapshot,
            ].join(" "),
          ),
          decisionsEvaluation.judgeDisclosure,
          decisionsEvaluation.methodology,
        ],
      },
      {
        label: "Historical answer-model bake-off",
        snippets: [
          modelBakeoff.date,
          modelBakeoff.introduction,
          modelBakeoff.method,
          ...modelBakeoff.models.map(
            (row) =>
              `${row.model}: ${row.trials} trials, deterministic ${row.deterministic}, source-aware judged ${row.judged}, median workflow ${row.medianSeconds} seconds, mean helpfulness ${row.helpfulness}/5.`,
          ),
          modelBakeoff.interpretation,
          modelBakeoff.latencyLimit,
          modelBakeoff.costLimit,
          modelBakeoff.auditLimit,
          modelBakeoff.selection,
        ],
      },
      {
        label: "What this proves",
        snippets: [
          "The system demonstrates AI product judgment where models are useful but constrained.",
          "Retrieval is source-aware, claims are bounded, unsafe gaps are surfaced instead of hidden, outputs are reviewed, and quality is measured before public representation.",
        ],
      },
      {
        label: "Implemented and next",
        snippets: [
          "Implemented: a released site-wide assistant connected to public-safe career evidence through authenticated hybrid retrieval; conditional Decisions routing and bounded qualified answers; recorded-output replay and source-cited Codex review packets; authenticated resume-job boundaries, a nine-state lifecycle, six advisory review perspectives and structural PDF checks.",
          "Needs implementation or instrumentation: durable job state and queueing, shared evidence identifiers, joined recruiter-funnel measurement, versioned latency and failure metrics, and a hard gate or explicit override for rejected output.",
        ],
      },
    ],
  },
  "chatgpt-enterprise": {
    category: "Enterprise AI adoption",
    oneLiner:
      "Scaled ChatGPT Enterprise from a controlled pilot into a broader operating model for measurable, trusted adoption.",
    tools: [
      "ChatGPT Enterprise",
      "Custom GPT workflows",
      "Matched-control pilot design",
      "Enablement and champions program",
    ],
    leadershipSignals: [
      "Designed practical governance with Legal, Security, Engineering, and Operations.",
      "Built the enablement, champions, and rollout pattern that scaled beyond the initial pilot.",
    ],
    evidenceHighlights: [
      {
        label: "Reported adoption endpoints",
        detail:
          "Later company-wide adoption was reported at roughly 1,000 licensed users and 800 active users, from earlier endpoints around 150 licensed and 40 active users. The activity measurement period is unspecified, as are observation dates; these are not established DAU figures or pilot cohort counts.",
        type: "metric",
      },
      {
        label: "Credible business signal",
        detail:
          "The six-month contact-center pilot supported a reported ~$2.7M estimated annualized impact. It is a separate business-case estimate, not realized annual revenue or a calculation derived here from the original cohort table.",
        type: "metric",
      },
      {
        label: "Original cohort comparison",
        detail:
          "Roadmap slide 12 reports test/control-adjusted weekly endpoints: AOV $804 to $867 / $851 to $782; conversion 3.27% to 7.73% / 3.76% to 7.14%; revenue per call $26 to $67 / $32 to $56. Both groups improved conversion and revenue per call; the full test-group change alone is not a causal AI lift.",
        type: "metric",
      },
      {
        label: "Original learning plan and governance brief",
        detail:
          "Roadmap slide 23 describes blended online learning, in-person practice, and ChatGPT Champions sharing knowledge, feedback, and innovation. It is a learning design, not a completion or performance report. The separate authored governance brief records early groundwork and proposed next steps, not proof that each proposal shipped.",
        type: "artifact",
      },
      {
        label: "Operating model artifact",
        detail:
          "The page includes sanitized operating-model and champions-program diagrams, not just summary copy.",
        type: "artifact",
      },
      {
        label: "ChatGPT Center of Excellence ownership",
        detail:
          "Daniel started Guitar Center’s ChatGPT Center of Excellence as a grassroots effort, gained leadership backing, and continued running it throughout. The 40+ figure refers to the separate ChatGPT Champions program, not COE headcount.",
        type: "ownership",
      },
    ],
    claimBoundaries: {
      directOwnership: [
        "Led the pilot framing, rollout approach, enablement system, and champions model described on the page.",
        "Started and ran Guitar Center’s grassroots ChatGPT Center of Excellence before and after leadership backed it.",
        "Defined practical governance in partnership with Legal, Security, Engineering, and Operations.",
      ],
      influence: [
        "Worked across multiple functions to make adoption safe and scalable rather than treating it as a single-team rollout.",
      ],
      conceptualExploration: [
        "The page focuses on operating-model design, guardrails, and workflow enablement more than deep implementation detail.",
      ],
      implementation: [
        "It supports workflow and rollout ownership, but it does not claim sole implementation ownership for every GPT workflow or system change.",
      ],
      explicitUnknowns: [
        "The page does not specify team size, org structure, or an exact ownership split across Product, Engineering, Operations, and Security.",
        "The company-wide active-user endpoints do not establish a daily activity window, observation dates, an adoption curve, or additional users beyond the reported licensed-user scope. Do not describe these as DAU or add the contact-center rollout count to the company-wide count.",
        "The weekly source comparison supplies neither the control-group size nor adjustment inputs, observation dates, uncertainty estimates, or a causal AI lift. Both cohorts improved conversion and revenue per call. The ~$2.7M annualized estimate is a separate reported business-case measure, not realized revenue or a model reconstructed from the table.",
        "Source slide 13 describes longer conversations for test agents. Slide 26's survey-estimated time savings are separate self-reports, not objective evidence of lower handle time or improvement across every efficiency indicator.",
      ],
    },
    recruiterPrompts: [
      "For the role I entered, what's most relevant here?",
      "What particularly was Daniel responsible for?",
      "What are the strongest signals on this page?",
      "What should I view next for AI leadership?",
    ],
    roleLens: ["senior-product-manager", "product-leader"],
    domains: ["enterprise-ai", "contact-center"],
    strengths: [
      "ai-product",
      "leadership",
      "scale",
      "governance",
      "experimentation",
      "workflow-design",
    ],
    senioritySignals: ["senior", "group", "director", "exec"],
    projectType: "case-study",
    relatedProjectSlugs: [
      "ai-platform-mcp",
      "oms-chatgpt-app",
      "checkout-redesign",
      "ai-strategy",
    ],
    artifacts: [
      {
        label: "Original pilot measurement slide 12",
        type: "image",
        description:
          "Original roadmap review slide with the weekly test and adjusted-control comparison for average order value, conversion, and revenue per call. Both cohorts and the source limits remain visible on the canonical page.",
      },
      {
        label: "Original training plan slide 23",
        type: "image",
        description:
          "Blended online learning, in-person practice, and cross-department ChatGPT Champions collaboration. The original plan demonstrates a learning design, not completion rates, measured performance improvement, or whether every proposed governance workflow shipped.",
      },
      {
        label: "Enterprise AI operating model",
        type: "diagram",
        description:
          "Sanitized operating model showing how discovery, governance, pilots, and feedback loops fit together.",
      },
      {
        label: "Grassroots champions model",
        type: "diagram",
        description:
          "Sanitized adoption model showing how local workflows and peer enablement supported scale.",
      },
    ],
    crossPageLinks: [
      {
        slug: "ai-platform-mcp",
        bridge:
          "This case pairs with AI Platform MCP because that page shows the reusable systems thinking behind broader AI adoption.",
      },
      {
        slug: "jira-product-discovery",
        bridge:
          "This connects to Jira Product Discovery because both pages show operating-model design, enablement, and cross-functional adoption work.",
      },
      {
        slug: "checkout-redesign",
        bridge:
          "This connects to Checkout Redesign as another example of execution leadership translating into measurable business outcomes.",
      },
      {
        slug: "ai-strategy",
        bridge:
          "This connects to AI Strategy because the essay makes the workflow-fit, trust, and governance logic behind this rollout explicit in portfolio-thinking form.",
      },
    ],
    interestTags: ["pm-leadership", "platform", "technical-depth"],
  },
  "ai-platform-mcp": {
    category: "AI platform strategy",
    oneLiner:
      "Turned early AI validation into a broader point of view on reusable systems, workflow fit, and platform foundations.",
    tools: [
      "Agent-based workflows",
      "Retrieval across structured and unstructured data",
      "MCP-style connector patterns",
      "Workflow orchestration",
    ],
    leadershipSignals: [
      "Translated prototype learnings into reusable platform principles instead of one-off solutions.",
      "Connected emerging orchestration and connector concepts to product decisions executives could act on.",
    ],
    evidenceHighlights: [
      {
        label: "Prototype proof",
        detail:
          "The work started with a hackathon-winning AI concept built for Guitar Center customers.",
        type: "workflow",
      },
      {
        label: "Customer validation",
        detail:
          "A follow-up UX study showed 87% of participants would use it again.",
        type: "metric",
      },
      {
        label: "Reusable systems signal",
        detail:
          "The page explicitly says the work mapped recurring AI workflow patterns across pilots to shape reusable platform foundations.",
        type: "outcome",
      },
      {
        label: "Qualified prototype-to-production timeline",
        // Approved provenance: ResumeCustomizer 24133fd, sources/facts-bank.md
        // and sources/portfolio-sources.md; see docs/decisions-release.md.
        detail:
          "Daniel confirmed AI Platform was pitched in February 2025, proofs of concept were built through October 2025, and a production version deployed in February 2026; the timeline does not establish that the final implementation preserved the full original vision.",
        type: "outcome",
      },
    ],
    claimBoundaries: {
      directOwnership: [
        "Led a team to design and build the original functional AI prototype described on the page.",
        "Mapped recurring AI workflow patterns and translated them into reusable platform principles.",
      ],
      influence: [
        "Connected prototype learnings to broader product and platform direction leaders could act on.",
      ],
      conceptualExploration: [
        "The page moves from concrete prototype evidence into a conceptual point of view on orchestration, connectors, retrieval, and workflow fit.",
      ],
      implementation: [
        "It supports prototype-building and platform framing, but it does not describe end-to-end production implementation ownership.",
        "Approved sources confirm a February 2026 production version; this does not establish that the final implementation preserved the full original vision or that Daniel owned end-to-end production engineering.",
      ],
      explicitUnknowns: [
        "The page does not define team size, org structure, production rollout scale, or which reusable pattern shipped most.",
        "The production timeline does not establish faster or more reliable scaling, quantified platform adoption or performance outcomes, end-to-end production engineering ownership, or preservation of the full original vision.",
      ],
    },
    recruiterPrompts: [
      "How senior is this work?",
      "What particularly was Daniel responsible for?",
      "What's implied but not proven here?",
      "How does this connect to the rest of the portfolio?",
    ],
    roleLens: ["builder-pm", "senior-product-manager"],
    domains: ["platform", "enterprise-ai"],
    strengths: [
      "ai-product",
      "platform",
      "0-to-1",
      "technical-depth",
      "workflow-design",
    ],
    senioritySignals: ["senior"],
    projectType: "case-study",
    relatedProjectSlugs: [
      "chatgpt-enterprise",
      "oms-chatgpt-app",
      "immunology-scout",
      "ai-strategy",
    ],
    artifacts: [
      {
        label: "Hackathon-winning prototype",
        type: "prototype",
        description:
          "The original concept that created the customer signal behind the platform story.",
      },
      {
        label: "UX validation results",
        type: "diagram",
        description:
          "Follow-up validation showing strong would-use-again signal and positive sentiment.",
      },
    ],
    crossPageLinks: [
      {
        slug: "chatgpt-enterprise",
        bridge:
          "This case pairs with ChatGPT Enterprise because it shows the platform and workflow thinking that later supports broader AI operating-model work.",
      },
      {
        slug: "oms-chatgpt-app",
        bridge:
          "This connects to OMS ChatGPT App because both pages show PM-led AI prototyping, but this page is the more strategy-and-systems-heavy version.",
      },
      {
        slug: "immunology-scout",
        bridge:
          "This connects to Immunology Scout because both pages emphasize trustworthy AI workflows, retrieval, and traceable evidence instead of generic chat UX.",
      },
      {
        slug: "ai-strategy",
        bridge:
          "This connects to AI Strategy because the essay distills the workflow-first and middle-layer thinking this case helped shape.",
      },
    ],
    interestTags: ["ai-builder", "platform", "0-to-1", "technical-depth"],
  },
  "checkout-redesign": {
    category: "Commerce execution",
    oneLiner:
      "Improved a high-stakes checkout flow by raising decision quality during execution, not just redesigning the interface.",
    tools: [
      "A/B testing",
      "Usability testing",
      "Context-rich Jira implementation tickets",
    ],
    leadershipSignals: [
      "Kept UX and engineering tightly engaged during the build so feasibility tradeoffs stayed intentional.",
      "Improved implementation quality by giving developers enough context to make stronger in-flight decisions.",
    ],
    evidenceHighlights: [
      {
        label: "Business impact",
        detail:
          "The page cites about ~$16M in estimated annualized revenue impact.",
        type: "metric",
      },
      {
        label: "Execution speed",
        detail:
          "It also cites a 30% faster checkout flow, about ~3% conversion lift, and a 12-week delivery timeline.",
        type: "metric",
      },
      {
        label: "Implementation artifact",
        detail:
          "The page includes a context-rich Jira ticket showing user need, expected behavior, and business rationale in one place.",
        type: "artifact",
      },
    ],
    claimBoundaries: {
      directOwnership: [
        "Helped drive the effort across product, UX, and engineering from problem definition through rollout.",
        "Improved decision quality during execution by creating stronger context for implementation and QA.",
      ],
      influence: [
        "Kept UX actively involved during development so feasibility issues became live product and design decisions rather than isolated engineering compromises.",
      ],
      conceptualExploration: [
        "This page is not primarily a conceptual strategy piece; it is a delivery and execution case grounded in a shipped flow.",
      ],
      implementation: [
        "The page supports execution leadership and implementation guidance, but it does not claim sole design authorship or sole engineering ownership.",
      ],
      explicitUnknowns: [
        "It does not provide a formal ownership matrix, team size, or a function-by-function implementation split.",
      ],
    },
    recruiterPrompts: [
      "What particularly was Daniel responsible for?",
      "What are the strongest signals on this page?",
      "What's implied but not proven here?",
      "What should I view next for execution leadership?",
    ],
    roleLens: ["senior-product-manager"],
    domains: ["commerce"],
    strengths: ["commerce", "experimentation", "ux", "leadership"],
    senioritySignals: ["pm", "senior"],
    projectType: "case-study",
    relatedProjectSlugs: [
      "chatgpt-enterprise",
      "jira-product-discovery",
      "product-philosophy",
    ],
    artifacts: [
      {
        label: "Before and after checkout flow",
        type: "image",
        description:
          "Public screenshots showing how the redesigned flow became easier to scan and complete.",
      },
      {
        label: "Context-rich implementation ticket",
        type: "diagram",
        description:
          "Representative Jira story showing user need, expected behavior, and business rationale in one place.",
      },
    ],
    crossPageLinks: [
      {
        slug: "jira-product-discovery",
        bridge:
          "This case pairs with Jira Product Discovery because both pages show Daniel improving operating quality through clearer decision frameworks and shared execution context.",
      },
      {
        slug: "chatgpt-enterprise",
        bridge:
          "This connects to ChatGPT Enterprise as another example of cross-functional rollout leadership tied to measurable outcomes.",
      },
      {
        slug: "product-philosophy",
        bridge:
          "This connects to Product Philosophy because the essay makes the decision-quality and operating-model logic behind this execution style explicit.",
      },
    ],
    interestTags: ["pm-leadership"],
  },
  launchmuse: {
    category: "AI-native product",
    oneLiner:
      "A focused AI-native release-planning MVP that turns a launch date into a structured campaign plan.",
    role: "PM-led builder",
    tools: [
      "AI-assisted coding",
      "Prompt-driven workflow design",
      "Structured campaign planning",
    ],
    outcomes: [
      "A working live alpha is available for real-world exploration.",
      "The MVP was built quickly to validate workflow value before broader expansion.",
    ],
    leadershipSignals: [
      "Cut scope aggressively to focus on one painful job before expanding the product surface.",
      "Used product framing and fast prototyping to turn an idea into a public workflow quickly.",
    ],
    evidenceHighlights: [
      {
        label: "Live product signal",
        detail:
          "The page makes a working alpha available rather than describing the product only conceptually.",
        type: "artifact",
      },
      {
        label: "Scope discipline",
        detail:
          "It explicitly frames the MVP as a narrow release-planning workflow built to validate value before expanding the surface area.",
        type: "workflow",
      },
    ],
    claimBoundaries: {
      directOwnership: [
        "The page supports PM-led builder ownership of the MVP scope, workflow design, and prototype direction.",
      ],
      influence: [
        "It shows product framing and prototyping choices more than organizational influence across a large team.",
      ],
      conceptualExploration: [
        "This is a concrete 0-to-1 product experiment, not a mature scaled business case.",
      ],
      implementation: [
        "The page supports rapid prototyping and product-building, but it does not break down exact engineering implementation ownership.",
      ],
      explicitUnknowns: [
        "It does not claim production scale, team size, or mature growth metrics.",
      ],
    },
    recruiterPrompts: [
      "What are the strongest signals on this page?",
      "How senior is this work?",
      "What's implied but not proven here?",
    ],
    roleLens: ["builder-pm"],
    domains: ["ai-product"],
    strengths: ["0-to-1", "ai-product", "workflow-design"],
    senioritySignals: ["pm", "senior"],
    projectType: "product",
    relatedProjectSlugs: [
      "oms-chatgpt-app",
      "ai-platform-mcp",
      "immunology-scout",
    ],
    artifacts: [
      {
        label: "LaunchMuse campaign wizard",
        type: "prototype",
        description:
          "The live workflow that moves from release context into a generated six-week campaign plan.",
      },
    ],
    crossPageLinks: [
      {
        slug: "oms-chatgpt-app",
        bridge:
          "This case pairs with OMS ChatGPT App because both pages show PM-led prototyping, but LaunchMuse is the tighter consumer-facing productization example.",
      },
      {
        slug: "ai-platform-mcp",
        bridge:
          "This connects to AI Platform MCP because both pages show workflow-based AI product thinking from different altitudes: one product-first, one systems-first.",
      },
    ],
    interestTags: ["ai-builder", "0-to-1"],
  },
  "immunology-scout": {
    category: "AI + science",
    oneLiner:
      "An early-stage research-grounding concept with actual mechanism-to-source interface captures using fictional Aster data, alongside an expert-informed evaluation account.",
    role: "Early product build and expert-informed evaluation",
    actions: [
      "Daniel's published account describes building formal evals with a scientific collaborator to define useful, trustworthy research outputs.",
      "Structured expert feedback informed a lightweight evaluation set that exposed hallucinated patent references; the page supplies no evaluation scores, case outputs, or expert sign-off.",
      "The published captures show the actual mechanism workspace, relationship selection, and source inspection using invented Aster demonstration fixtures, without a real research thread, external retrieval, or AI request.",
    ],
    tools: [
      "Research workflow design",
      "Mechanism relationship and source inspection",
      "Expert-informed evaluation",
    ],
    outcomes: [
      "Actual application captures make a relationship-to-source interaction inspectable while explicitly identifying the demonstration data as fictional.",
      "The published evaluation account describes detecting hallucinated patent references, without supplying a numeric improvement result or independent validation.",
      "The product remains Concept in progress; its paper-and-patent research workflow is intended product context, not proof of a launched or scientifically validated service.",
    ],
    leadershipSignals: [
      "Framed the opportunity as a trustworthy workflow product rather than a generic answer engine.",
      "Sought scientific expertise to define output quality and expose source failures rather than treating fluent answers as sufficient evidence.",
      "Separated an implemented interface, fictional demonstration content, intended research workflows, and unproven scientific outcomes.",
    ],
    evidenceHighlights: [
      {
        label: "Actual mechanism-to-source interface",
        detail:
          "Captures of Daniel's actual MechanismsWorkspace show a mechanism map, selected relationship, and source panel with a document identifier, access level, and extraction method. All Aster entities, relationships, evidence states, confidence values, and source notes are invented fixtures.",
        type: "artifact",
      },
      {
        label: "Expert-informed evaluation account",
        detail:
          "Daniel's published account says a scientific collaborator helped define useful outputs; structured feedback became a lightweight evaluation set that surfaced hallucinated patent references. No evaluation scores, case outputs, or expert sign-off are supplied on the page.",
        type: "workflow",
      },
      {
        label: "Earlier retrieval workbench",
        detail:
          "The earlier search-and-synthesis workbench remains a separate artifact in the product-context disclosure; paper-and-patent exploration is the intended research workflow.",
        type: "artifact",
      },
      {
        label: "Demonstration boundary",
        detail:
          "The Aster captures demonstrate interface traceability, not a scientific finding, scientific validity, a working patent result, a product launch, or expert approval. No real research thread, external retrieval, or AI request was used for the captures.",
        type: "workflow",
      },
    ],
    claimBoundaries: {
      directOwnership: [
        "The page supports early product build and framing of trustworthy scientific evidence workflows. Daniel's evaluation account describes working with a scientific collaborator; it is not independent validation or expert sign-off.",
      ],
      influence: [
        "Scientific collaborator feedback informed the stated evaluation criteria and exposed hallucinated patent references. The page does not establish a large cross-functional rollout.",
      ],
      conceptualExploration: [
        "The intended paper-and-patent research workflow remains Concept in progress; interface captures are distinct from scientific findings, working patent results, or validated research.",
      ],
      implementation: [
        "Actual MechanismsWorkspace application code rendered the captures in an isolated preview using fictional Aster fixtures. No real research thread, external retrieval, or AI request was used. The captures do not establish a production launch or large-scale deployment.",
      ],
      explicitUnknowns: [
        "The page does not provide evaluation scores, case outputs, expert sign-off, scientific validity, adoption metrics, team size, or proof of a shipped product. Do not infer measured hallucination reduction or expert approval from the fictional demonstration or the evaluation account.",
      ],
    },
    recruiterPrompts: [
      "What are the strongest signals on this page?",
      "What's implied but not proven here?",
      "How does this connect to other AI workflow work here?",
    ],
    roleLens: ["builder-pm"],
    domains: ["healthtech", "research"],
    strengths: ["healthtech", "technical-depth", "0-to-1", "ai-product"],
    senioritySignals: ["pm", "senior"],
    projectType: "product",
    relatedProjectSlugs: ["ai-platform-mcp", "oms-chatgpt-app", "launchmuse"],
    artifacts: [
      {
        label: "Actual mechanism map and selected relationship",
        type: "prototype",
        description:
          "Original application interface captures populated with explicitly fictional Aster entities, relationships, evidence states, and confidence values.",
      },
      {
        label: "Actual source inspection panel",
        type: "prototype",
        description:
          "Source record with a document identifier, access level, extraction method, and explicitly fictional study note. It contains no scientific finding or fabricated PMID, DOI, patent, or external source link.",
      },
      {
        label: "Earlier Immunology Scout retrieval workbench",
        type: "prototype",
        description:
          "The separate earlier search-and-synthesis artifact remains available in the complete-product-context disclosure.",
      },
    ],
    crossPageLinks: [
      {
        slug: "ai-platform-mcp",
        bridge:
          "This case pairs with AI Platform MCP because both pages emphasize trustworthy AI workflows, retrieval, and evidence-backed reasoning.",
      },
      {
        slug: "oms-chatgpt-app",
        bridge:
          "This connects to OMS ChatGPT App because both pages show exploratory AI building, but this one is the more domain-specific and evidence-oriented example.",
      },
    ],
    interestTags: ["healthtech", "technical-depth", "0-to-1"],
  },
  "oms-chatgpt-app": {
    category: "Enterprise AI workflow",
    oneLiner:
      "A public simulated OMS prototype plus a separate internal workflow that reached production connection in March 2026 and small-group production testing in April 2026.",
    role: "PM-led prototype design and internal workflow piloting",
    actions: [
      "Piloted an OpenAI API-integrated operational workflow from a Canvas prototype through production connection and small-group testing, using custom OMS APIs for order lookup and human-in-the-loop cancellation.",
      "Designed lookup and explicit confirmation interactions with PII-safe validation, guardrails, and human review. The public screenshots demonstrate interface states rather than backend enforcement or tool-call ordering.",
    ],
    tools: [
      "Conversational workflow design",
      "Guardrail-oriented interaction design",
      "Mock-data prototyping",
      "OpenAI APIs and custom OMS APIs",
      "Internal system orchestration patterns",
    ],
    outcomes: [
      "The public prototype and recorded screenshots use simulated OMS data and remain inspectable separately from the later internal delivery record.",
      ...omsDeliveryMilestones.map(({ when, detail }) => `${when}: ${detail}`),
      omsDeliveryBoundary,
    ],
    leadershipSignals: [
      "Uses a working prototype to make an enterprise workflow concept tangible and easier to align around.",
      "Frames trust, user control, and safe execution as product requirements rather than implementation details.",
    ],
    evidenceHighlights: [
      {
        label: "Workflow artifact",
        detail:
          "The public simulated prototype and recorded screenshots show order lookup, an irreversible-action warning, an explicit confirmation phrase field, keep-order and cancel choices, and a separate Cancelled state.",
        type: "artifact",
      },
      {
        label: "Trust design",
        detail:
          "It explicitly emphasizes confirmation, visible reasoning, simulated data, and user control.",
        type: "workflow",
      },
      {
        label: "Separate internal delivery record",
        detail:
          "Approved delivery notes, also published on the product page, record a Canvas prototype around April 2025, a working prototype around December 2025, production connection using OpenAI and custom OMS APIs in March 2026, and small-group production testing in April 2026. These milestones do not establish broad adoption or measured business impact.",
        type: "outcome",
      },
    ],
    claimBoundaries: {
      directOwnership: [
        "The page supports PM-led prototype framing, workflow design, and piloting through internal production connection and small-group testing. It does not define end-to-end engineering ownership or the implementation split across teams.",
      ],
      influence: [
        "It shows how a focused prototype created alignment and shaped production viability discussions.",
      ],
      conceptualExploration: [
        "The public demo and screenshots remain simulated prototype evidence. Follow-on SSO, MCP, and architecture exploration should be distinguished from the specifically documented internal production milestones.",
      ],
      implementation: [
        "The separate internal workflow reached production connection in March 2026 with OpenAI APIs and custom OMS APIs, followed by small-group production testing in April 2026. The recorded public screenshots do not prove backend enforcement, tool-call ordering, broad deployment, or production behavior.",
      ],
      explicitUnknowns: [
        "No production adoption or usage metrics, revenue, post-launch time savings, broad rollout, or detailed engineering ownership split is established here. Do not attach the separate ChatGPT Enterprise ~$2.7M annualized pilot estimate or Contact Center return-flow hold-time savings to this OMS application.",
      ],
    },
    recruiterPrompts: [
      "What are the strongest signals on this page?",
      "What particularly was Daniel responsible for?",
      "What's implied but not proven here?",
      "What should I view next for enterprise AI workflow work?",
    ],
    roleLens: ["builder-pm"],
    domains: ["enterprise-ai"],
    strengths: ["0-to-1", "workflow-design", "ai-product"],
    senioritySignals: ["pm", "senior"],
    projectType: "product",
    relatedProjectSlugs: [
      "ai-platform-mcp",
      "chatgpt-enterprise",
      "launchmuse",
    ],
    artifacts: [
      {
        label: "OMS workflow prototype",
        type: "prototype",
        description:
          "Public mock-data prototype and recorded simulated states showing order lookup, cancellation controls, and user choice. These are separate from the internal production delivery record.",
      },
    ],
    crossPageLinks: [
      {
        slug: "ai-platform-mcp",
        bridge:
          "This case pairs with AI Platform MCP because both pages show hands-on AI experimentation maturing into systems thinking, with the platform page carrying the broader strategic arc.",
      },
      {
        slug: "chatgpt-enterprise",
        bridge:
          "This connects to ChatGPT Enterprise because both pages focus on safe AI adoption inside real workflows, but this one makes the product artifact more concrete.",
      },
      {
        slug: "launchmuse",
        bridge:
          "This connects to LaunchMuse as another PM-led build, but OMS ChatGPT App is the more enterprise workflow-oriented example.",
      },
    ],
    interestTags: ["ai-builder", "technical-depth", "0-to-1"],
  },
  "jira-product-discovery": {
    category: "Product ops and enablement",
    oneLiner:
      "Used Jira Product Discovery to turn quarterly wishlist planning into a shared, transparent operating rhythm.",
    role: "Product operations and enablement lead",
    companyOrProject: "The Guitar Center Company",
    problem:
      "Quarterly planning reset too often, lacked shared prioritization criteria, and created weak visibility across product, business, and technology.",
    actions: [
      "Established a unified Jira Product Discovery workspace connected to delivery work.",
      "Standardized prioritization with a RICE model so initiatives could be compared on common criteria.",
      "Built dashboards for themes, impact-versus-effort views, dependencies, and ownership.",
      "Created an 8-week onboarding and enablement program for PMs and cross-functional partners.",
      "Led live training, coaching, and working sessions so JPD became part of how teams planned together.",
    ],
    outcomes: [
      "Shifted the organization from quarterly rebuilds to rolling prioritization.",
      "Achieved full adoption across all nine product managers in the core product organization.",
      "Improved visibility into initiatives, dependencies, and progress against OKRs.",
      "Reduced time-to-align on quarterly roadmaps and made approvals faster and more confident.",
    ],
    metrics: ["Core PM adoption: 9 PMs", "Onboarding program: 8 weeks"],
    tools: [
      "Jira Product Discovery",
      "RICE scoring",
      "Cross-team dashboards",
      "Onboarding curriculum",
    ],
    leadershipSignals: [
      "Defined how the tool should support the operating model instead of treating rollout as a simple tool migration.",
      "Combined rollout, training, and coaching so product, business, and technology partners used the same prioritization language.",
    ],
    evidenceHighlights: [
      {
        label: "Adoption signal",
        detail:
          "The page cites full adoption across all nine PMs in the core product organization.",
        type: "metric",
      },
      {
        label: "Enablement depth",
        detail: "It also cites an 8-week onboarding and enablement program.",
        type: "metric",
      },
      {
        label: "Operational proof",
        detail:
          "Artifacts and outcomes focus on rolling prioritization, OKR visibility, dependencies, and faster roadmap approvals.",
        type: "artifact",
      },
    ],
    claimBoundaries: {
      directOwnership: [
        "Led the JPD rollout, operating-model setup, dashboards, and onboarding program described on the page.",
      ],
      influence: [
        "Worked across PMs and cross-functional partners so the shared prioritization model became part of how teams planned together.",
      ],
      conceptualExploration: [
        "The work is concrete operational enablement, not just a tooling opinion piece.",
      ],
      implementation: [
        "It supports operating-model and enablement ownership, but it does not imply sole ownership of every roadmap decision or team process change.",
      ],
      explicitUnknowns: [
        "The page does not provide a detailed org chart or exact ownership split across Product, Technology, and Business stakeholders.",
      ],
    },
    recruiterPrompts: [
      "What are the strongest signals on this page?",
      "What particularly was Daniel responsible for?",
      "What should I view next for product leadership?",
    ],
    roleLens: ["product-leader"],
    domains: ["operations"],
    strengths: ["leadership", "enablement", "governance", "scale"],
    senioritySignals: ["group", "director", "exec"],
    projectType: "enablement",
    relatedProjectSlugs: [
      "chatgpt-enterprise",
      "checkout-redesign",
      "product-philosophy",
    ],
    artifacts: [
      {
        label: "JPD workspace overview",
        type: "diagram",
        description:
          "A shared planning workspace showing ideas, prioritization, and delivery context in one place.",
      },
      {
        label: "8-week onboarding curriculum",
        type: "case-study",
        description:
          "The enablement program used to teach PMs and cross-functional partners how to work inside the new planning system.",
      },
    ],
    crossPageLinks: [
      {
        slug: "chatgpt-enterprise",
        bridge:
          "This case pairs with ChatGPT Enterprise because both pages show Daniel designing operating rhythms, enablement, and cross-functional adoption systems.",
      },
      {
        slug: "checkout-redesign",
        bridge:
          "This connects to Checkout Redesign because both pages focus on improving decision quality, one through planning systems and one through execution systems.",
      },
      {
        slug: "product-philosophy",
        bridge:
          "This connects to Product Philosophy because the essay turns this operating-model and prioritization work into a broader leadership point of view.",
      },
    ],
    tags: [
      "Product Operations",
      "Strategic Alignment",
      "Jira Product Discovery",
    ],
    interestTags: ["pm-leadership"],
  },
  "ai-strategy": {
    category: "AI strategy and workflow judgment",
    oneLiner:
      "A grounded AI strategy essay arguing that workflow fit, trust, enablement, and the system around the model matter more than model theater.",
    role: "AI product leadership point of view",
    companyOrProject: "Enterprise AI strategy essay",
    timeframe: "4 min read",
    problem:
      "Many AI strategies start with model comparisons before teams understand the workflow, trust requirements, governance boundaries, or operating layer that make adoption durable.",
    actions: [
      "Start with the business outcome and the actual workflow before debating the model.",
      "Treat champions, prompting patterns, examples, feedback loops, and training as part of the product.",
      "Design governance, permissions, context handling, and review paths into the workflow instead of layering them on later.",
    ],
    outcomes: [
      "Makes workflow fit, trust, governance, and the middle layer the center of the AI strategy argument.",
      "Connects the point of view back to concrete contact-center jobs such as pre-call preparation, drafting, and other context-heavy tasks.",
      "Frames adoption and enablement as product design work rather than launch support.",
    ],
    tools: [
      "Workflow mapping",
      "AI enablement and champions",
      "Governance design",
      "Middle-layer systems thinking",
    ],
    leadershipSignals: [
      "Uses real rollout experience to generalize into a practical product strategy point of view rather than an abstract AI hot take.",
      "Frames adoption systems, trust, and governance as product leadership responsibilities.",
    ],
    evidenceHighlights: [
      {
        label: "Workflow-first argument",
        detail:
          "The essay explicitly says enterprise AI succeeds or fails based on workflow fit, trust, and the operating layer around the model.",
        type: "workflow",
      },
      {
        label: "Grounded enterprise example",
        detail:
          "It ties the argument back to helping lead early ChatGPT rollout work in the contact center, including pre-call preparation and drafting workflows.",
        type: "outcome",
      },
      {
        label: "Adoption system signal",
        detail:
          "The page treats champions, training, prompting patterns, and feedback loops as part of the product rather than after-the-fact support.",
        type: "ownership",
      },
    ],
    claimBoundaries: {
      directOwnership: [
        "The page explicitly says Daniel helped lead early ChatGPT rollout work in the contact center and treated enablement as part of the product.",
      ],
      influence: [
        "Uses that experience to shape a broader point of view on how enterprise AI adoption should be designed.",
      ],
      conceptualExploration: [
        "This is primarily a point-of-view essay translating rollout experience into workflow, governance, and product principles.",
      ],
      implementation: [
        "The page discusses the middle layer, tooling, integrations, permissions, and review paths conceptually rather than documenting a specific implementation stack.",
      ],
      explicitUnknowns: [
        "This page does not quantify rollout scale, define exact ownership splits, or describe a single production architecture in detail.",
      ],
    },
    recruiterPrompts: [
      "What does this essay prove about Daniel's AI judgment?",
      "For the role I entered, what's most relevant here?",
      "What's explicit here versus broader portfolio context?",
      "What should I view next for concrete AI proof?",
    ],
    roleLens: ["senior-product-manager", "product-leader"],
    domains: ["enterprise-ai", "platform"],
    strengths: ["ai-product", "workflow-design", "governance", "leadership"],
    senioritySignals: ["senior", "group", "director"],
    projectType: "essay",
    relatedProjectSlugs: ["chatgpt-enterprise", "ai-platform-mcp"],
    crossPageLinks: [
      {
        slug: "chatgpt-enterprise",
        bridge:
          "This essay pairs with ChatGPT Enterprise because that case provides the concrete pilot, rollout, and operating-model proof behind the workflow-first argument.",
      },
      {
        slug: "ai-platform-mcp",
        bridge:
          "This connects to AI Platform MCP because that case shows how the same workflow-first thinking extended into reusable systems and platform foundations.",
      },
    ],
    interestTags: ["pm-leadership", "platform"],
  },
  "the-side-of-ai-i-want-to-be-on": {
    category: "AI leadership and responsible adoption",
    oneLiner:
      "A personal AI leadership essay connecting measurable business value with trust, creativity, human dignity, and a broader vision of human flourishing.",
    role: "AI product leadership point of view",
    companyOrProject: "AI leadership essay",
    timeframe: "7 min read",
    problem:
      "AI is often framed too narrowly around automation and cost reduction, leaving trust, creativity, learning, dignity, and the quality of human work outside the product definition.",
    actions: [
      "Measure revenue, productivity, time savings, adoption, workflow transformation, and operational efficiency.",
      "Treat transparency, role change, support, human review, and practical guardrails as part of the product and operating model.",
      "Evaluate whether AI also improves work quality, creativity, knowledge access, learning, and human agency.",
    ],
    outcomes: [
      "Argues that business impact and human flourishing are complementary product goals rather than opposing positions.",
      "Uses a Guitar Center adoption survey as a qualified example: a majority of respondents reported increased creativity, but the essay gives no exact percentage.",
      "Separates demonstrated professional work from personal exploration and future-facing conviction.",
    ],
    tools: [
      "Enterprise AI adoption",
      "Agentic workflows",
      "Responsible change management",
      "Human-centered product measurement",
    ],
    leadershipSignals: [
      "Connects measurable operating outcomes with trust, transparency, and the human experience of organizational change.",
      "Frames responsible adoption as a product leadership discipline rather than a communications add-on.",
    ],
    evidenceHighlights: [
      {
        label: "Qualified creativity signal",
        detail:
          "The essay says a majority of Guitar Center survey respondents reported increased creativity; it does not publish an exact percentage, sample size, or methodology.",
        type: "outcome",
      },
      {
        label: "Professional grounding",
        detail:
          "The essay grounds the point of view in enterprise AI adoption, agentic workflows, productivity tools, and experiments intended to help people work more effectively.",
        type: "ownership",
      },
      {
        label: "Responsible adoption standard",
        detail:
          "The essay treats transparency about role changes, support, review paths, guardrails, and accountability as product requirements.",
        type: "workflow",
      },
    ],
    claimBoundaries: {
      directOwnership: [
        "The page says Daniel helped run Guitar Center AI adoption surveys and has worked on enterprise AI adoption, agentic workflows, productivity tools, and AI experiments.",
      ],
      influence: [
        "The essay presents Daniel's leadership point of view on how organizations should connect measurable AI value with trust and responsible change.",
      ],
      conceptualExploration: [
        "Creativity, scripture study, knowledge access, life-sciences discovery, and human flourishing are partly personal explorations and future-facing product interests, not all demonstrated enterprise outcomes.",
        "The reference to Elder Gerrit W. Gong explains language that clarified Daniel's thinking; it is not presented as product evidence.",
      ],
      implementation: [
        "The essay discusses product standards and adoption practices, but it does not document a specific architecture, implementation stack, or production system.",
      ],
      explicitUnknowns: [
        "The page does not provide the creativity survey's exact percentage, sample size, question wording, or methodology.",
        "It does not claim that every personal exploration became a shipped product or produced a measured business outcome.",
        "Its statements about the future of work are convictions and aspirations, not forecasts proven by the page.",
      ],
    },
    recruiterPrompts: [
      "What does this essay reveal about Daniel's AI leadership philosophy?",
      "Which claims are grounded in professional experience?",
      "What's personal conviction or future-facing exploration?",
      "What should I view next for measured AI adoption proof?",
    ],
    roleLens: ["product-leader", "senior-product-manager"],
    domains: ["enterprise-ai", "operations"],
    strengths: ["ai-product", "leadership", "governance", "enablement"],
    senioritySignals: ["senior", "group", "director", "exec"],
    projectType: "essay",
    relatedProjectSlugs: ["chatgpt-enterprise", "ai-strategy"],
    crossPageLinks: [
      {
        slug: "chatgpt-enterprise",
        bridge:
          "This essay pairs with ChatGPT Enterprise because that case provides measured rollout, adoption, and operating-model evidence behind the responsible-adoption point of view.",
      },
      {
        slug: "ai-strategy",
        bridge:
          "This connects to AI Strategy because that essay goes deeper on workflow fit, governance, enablement, and the system around the model.",
      },
    ],
    tags: ["AI Leadership", "Responsible Adoption", "Human Flourishing"],
    interestTags: ["pm-leadership", "ai-builder"],
  },
  "product-philosophy": {
    category: "Product leadership and operating model",
    oneLiner:
      "An essay-backed product leadership point of view grounded in operating-model artifacts, decision frameworks, and explicit limits on what actually gained adoption.",
    role: "Product leadership and operating model design",
    companyOrProject: "Operating-model essay with artifact evidence",
    timeframe: "7 min read",
    problem:
      "Without a shared operating model, prioritization becomes subjective, planning disconnects from execution, and product quality depends too heavily on individual PM skill.",
    actions: [
      "Standardized lifecycle, prioritization, review cadence, sprint rhythm, and roadmap language across the team.",
      "Embedded AI-assisted workflows for idea generation, opportunity framing, ROI estimation, and PRD creation.",
      "Introduced a product-types framework to clarify different metrics, time horizons, and dependencies across kinds of product work.",
    ],
    outcomes: [
      "Made the operating model visible so prioritization, planning, and review could be improved intentionally.",
      "Gave teams a shared language for comparing work, aligning across functions, and connecting delivery to impact.",
      "The product-types framework resonated with product teams, but the page explicitly says it did not ultimately gain executive adoption.",
    ],
    tools: [
      "Product lifecycle design",
      "RICE scoring",
      "Review cadence design",
      "AI-assisted planning workflows",
      "Now / Next / Later roadmapping",
    ],
    leadershipSignals: [
      "Turns product leadership into decision-system design instead of generic roadmap judgment.",
      "Supports the point of view with artifacts that show lifecycle, prioritization, review cadence, sprinting, and roadmap language.",
    ],
    evidenceHighlights: [
      {
        label: "Operating-model artifacts",
        detail:
          "The page includes a product lifecycle, RICE worksheet, review cadence, sprint planning flow, roadmap language, and product-types visuals.",
        type: "artifact",
      },
      {
        label: "AI-assisted workflow detail",
        detail:
          "It explicitly says Custom GPTs supported idea generation, opportunity framing, ROI estimation, and PRD creation.",
        type: "workflow",
      },
      {
        label: "Clear limit on adoption",
        detail:
          "The page says the product-types framework resonated with product teams but did not ultimately gain executive adoption.",
        type: "outcome",
      },
    ],
    claimBoundaries: {
      directOwnership: [
        "The page supports direct ownership of the operating-model design, including lifecycle, prioritization, review cadence, sprint rhythm, roadmap language, and AI-assisted planning workflows.",
      ],
      influence: [
        "It also supports cross-functional influence through shared language for prioritization, alignment, and impact.",
      ],
      conceptualExploration: [
        "This is an editorial case for product leadership as systems design, backed by artifacts rather than a narrow feature-delivery story.",
      ],
      implementation: [
        "The page shows frameworks, cadences, and AI-assisted workflows, but it does not claim org-wide adoption of every artifact or a permanent executive mandate.",
      ],
      explicitUnknowns: [
        "The page does not provide business impact metrics, an org chart, or proof that the product-types framework achieved executive adoption.",
      ],
    },
    recruiterPrompts: [
      "What does this page prove about Daniel's product leadership?",
      "How senior is the signal on this page?",
      "What's implied but not proven here?",
      "What should I view next for concrete operating-model proof?",
    ],
    roleLens: ["product-leader", "senior-product-manager"],
    domains: ["operations", "platform"],
    strengths: ["leadership", "enablement", "governance", "scale"],
    senioritySignals: ["senior", "group", "director"],
    projectType: "essay",
    relatedProjectSlugs: [
      "jira-product-discovery",
      "checkout-redesign",
      "chatgpt-enterprise",
    ],
    artifacts: [
      {
        label: "Product lifecycle diagram",
        type: "diagram",
        description:
          "Shows how work moved from early signals through delivery and impact measurement.",
      },
      {
        label: "RICE scoring worksheet",
        type: "diagram",
        description:
          "Makes prioritization criteria comparable across teams and opportunities.",
      },
      {
        label: "Product review cadence",
        type: "diagram",
        description:
          "Connects strategy, execution, and impact in a repeatable review structure.",
      },
      {
        label: "Sprint planning flow",
        type: "diagram",
        description:
          "Shows how team-level execution rhythm aligned with the broader operating model.",
      },
      {
        label: "Now / Next / Later roadmap language",
        type: "diagram",
        description:
          "Makes certainty, sequencing, and tradeoffs legible across time horizons.",
      },
      {
        label: "Product types framework",
        type: "diagram",
        description:
          "Clarifies that consumer, platform, data, AI, and operational work need different evaluation lenses.",
      },
    ],
    crossPageLinks: [
      {
        slug: "jira-product-discovery",
        bridge:
          "This essay pairs with Jira Product Discovery because that page shows the operating-model, prioritization, and onboarding work in a concrete organizational rollout.",
      },
      {
        slug: "checkout-redesign",
        bridge:
          "This connects to Checkout Redesign because that case shows how stronger decision systems improved execution quality in a shipped customer flow.",
      },
      {
        slug: "chatgpt-enterprise",
        bridge:
          "This connects to ChatGPT Enterprise because both pages show Daniel building operating rhythms and adoption systems, one through essay-backed principles and one through measured rollout proof.",
      },
    ],
    interestTags: ["pm-leadership", "platform"],
    authoredSections: [
      {
        label: "Page summary",
        snippets: [
          "Product leadership is not primarily about roadmap judgment.",
          "It is about designing how decisions get made, how tradeoffs are evaluated, and how work connects to outcomes.",
          "The essay is positioned as evidence-backed thinking rather than generic philosophy.",
        ],
      },
      {
        label: "When the system is missing",
        snippets: [
          "Without a shared operating model, prioritization becomes subjective, planning disconnects from execution reality, and product quality depends too much on individual PM skill.",
          "These are not just execution issues; the page explicitly frames them as product problems.",
        ],
      },
      {
        label: "Operating model stance",
        snippets: [
          "The team's operating model is part of the product outcome.",
          "Strong product teams build systems that make good decisions repeatable.",
        ],
      },
      {
        label: "Lifecycle and prioritization",
        snippets: [
          "The page describes a consistent lifecycle from early signals and problem definition through discovery, delivery, and impact measurement.",
          "It also says prioritization was standardized with RICE plus napkin-math estimates grounded in available data.",
        ],
      },
      {
        label: "Review and execution rhythm",
        snippets: [
          "A consistent product review cadence connected strategy, execution, and outcomes.",
          "Clear work-in-progress constraints and sprint structure helped teams focus on delivering outcomes rather than managing backlog volume.",
          "Roadmap communication was standardized through a Now / Next / Later framework.",
        ],
      },
      {
        label: "AI-assisted workflows",
        snippets: [
          "The page explicitly says AI-assisted workflows were embedded across the lifecycle to reduce friction and improve consistency.",
          "Custom GPTs supported idea generation, opportunity framing, ROI estimation, and PRD creation.",
          "This let teams spend less time formatting work and more time evaluating and executing it.",
        ],
      },
      {
        label: "Product types limit",
        snippets: [
          "The page says platform, data, and operational products were being evaluated as if they were consumer product work.",
          "A framework was introduced to clarify different product types, metrics, time horizons, and dependencies.",
          "It also explicitly says the framework resonated with product teams but did not ultimately gain executive adoption.",
        ],
      },
      {
        label: "What changed",
        snippets: [
          "Teams were able to prioritize work on a shared, comparable scale, align more effectively across product, engineering, and stakeholders, and connect delivery to measurable impact.",
          "The closing claim is that the operating model became visible enough to improve intentionally rather than emerging by accident.",
        ],
      },
    ],
  },
};
