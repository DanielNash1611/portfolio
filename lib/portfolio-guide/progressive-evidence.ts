import type { CopilotRequest, GuideEvidenceFollowUp } from "./types";
import type { QuestionScope } from "./search";
import { runMockEvidence } from "./tools/mockEvidence";
import {
  callEvidenceTool,
  type EvidenceConfig,
  type EvidenceFetchResult,
  type EvidenceItem,
  type EvidenceSearchResponse,
} from "./tools/evidence";

export const PROGRESSIVE_EVIDENCE_BUDGET_MS = 30_000;

export async function startProgressiveCareerLookup(
  request: CopilotRequest,
  scope: QuestionScope,
  evidenceConfig?: EvidenceConfig,
  mock = false,
  signal?: AbortSignal,
): Promise<EvidenceFetchResult> {
  const payload = {
    query: scope.query.slice(0, 1000),
    currentPortfolioPage: request.pageContext.slug,
    questionScope: scope.kind === "broad" ? "broad" as const : "project" as const,
    targetProjectId: scope.projectId,
    maxResults: 4,
  };
  try {
    if (mock) return await runMockEvidence(payload);
    return evidenceConfig
      ? await callEvidenceTool(payload, { ...evidenceConfig, timeoutMs: PROGRESSIVE_EVIDENCE_BUDGET_MS }, signal)
      : { ok: false, reason: "not_configured" };
  } catch {
    return { ok: false, reason: "evidence_layer_error" };
  }
}

const normalize = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const end = (text: string) => /[.!?]$/.test(text.trim()) ? text.trim() : `${text.trim()}.`;
const contextLink = (item: EvidenceItem) => item.sources?.find(
  (source) => source.url?.startsWith("https://www.danielnash.co/"),
)?.url;

export function progressiveCareerCandidates(
  evidence: EvidenceSearchResponse,
  scope: QuestionScope,
  request: CopilotRequest,
  firstAnswer: string,
) {
  if (evidence.answerability === "none" || evidence.confidence === "low") return [];
  const primary = normalize(firstAnswer);
  const ids = new Set<string>();
  const claims = new Set<string>();
  return evidence.evidence.filter((item) => {
    const claim = normalize(item.claim);
    if (item.visibility !== "public_safe" || item.sourceAudit.status !== "verified" ||
      !claim || ids.has(item.id) || claims.has(claim) || primary.includes(claim)) return false;
    if (scope.kind !== "broad") {
      const exactPage = contextLink(item)?.split(/[?#]/)[0] === `https://www.danielnash.co${request.pageContext.href}`;
      if (item.projectId !== scope.projectId && !exactPage) return false;
    }
    ids.add(item.id);
    claims.add(claim);
    return true;
  }).slice(0, 4);
}

/** Render audited wording and all of its boundaries, never arbitrary model prose. */
export function createCareerFollowUp(
  output: string,
  candidates: EvidenceItem[],
): GuideEvidenceFollowUp | undefined {
  try {
    const data = JSON.parse(output);
    if (!data || Object.keys(data).length !== 1 || !Array.isArray(data.ids) ||
      !data.ids.length || data.ids.length > 2 || new Set(data.ids).size !== data.ids.length) return;
    const selected = data.ids.map((id: unknown) => candidates.find((item) => item.id === id));
    if (selected.some((item: EvidenceItem | undefined) => !item)) return;
    const citations = (selected as EvidenceItem[]).map((item) => ({
      sourceId: `career:${item.id}`,
      title: item.project,
      kind: "approved_career" as const,
      excerpt: [item.claim, ...(item.claimBoundaries ?? [])].map(end).join(" "),
      url: contextLink(item),
    }));
    return { answer: citations.map(({ excerpt }) => excerpt).join("\n\n"), citations };
  } catch {
    return undefined;
  }
}
