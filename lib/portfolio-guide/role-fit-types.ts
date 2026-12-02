export const MAX_ROLE_FIT_LENGTH = 12_000;
export type RoleEvidence = {
  id: string;
  title: string;
  kind: "career" | "portfolio" | "recommendation";
  claims: string[];
  boundaries: string[];
  href: string | null;
  attribution?: string;
};

export type RoleFitReport = {
  requirements: Array<{
    quote: string;
    priority: "required" | "preferred" | "responsibility";
    status: "direct" | "transferable" | "not-established";
    evidence: RoleEvidence[];
    assessment?: string;
  }>;
  recommendations: RoleEvidence[];
};
