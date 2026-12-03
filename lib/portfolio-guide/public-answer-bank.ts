import { createHash } from "node:crypto";
import entries from "@/content/projects/public-guide-answers.json";
import { getGuideSurfaceContext } from "@/lib/portfolio-agent/catalog";
import { resolveQuestionScope } from "./search";
import type { CopilotRequest, CopilotResponse, PageContext } from "./types";

export type PublicQuickAnswer = {
  id: string;
  searchDeeper: boolean;
  response: CopilotResponse;
};

export const normalizePublicQuestion = (input: string) =>
  input.normalize("NFC").toLowerCase().replace(/[’‘]/g, "'")
    .replace(/[é]/g, "e").replace(/\s+/g, " ").trim()
    .replace(/[.?!]+$/, "").trim();

type BankEntry = {
  id: string;
  page: string;
  scope: "page" | "broad";
  entrySlugs: string[];
  questions: string[];
  answer: string;
  proof: string[];
  reviewedProof?: string;
  searchDeeper?: boolean;
};

function proofStrings(page: PageContext, references: string[]) {
  const values = references.map((reference): unknown =>
    reference.split(".").reduce<unknown>((target, key) =>
      target && typeof target === "object" && Object.hasOwn(target, key)
        ? (target as Record<string, unknown>)[key]
        : undefined, page));
  return values.every((item): item is string => typeof item === "string" && item.trim().length > 0)
    ? values
    : undefined;
}

export function publicAnswerProofRevision(page: PageContext, sources: string[]) {
  const excerpts = proofStrings(page, sources);
  // Bind public path, source locations and wording so a removed or revised claim
  // cannot leave an old answer in circulation. New deployments reload the source.
  return excerpts && createHash("sha256").update(JSON.stringify([
    page.slug, page.href, page.claimBoundaries ?? null, sources, excerpts,
  ])).digest("hex");
}

const byQuestion = new Map<string, BankEntry[]>();
for (const rawEntry of entries) {
  const entry = rawEntry as BankEntry;
  for (const question of new Set(entry.questions.map(normalizePublicQuestion))) {
    const matches = byQuestion.get(question) ?? [];
    matches.push(entry);
    byQuestion.set(question, matches);
  }
}

/** Read-only: no visitor content, roles, job descriptions or model answers populate this bank. */
export function findPublicQuickAnswer(
  request: CopilotRequest,
  getPublicPage: (slug: string) => PageContext | null = getGuideSurfaceContext,
): PublicQuickAnswer | undefined {
  if (!request.scope || request.debug || request.entryPoint === "webmcp" ||
    request.sessionContext.visitorIntent || request.message.length > 160) return;
  const candidates = byQuestion.get(normalizePublicQuestion(request.message));
  if (!candidates) return;
  const scope = request.scope === "page"
    ? { kind: "page", projectId: request.pageContext.slug }
    : resolveQuestionScope({ ...request, conversation: [] });
  const matching = candidates.filter((entry) =>
    entry.entrySlugs.includes(request.pageContext.slug) &&
    (entry.scope === "broad"
      ? scope.kind === "broad" || (scope.kind === "project" && scope.projectId === entry.page)
      : scope.kind === "page" && scope.projectId === entry.page));
  if (matching.length !== 1) return;
  const entry = matching[0];
  const page = getPublicPage(entry.page);
  if (!page || !entry.reviewedProof || publicAnswerProofRevision(page, entry.proof) !== entry.reviewedProof) return;
  const excerpts = proofStrings(page, entry.proof)!;
  return {
    id: entry.id,
    searchDeeper: !!entry.searchDeeper,
    response: {
      answer: entry.answer,
      citations: [{
        sourceId: `public-answer:${entry.id}`,
        title: page.title,
        url: page.href,
        kind: "portfolio",
        excerpt: excerpts.join(" "),
      }],
      usedEvidenceIds: [`public-answer:${entry.id}`],
      evidenceMeta: {
        pageContextUsed: true,
        resumeCustomizerEvidenceUsed: false,
        publicAnswerId: entry.id,
      },
    },
  };
}
