import {
  aboutContent,
  creativeEntries,
  getWorkEntry,
  homeContent,
  productEntries,
  siteConfig,
  thinkingEntries,
  workEntries,
  type ProductEntry,
  type ThinkingEntry,
  type WorkEntry,
} from "@/content/portfolio";
import {
  gravityCapabilities,
  gravityBlenderEvolution,
  gravityFilmTranscript,
  gravityDecisionChanges,
  gravityWorkingMethod,
  gravityAuthorship,
  tabletopProcessSteps,
  tabletopProductPrinciples,
  tabletopPublicBoundary,
} from "@/content/creative-page-content";
import { portfolioGuideMetadata } from "@/content/projects/portfolio-guide";
import { CASE_STUDIES } from "@/data/caseStudies";
import { cases } from "@/data/cases";
import { NARRATIVES, type NarrativeId } from "@/data/positioning";
import { testimonials } from "@/data/testimonials";
import type {
  PageArtifact,
  PageAuthoredSection,
  PageContext,
  PageEvidenceHighlight,
  PageRecommendationContext,
  PortfolioContext,
  RecommendationEvidenceLevel,
  RecommendationSummary,
} from "@/lib/portfolio-guide/types";

type CanonicalSource =
  | "work"
  | "product"
  | "legacy-case"
  | "thinking"
  | "creative";

type CanonicalProject = {
  slug: string;
  href: string;
  title: string;
  source: CanonicalSource;
};

const CANONICAL_PROJECTS: CanonicalProject[] = [
  {
    slug: "digitalfusion",
    href: "/work/digitalfusion",
    title: "From artist order to print production",
    source: "work",
  },
  {
    slug: "zimmer-ai-prototypes",
    href: "/work/zimmer-ai-prototypes",
    title: "From discovery to credible AI prototypes",
    source: "work",
  },
  {
    slug: "gravity-astra",
    href: "/creative/gravity/astra",
    title: "Gravity × Astra",
    source: "creative",
  },
  {
    slug: "tabletop-symphony",
    href: "/creative/tabletop-symphony",
    title: "Tabletop Symphony",
    source: "creative",
  },
  {
    slug: "contact-center-roadmap",
    href: "/work/contact-center-roadmap",
    title: "Establishing product management in the Contact Center",
    source: "work",
  },
  {
    slug: "chatgpt-enterprise",
    href: "/work/chatgpt-enterprise",
    title: "ChatGPT Enterprise from pilot to operating model",
    source: "work",
  },
  {
    slug: "ai-platform-mcp",
    href: "/work/ai-platform-mcp",
    title: "From AI experiments to platform foundations",
    source: "work",
  },
  {
    slug: "checkout-redesign",
    href: "/work/checkout-redesign",
    title: "Better execution, faster checkout, measurable growth",
    source: "work",
  },
  {
    slug: "launchmuse",
    href: "/products/launchmuse",
    title: "LaunchMuse",
    source: "product",
  },
  {
    slug: "ai-career-operating-system",
    href: "/products/ai-career-operating-system",
    title: "AI Career Operating System",
    source: "product",
  },
  {
    slug: "immunology-scout",
    href: "/products/immunology-scout",
    title: "Immunology Scout",
    source: "product",
  },
  {
    slug: "oms-chatgpt-app",
    href: "/products/oms-chatgpt-app",
    title: "OMS ChatGPT App",
    source: "product",
  },
  {
    slug: "jira-product-discovery",
    href: "/case-studies/jira-product-discovery",
    title: "Jira Product Discovery (JPD) Adoption & Product Org Enablement",
    source: "legacy-case",
  },
  {
    slug: "ai-strategy",
    href: "/thinking/ai-strategy",
    title: "AI doesn't fail because of the model. It fails in the workflow.",
    source: "thinking",
  },
  {
    slug: "the-side-of-ai-i-want-to-be-on",
    href: "/thinking/the-side-of-ai-i-want-to-be-on",
    title: "The Side of AI I Want to Be On",
    source: "thinking",
  },
  {
    slug: "product-philosophy",
    href: "/thinking/product-philosophy",
    title: "Product leadership is systems design",
    source: "thinking",
  },
];

function normalizePathname(pathname: string): string {
  const [pathOnly] = pathname.split(/[?#]/);
  if (!pathOnly) {
    return "/";
  }

  const normalized =
    pathOnly !== "/" && pathOnly.endsWith("/")
      ? pathOnly.slice(0, -1)
      : pathOnly;

  return normalized || "/";
}

function uniqueStrings(items: Array<string | undefined>): string[] {
  const seen = new Set<string>();
  const results: string[] = [];

  for (const item of items) {
    const value = item?.trim();
    if (!value || seen.has(value)) {
      continue;
    }
    seen.add(value);
    results.push(value);
  }

  return results;
}

function metricToString(metric: {
  label: string;
  value: string;
  detail?: string;
}): string {
  return metric.detail
    ? `${metric.label}: ${metric.value} (${metric.detail})`
    : `${metric.label}: ${metric.value}`;
}

function visualToArtifact(visual: {
  title: string;
  description: string;
  expandable?: boolean;
}): PageArtifact {
  return {
    label: visual.title,
    type: visual.expandable ? "image" : "case-study",
    description: visual.description,
  };
}

function createAuthoredSection(
  label: string,
  snippets: Array<string | undefined>,
): PageAuthoredSection | null {
  const normalizedSnippets = uniqueStrings(snippets);
  if (normalizedSnippets.length === 0) {
    return null;
  }

  return {
    label,
    snippets: normalizedSnippets,
  };
}

function formatTradeoff(option: {
  option: string;
  tradeoff: string;
  selected?: boolean;
}): string {
  return option.selected
    ? `${option.option} (chosen path): ${option.tradeoff}`
    : `${option.option}: ${option.tradeoff}`;
}

function formatExecutionItem(
  item: string | { title: string; body: string },
): string {
  return typeof item === "string" ? item : `${item.title}: ${item.body}`;
}

function buildFallbackEvidenceHighlights(input: {
  metrics?: string[];
  outcomes?: string[];
  actions?: string[];
  artifacts?: PageArtifact[];
}): PageEvidenceHighlight[] {
  const evidence: PageEvidenceHighlight[] = [];

  for (const metric of input.metrics?.slice(0, 2) ?? []) {
    evidence.push({
      label: "Metric",
      detail: metric,
      type: "metric",
    });
  }

  for (const outcome of input.outcomes?.slice(0, 2) ?? []) {
    evidence.push({
      label: "Outcome",
      detail: outcome,
      type: "outcome",
    });
  }

  for (const action of input.actions?.slice(0, 1) ?? []) {
    evidence.push({
      label: "Execution",
      detail: action,
      type: "workflow",
    });
  }

  for (const artifact of input.artifacts?.slice(0, 1) ?? []) {
    evidence.push({
      label: artifact.label,
      detail: artifact.description ?? artifact.label,
      type: "artifact",
    });
  }

  return evidence.slice(0, 4);
}

function buildWorkAuthoredSections(entry: WorkEntry): PageAuthoredSection[] {
  // These sections become the guide's primary grounding source, so we keep them tied
  // to authored portfolio content instead of UI-rendered chat output or DOM scraping.
  return [
    createAuthoredSection("Page summary", [
      entry.summary,
      entry.description,
      ...(entry.heroDetails ?? []),
      ...(entry.heroQuestions ?? []).map(
        (question) => `Key question: ${question}`,
      ),
    ]),
    createAuthoredSection(
      "Featured metrics",
      entry.featuredMetrics.map(metricToString),
    ),
    createAuthoredSection("Overview", entry.overview ?? []),
    createAuthoredSection("Context", entry.context),
    createAuthoredSection("Core problem", entry.problem),
    createAuthoredSection("Strategic insight", entry.strategicInsight),
    createAuthoredSection(
      "Decision and tradeoffs",
      entry.optionsAndTradeoffs.map(formatTradeoff),
    ),
    createAuthoredSection(
      "Execution",
      entry.execution.map(formatExecutionItem),
    ),
    createAuthoredSection("Impact", entry.impact.map(metricToString)),
    createAuthoredSection("Results", entry.results ?? []),
    createAuthoredSection("Scaled beyond pilot", entry.scaledBeyondPilot ?? []),
    createAuthoredSection("Reflection", entry.reflection),
    createAuthoredSection(
      "Artifacts described on page",
      entry.visuals.map((asset) =>
        asset.description
          ? `${asset.title}: ${asset.description}`
          : asset.title,
      ),
    ),
  ].filter((section): section is PageAuthoredSection => section !== null);
}

function buildProductAuthoredSections(
  entry: ProductEntry,
): PageAuthoredSection[] {
  return [
    createAuthoredSection("Page summary", [entry.summary, entry.description]),
    createAuthoredSection(
      "Featured metrics",
      entry.featuredMetrics.map(metricToString),
    ),
    createAuthoredSection("Problem", entry.problem),
    createAuthoredSection("Solution", entry.solution),
    createAuthoredSection(
      "Product experience",
      entry.productExperience.map(
        (step) => `${step.title}: ${step.description}`,
      ),
    ),
    createAuthoredSection("Learnings", entry.learnings),
    createAuthoredSection(
      "Artifacts described on page",
      entry.visuals.map((asset) =>
        asset.description
          ? `${asset.title}: ${asset.description}`
          : asset.title,
      ),
    ),
  ].filter((section): section is PageAuthoredSection => section !== null);
}

function buildThinkingAuthoredSections(
  entry: ThinkingEntry,
): PageAuthoredSection[] {
  return [
    createAuthoredSection("Page summary", [entry.summary, entry.description]),
    createAuthoredSection("Key ideas", entry.keyIdeas),
    ...entry.sections.map((section) =>
      createAuthoredSection(section.title, section.body),
    ),
  ].filter((section): section is PageAuthoredSection => section !== null);
}

function buildLegacyCaseAuthoredSections(slug: string): PageAuthoredSection[] {
  const caseEntry = cases.find((candidate) => candidate.slug === slug);
  const measuredEntry = CASE_STUDIES.find(
    (candidate) => candidate.slug === slug,
  );
  const overlay = portfolioGuideMetadata[slug];

  return [
    createAuthoredSection("Page summary", [
      caseEntry?.summary,
      measuredEntry?.summary,
      overlay?.oneLiner,
    ]),
    createAuthoredSection(
      "Measured results",
      uniqueStrings([
        ...(caseEntry?.kpis?.map((metric) =>
          metric.description
            ? `${metric.label}: ${metric.value} (${metric.description})`
            : `${metric.label}: ${metric.value}`,
        ) ?? []),
        ...(measuredEntry?.headlineMetrics?.map(
          (metric) => `${metric.label}: ${metric.value}`,
        ) ?? []),
        ...(measuredEntry?.measuredMetrics?.map((metric) =>
          metric.context
            ? `${metric.label}: ${metric.value} (${metric.context})`
            : `${metric.label}: ${metric.value}`,
        ) ?? []),
        ...(overlay?.metrics ?? []),
      ]),
    ),
    createAuthoredSection("Problem framing", [overlay?.problem]),
    createAuthoredSection("Actions", overlay?.actions ?? []),
    createAuthoredSection("Outcomes", overlay?.outcomes ?? []),
    createAuthoredSection(
      "Leadership signals",
      overlay?.leadershipSignals ?? [],
    ),
    createAuthoredSection(
      "Artifacts described on page",
      (overlay?.artifacts ?? []).map((artifact) =>
        artifact.description
          ? `${artifact.label}: ${artifact.description}`
          : artifact.label,
      ),
    ),
  ].filter((section): section is PageAuthoredSection => section !== null);
}

function workEntryToPageContext(slug: string): PageContext | null {
  const entry = workEntries.find((candidate) => candidate.slug === slug);
  if (!entry) {
    return null;
  }

  const overlay = portfolioGuideMetadata[slug] ?? {};

  const actions =
    overlay.actions ??
    entry.execution.map((item) =>
      typeof item === "string" ? item : `${item.title}: ${item.body}`,
    );

  const outcomes =
    overlay.outcomes ??
    uniqueStrings([
      ...(entry.results ?? []),
      ...(entry.scaledBeyondPilot ?? []),
      ...entry.impact.map(metricToString),
    ]).slice(0, 8);

  const metrics =
    overlay.metrics ??
    uniqueStrings([
      ...entry.featuredMetrics.map(metricToString),
      ...entry.impact.map(metricToString),
    ]);
  const artifacts =
    overlay.artifacts ?? entry.visuals.map(visualToArtifact).slice(0, 3);

  return {
    slug: entry.slug,
    href: entry.href,
    title: entry.title,
    category: overlay.category,
    oneLiner: overlay.oneLiner ?? entry.summary,
    role: overlay.role ?? entry.role,
    companyOrProject: overlay.companyOrProject ?? entry.company,
    timeframe: overlay.timeframe ?? entry.timeframe,
    problem: overlay.problem ?? entry.problem.join(" "),
    actions,
    outcomes,
    metrics,
    tools: overlay.tools,
    leadershipSignals: overlay.leadershipSignals,
    artifacts,
    relatedProjectSlugs: overlay.relatedProjectSlugs,
    tags: overlay.tags ?? entry.tags,
    interestTags: overlay.interestTags,
    roleLens: overlay.roleLens,
    domains: overlay.domains,
    strengths: overlay.strengths,
    senioritySignals: overlay.senioritySignals,
    projectType: overlay.projectType ?? "case-study",
    evidenceHighlights:
      overlay.evidenceHighlights ??
      buildFallbackEvidenceHighlights({
        metrics,
        outcomes,
        actions,
        artifacts,
      }),
    claimBoundaries: overlay.claimBoundaries,
    recruiterPrompts: overlay.recruiterPrompts,
    crossPageLinks: overlay.crossPageLinks,
    authoredSections:
      overlay.authoredSections ?? buildWorkAuthoredSections(entry),
  };
}

function productEntryToPageContext(slug: string): PageContext | null {
  const entry = productEntries.find((candidate) => candidate.slug === slug);
  if (!entry) {
    return null;
  }

  const overlay = portfolioGuideMetadata[slug] ?? {};

  const outcomes =
    overlay.outcomes ??
    uniqueStrings([
      ...entry.featuredMetrics.map(metricToString),
      ...entry.learnings,
    ]).slice(0, 6);
  const actions =
    overlay.actions ??
    entry.productExperience.map((step) => `${step.title}: ${step.description}`);
  const metrics = overlay.metrics ?? entry.featuredMetrics.map(metricToString);
  const artifacts =
    overlay.artifacts ?? entry.visuals.map(visualToArtifact).slice(0, 3);

  return {
    slug: entry.slug,
    href: entry.href,
    title: entry.title,
    category: overlay.category,
    oneLiner: overlay.oneLiner ?? entry.summary,
    role: overlay.role,
    companyOrProject: overlay.companyOrProject ?? entry.title,
    timeframe: overlay.timeframe ?? entry.status,
    problem: overlay.problem ?? entry.problem.join(" "),
    actions,
    outcomes,
    metrics,
    tools: overlay.tools,
    leadershipSignals: overlay.leadershipSignals,
    artifacts,
    relatedProjectSlugs: overlay.relatedProjectSlugs,
    tags: overlay.tags ?? entry.tags,
    interestTags: overlay.interestTags,
    roleLens: overlay.roleLens,
    domains: overlay.domains,
    strengths: overlay.strengths,
    senioritySignals: overlay.senioritySignals,
    projectType: overlay.projectType ?? "product",
    evidenceHighlights:
      overlay.evidenceHighlights ??
      buildFallbackEvidenceHighlights({
        metrics,
        outcomes,
        actions,
        artifacts,
      }),
    claimBoundaries: overlay.claimBoundaries,
    recruiterPrompts: overlay.recruiterPrompts,
    crossPageLinks: overlay.crossPageLinks,
    authoredSections:
      overlay.authoredSections ?? buildProductAuthoredSections(entry),
  };
}

function legacyCaseToPageContext(slug: string): PageContext | null {
  const caseEntry = cases.find((candidate) => candidate.slug === slug);
  const measuredEntry = CASE_STUDIES.find(
    (candidate) => candidate.slug === slug,
  );
  const overlay = portfolioGuideMetadata[slug];

  if (!caseEntry && !measuredEntry && !overlay) {
    return null;
  }

  const metrics =
    overlay?.metrics ??
    uniqueStrings([
      ...(caseEntry?.kpis?.map(metricToString) ?? []),
      ...(measuredEntry?.headlineMetrics?.map(metricToString) ?? []),
      ...(measuredEntry?.measuredMetrics?.map(metricToString) ?? []),
    ]);

  return {
    slug,
    href: caseEntry?.href ?? measuredEntry?.href ?? `/case-studies/${slug}`,
    title:
      caseEntry?.title ??
      measuredEntry?.title ??
      overlay?.oneLiner ??
      "Project detail",
    category: overlay?.category,
    oneLiner: overlay?.oneLiner ?? caseEntry?.summary ?? measuredEntry?.summary,
    role: overlay?.role,
    companyOrProject: overlay?.companyOrProject,
    timeframe: overlay?.timeframe,
    problem: overlay?.problem,
    actions: overlay?.actions,
    outcomes: overlay?.outcomes,
    metrics,
    tools: overlay?.tools,
    leadershipSignals: overlay?.leadershipSignals,
    artifacts: overlay?.artifacts,
    relatedProjectSlugs: overlay?.relatedProjectSlugs,
    tags: overlay?.tags ?? caseEntry?.tags,
    interestTags: overlay?.interestTags,
    roleLens: overlay?.roleLens ?? caseEntry?.roleLens,
    domains: overlay?.domains,
    strengths: overlay?.strengths,
    senioritySignals: overlay?.senioritySignals,
    projectType: overlay?.projectType ?? "enablement",
    evidenceHighlights:
      overlay?.evidenceHighlights ??
      buildFallbackEvidenceHighlights({
        metrics,
        outcomes: overlay?.outcomes,
        actions: overlay?.actions,
        artifacts: overlay?.artifacts,
      }),
    claimBoundaries: overlay?.claimBoundaries,
    recruiterPrompts: overlay?.recruiterPrompts,
    crossPageLinks: overlay?.crossPageLinks,
    authoredSections:
      overlay?.authoredSections ?? buildLegacyCaseAuthoredSections(slug),
  };
}

function thinkingEntryToPageContext(slug: string): PageContext | null {
  const entry = thinkingEntries.find((candidate) => candidate.slug === slug);
  if (!entry) {
    return null;
  }

  const overlay = portfolioGuideMetadata[slug] ?? {};
  const actions = overlay.actions;
  const outcomes = overlay.outcomes;
  const metrics = overlay.metrics;
  const artifacts = overlay.artifacts;

  return {
    slug: entry.slug,
    href: entry.href,
    title: entry.title,
    category: overlay.category,
    oneLiner: overlay.oneLiner ?? entry.summary,
    role: overlay.role,
    companyOrProject: overlay.companyOrProject ?? entry.title,
    timeframe: overlay.timeframe ?? entry.readTime,
    problem: overlay.problem ?? entry.description,
    actions,
    outcomes,
    metrics,
    tools: overlay.tools,
    leadershipSignals: overlay.leadershipSignals,
    artifacts,
    relatedProjectSlugs: overlay.relatedProjectSlugs,
    tags: overlay.tags ?? entry.tags,
    interestTags: overlay.interestTags,
    roleLens: overlay.roleLens,
    domains: overlay.domains,
    strengths: overlay.strengths,
    senioritySignals: overlay.senioritySignals,
    projectType: overlay.projectType ?? "essay",
    evidenceHighlights:
      overlay.evidenceHighlights ??
      buildFallbackEvidenceHighlights({
        metrics,
        outcomes,
        actions,
        artifacts,
      }),
    claimBoundaries: overlay.claimBoundaries,
    recruiterPrompts: overlay.recruiterPrompts,
    crossPageLinks: overlay.crossPageLinks,
    authoredSections:
      overlay.authoredSections ?? buildThinkingAuthoredSections(entry),
  };
}

function creativeEntryToPageContext(slug: string): PageContext | null {
  const entry = creativeEntries.find((candidate) => candidate.slug === slug);
  if (!entry) return null;
  const overlay = portfolioGuideMetadata[slug] ?? {};
  const sharedSections: PageAuthoredSection[] =
    slug === "gravity-astra"
      ? [
          {
            label: "Capabilities",
            snippets: gravityCapabilities.map(
              (step) => `${step.title}: ${step.body}`,
            ),
          },
          {
            label: "Blender evolution",
            snippets: gravityBlenderEvolution.map(
              (step) => `${step.title}: ${step.body}`,
            ),
          },
          {
            label: "Film transcript",
            snippets: gravityFilmTranscript.map(
              (cue) => `${cue.time}: ${cue.text}`,
            ),
          },
          {
            label: "What testing changed",
            snippets: gravityDecisionChanges.map(
              (step) =>
                `${step.label} — before: ${step.before} After: ${step.after}`,
            ),
          },
          {
            label: "My approach",
            snippets: gravityWorkingMethod.map(
              (step) => `${step.title}: ${step.body}`,
            ),
          },
          {
            label: "Authorship",
            snippets: [
              `Astra accelerated: ${gravityAuthorship.accelerated}`,
              `I remained responsible for: ${gravityAuthorship.responsible}`,
            ],
          },
        ]
      : [
          {
            label: "Creating the alpha",
            snippets: tabletopProcessSteps.map(
              (step) => `${step.title}: ${step.body}`,
            ),
          },
          {
            label: "Experience principles",
            snippets: tabletopProductPrinciples.map(
              (step) => `${step.title}: ${step.description}`,
            ),
          },
          {
            label: "The public boundary",
            snippets: [
              tabletopPublicBoundary.shared,
              tabletopPublicBoundary.private,
            ],
          },
        ];
  return {
    ...overlay,
    slug: entry.slug,
    href: entry.href,
    title: entry.title,
    oneLiner: overlay.oneLiner ?? entry.summary,
    companyOrProject: entry.title,
    tags: overlay.tags ?? entry.tags,
    projectType: "creative-experience",
    authoredSections: [
      { label: "Page summary", snippets: [entry.summary, entry.description] },
      ...entry.sections.map((section) => ({
        label: section.title,
        snippets: section.body,
      })),
      ...sharedSections,
    ],
  };
}

export function getCanonicalProjects(): CanonicalProject[] {
  return [...CANONICAL_PROJECTS];
}

export function getCanonicalProjectBySlug(
  slug: string,
): CanonicalProject | null {
  return CANONICAL_PROJECTS.find((project) => project.slug === slug) ?? null;
}

export function getPageContextBySlug(slug: string): PageContext | null {
  const project = getCanonicalProjectBySlug(slug);
  if (!project) {
    return null;
  }

  switch (project.source) {
    case "creative":
      return creativeEntryToPageContext(slug);
    case "work":
      return workEntryToPageContext(slug);
    case "product":
      return productEntryToPageContext(slug);
    case "legacy-case":
      return legacyCaseToPageContext(slug);
    case "thinking":
      return thinkingEntryToPageContext(slug);
    default:
      return null;
  }
}

export function getPageContextByPath(pathname: string): PageContext | null {
  const normalizedPathname = normalizePathname(pathname);
  const project =
    CANONICAL_PROJECTS.find(
      (candidate) => candidate.href === normalizedPathname,
    ) ?? null;

  if (!project) {
    return null;
  }

  return getPageContextBySlug(project.slug);
}

export function getAllCanonicalPageContexts(): PageContext[] {
  return CANONICAL_PROJECTS.map((project) =>
    getPageContextBySlug(project.slug),
  ).filter((pageContext): pageContext is PageContext => Boolean(pageContext));
}

export function getPortfolioContext(): PortfolioContext {
  const featuredSlugs = uniqueStrings([
    ...homeContent.featuredWork,
    ...homeContent.featuredProducts,
    ...homeContent.featuredThinking,
  ]).filter((slug) => Boolean(getCanonicalProjectBySlug(slug)));

  return {
    portfolioSubject: {
      name: siteConfig.name,
      shortName: siteConfig.name.split(" ")[0] ?? siteConfig.name,
      authoredInFirstPerson: true,
    },
    bioSummary: aboutContent.summary,
    positioning: NARRATIVES.map((narrative) => narrative.positioning),
    strengths: aboutContent.principles,
    careerThemes: homeContent.positioning.categories.map(
      (category) => `${category.title}: ${category.description}`,
    ),
    skillMap: {
      [homeContent.positioning.categories[0].title]: [
        "chatgpt-enterprise",
        "ai-platform-mcp",
      ],
      [homeContent.positioning.categories[1].title]: [
        "checkout-redesign",
        "jira-product-discovery",
      ],
      [homeContent.positioning.categories[2].title]: [
        "launchmuse",
        "immunology-scout",
        "oms-chatgpt-app",
      ],
    },
    featuredProjects: featuredSlugs
      .map((slug) => getPageContextBySlug(slug))
      .filter((pageContext): pageContext is PageContext => Boolean(pageContext))
      .map((pageContext) => ({
        slug: pageContext.slug,
        title: pageContext.title,
        href: pageContext.href,
        whyItMatters: pageContext.oneLiner,
      })),
    pageDirectory: getAllCanonicalPageContexts().map((pageContext) => ({
      slug: pageContext.slug,
      title: pageContext.title,
      href: pageContext.href,
      category: pageContext.category,
      oneLiner: pageContext.oneLiner,
      evidenceHighlights: pageContext.evidenceHighlights?.map(
        (highlight) => `${highlight.label}: ${highlight.detail}`,
      ),
      interestTags: pageContext.interestTags,
    })),
  };
}

function toRecommendationSummary(
  testimonial: (typeof testimonials)[number],
  evidenceLevel: RecommendationEvidenceLevel,
  options: { linkedProjectIds?: string[] } = {},
): RecommendationSummary {
  return {
    id: testimonial.id,
    name: testimonial.name,
    title: testimonial.title,
    relationshipCapacity: testimonial.relationshipCapacity,
    source: testimonial.source,
    short: testimonial.short,
    full: testimonial.full,
    narrativeTags: testimonial.narrativeTags,
    evidenceLevel,
    ...(testimonial.date ? { date: testimonial.date } : {}),
    ...(testimonial.profileUrl ? { profileUrl: testimonial.profileUrl } : {}),
    ...(options.linkedProjectIds && options.linkedProjectIds.length > 0
      ? { linkedProjectIds: options.linkedProjectIds }
      : {}),
    ...(testimonial.projectRelevance
      ? { projectRelevance: testimonial.projectRelevance }
      : {}),
  };
}

const RECOMMENDATION_BROADER_LIMIT = 4;
const RECOMMENDATION_PROJECT_LINKED_LIMIT = 4;

function getRenderedTestimonialIds(slug: string | undefined): string[] {
  if (!slug) {
    return [];
  }
  const workEntry = getWorkEntry(slug);
  return workEntry?.testimonialIds ?? [];
}

export function selectRecommendationsForPage(
  pageContext: PageContext | undefined,
): PageRecommendationContext {
  const slug = pageContext?.slug;
  const renderedIds = new Set(getRenderedTestimonialIds(slug));

  const currentPage = testimonials
    .filter((testimonial) => renderedIds.has(testimonial.id))
    .map((testimonial) => toRecommendationSummary(testimonial, "current_page"));

  const projectLinkedSeen = new Set(currentPage.map((rec) => rec.id));
  const projectLinked: RecommendationSummary[] = [];
  if (slug) {
    for (const testimonial of testimonials) {
      if (projectLinkedSeen.has(testimonial.id)) {
        continue;
      }
      const projectIds = testimonial.projectIds ?? [];
      if (!projectIds.includes(slug)) {
        continue;
      }
      projectLinked.push(
        toRecommendationSummary(testimonial, "project_linked", {
          linkedProjectIds: projectIds,
        }),
      );
      projectLinkedSeen.add(testimonial.id);
      if (projectLinked.length >= RECOMMENDATION_PROJECT_LINKED_LIMIT) {
        break;
      }
    }
  }

  const handled = new Set<string>([
    ...currentPage.map((rec) => rec.id),
    ...projectLinked.map((rec) => rec.id),
  ]);
  const targetTags = new Set<NarrativeId>(pageContext?.roleLens ?? []);

  let broaderCandidates: RecommendationSummary[];
  if (targetTags.size === 0) {
    broaderCandidates = testimonials
      .filter((testimonial) => !handled.has(testimonial.id))
      .filter((testimonial) => testimonial.featured)
      .slice(0, RECOMMENDATION_BROADER_LIMIT)
      .map((testimonial) => toRecommendationSummary(testimonial, "broader"));
  } else {
    broaderCandidates = testimonials
      .map((testimonial, index) => {
        const overlap = testimonial.narrativeTags.filter((tag) =>
          targetTags.has(tag),
        ).length;
        return { testimonial, index, overlap };
      })
      .filter(
        (entry) => entry.overlap > 0 && !handled.has(entry.testimonial.id),
      )
      .sort((a, b) => {
        if (b.overlap !== a.overlap) {
          return b.overlap - a.overlap;
        }
        const aFeatured = a.testimonial.featured ? 1 : 0;
        const bFeatured = b.testimonial.featured ? 1 : 0;
        if (bFeatured !== aFeatured) {
          return bFeatured - aFeatured;
        }
        return a.index - b.index;
      })
      .slice(0, RECOMMENDATION_BROADER_LIMIT)
      .map((entry) => toRecommendationSummary(entry.testimonial, "broader"));

    if (broaderCandidates.length === 0) {
      broaderCandidates = testimonials
        .filter((testimonial) => !handled.has(testimonial.id))
        .filter((testimonial) => testimonial.featured)
        .slice(0, RECOMMENDATION_BROADER_LIMIT)
        .map((testimonial) => toRecommendationSummary(testimonial, "broader"));
    }
  }

  return {
    currentPage,
    projectLinked,
    broader: broaderCandidates,
  };
}
