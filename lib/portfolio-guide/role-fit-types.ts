export const MAX_ROLE_FIT_LENGTH = 12_000;
export type ExperienceWindow = {
  startMonth: string;
  endMonthExclusive: string;
};
export type RoleEvidence = {
  id: string;
  title: string;
  kind: "career" | "portfolio" | "recommendation";
  claims: string[];
  boundaries: string[];
  href: string | null;
  attribution?: string;
  skillDepth?: {
    skill: string;
    level:
      | "used"
      | "configured"
      | "led-rollout-and-taught"
      | "administered"
      | "advised-on-licensing"
      | "coached";
  };
  experienceWindow?: ExperienceWindow;
};

export type RoleFitReport = {
  requirements: Array<{
    quote: string;
    priority: "required" | "preferred" | "responsibility";
    status: "direct" | "transferable" | "not-established";
    evidence: RoleEvidence[];
    assessment?: string;
    tenure?: {
      requiredMonths: number;
      verifiedMonths: number;
      evidenceIds: string[];
    };
  }>;
  recommendations: RoleEvidence[];
};
