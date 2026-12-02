import { createHmac } from "node:crypto";
import { getDatabaseClient, type DatabaseClient } from "@/lib/db";

export const ROLE_FIT_MAX_REPORTS = 8;
export const ROLE_FIT_WINDOW_SECONDS = 86_400;
export const ROLE_FIT_CLIENT_REPORTS = 3;
export const ROLE_FIT_CLIENT_WINDOW_SECONDS = 3_600;
// Pin model and bounds so a configuration change can't silently raise the cost.
export const ROLE_FIT_MODEL = "gpt-5.6-terra";
export const ROLE_FIT_MAX_MODEL_CALLS = 3;
export const ROLE_FIT_MAX_MODEL_REQUEST_BYTES = 32_768;
export const ROLE_FIT_MAX_OUTPUT_TOKENS = 1_600;

export function createRoleFitAdmission(sql: DatabaseClient, salt: string) {
  if (!salt.trim()) throw new Error("Role fit rate-limit secret is missing");
  return async (client: string): Promise<number | null> => {
    const hash = createHmac("sha256", salt)
      .update(`portfolio-guide:role-fit:v1:${client}`)
      .digest("hex");
    const results = await sql.transaction<false, false>(
      (txn) => [
        // Separate statement: a fresh snapshot after obtaining the lock sees
        // admissions committed by other instances, including across regions.
        txn.query("SELECT pg_advisory_xact_lock(hashtextextended($1, 0))", [
          "portfolio-guide:role-fit:admissions:v1",
        ]),
        txn.query(
          `DELETE FROM portfolio_role_fit_admissions
           WHERE created_at <= clock_timestamp() - make_interval(secs => $1)`,
          [ROLE_FIT_WINDOW_SECONDS],
        ),
        txn.query(
          `WITH request_clock AS (SELECT clock_timestamp() AS at),
           gate AS (
             SELECT COALESCE((SELECT enabled FROM portfolio_role_fit_control WHERE singleton), FALSE) AS enabled
           ),
           quota AS (
             SELECT COUNT(*)::int AS total,
               MIN(created_at) AS first_global,
               COUNT(*) FILTER (WHERE client_hash = $1 AND created_at > at - make_interval(secs => $3))::int AS own,
               MIN(created_at) FILTER (WHERE client_hash = $1 AND created_at > at - make_interval(secs => $3)) AS first_own
             FROM portfolio_role_fit_admissions, request_clock
             WHERE created_at > at - make_interval(secs => $2)
           ), admitted AS (
             INSERT INTO portfolio_role_fit_admissions (client_hash, created_at)
             SELECT $1, at FROM quota, request_clock, gate
             WHERE enabled AND total < $4 AND own < $5
             RETURNING id
           )
           SELECT CASE WHEN NOT enabled THEN -1
           WHEN EXISTS (SELECT 1 FROM admitted) THEN 0
           ELSE GREATEST(1, CEIL(EXTRACT(EPOCH FROM (
             GREATEST(
               CASE WHEN total >= $4 THEN first_global + make_interval(secs => $2) END,
               CASE WHEN own >= $5 THEN first_own + make_interval(secs => $3) END
             ) - at
           )))::int) END AS retry_after
           FROM quota, request_clock, gate`,
          [
            hash,
            ROLE_FIT_WINDOW_SECONDS,
            ROLE_FIT_CLIENT_WINDOW_SECONDS,
            ROLE_FIT_MAX_REPORTS,
            ROLE_FIT_CLIENT_REPORTS,
          ],
        ),
      ],
      {
        arrayMode: false,
        fullResults: false,
        isolationLevel: "ReadCommitted",
        fetchOptions: { signal: AbortSignal.timeout(5_000) },
      },
    );
    const retryAfter = (
      results[2]?.[0] as { retry_after?: unknown } | undefined
    )?.retry_after;
    if (retryAfter === -1) return null;
    if (
      typeof retryAfter !== "number" ||
      !Number.isInteger(retryAfter) ||
      retryAfter < 0 ||
      retryAfter > ROLE_FIT_WINDOW_SECONDS
    ) {
      throw new Error("Could not verify role fit budget admission");
    }
    return retryAfter;
  };
}

export async function checkRoleFitBudget(
  client: string,
): Promise<number | null> {
  const salt =
    process.env.PORTFOLIO_GUIDE_PRIVACY_SALT?.trim() ||
    process.env.PRODUCT_WORKSPACE_PRIVACY_SALT?.trim() ||
    process.env.FEEDBACK_RATE_LIMIT_SECRET?.trim();
  // There is deliberately no per-process fallback for a paid model call.
  if (!salt) throw new Error("Role fit rate-limit secret is missing");
  return createRoleFitAdmission(getDatabaseClient(), salt)(client);
}
