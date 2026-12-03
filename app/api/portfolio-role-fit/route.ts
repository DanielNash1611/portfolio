import { guideLearningEnabled, recordGuideLearning } from "@/lib/portfolio-guide/learning-store";
import { roleFitLearningTopics } from "@/lib/portfolio-guide/learning-topics";
import { after, NextRequest, NextResponse } from "next/server";
import { getAppEnv } from "@/lib/db";
import { getClientIp, isAllowedOrigin } from "@/lib/contact";
import {
  matchesRequestHost,
  readBoundedJson,
} from "@/lib/product-workspace/suggestion-limits";
import {
  buildRoleFit,
  roleFitModel,
} from "@/lib/portfolio-guide/role-fit-service";
import { MAX_ROLE_FIT_LENGTH } from "@/lib/portfolio-guide/role-fit-types";
import { checkRoleFitBudget } from "@/lib/portfolio-guide/role-fit-budget";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 55;

const json = (body: unknown, status = 200, retryAfter = 0) =>
  NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...(retryAfter ? { "Retry-After": String(retryAfter) } : {}),
    },
  });

const unavailable = () =>
  json(
    {
      error:
        "AI role analysis is not enabled. The on-device brief is still available.",
    },
    503,
  );

export async function POST(request: NextRequest) {
  const enabled = process.env.PORTFOLIO_ROLE_FIT_AI_ENABLED;
  if (
    enabled === "false" ||
    (enabled !== "true" && getAppEnv() !== "production")
  )
    return unavailable();
  if (
    !request.headers.get("origin") ||
    (!isAllowedOrigin(request) && !matchesRequestHost(request))
  )
    return json(
      { error: "This request must come from the Portfolio Guide." },
      403,
    );
  if (!request.headers.get("content-type")?.includes("application/json"))
    return json({ error: "Expected a job description." }, 415);

  let jd: unknown;
  let sampleTopics = false;
  try {
    const payload = (await readBoundedJson(request, 50_000)) as {
      jd?: unknown;
      sampleTopics?: unknown;
    } | null;
    jd = payload?.jd;
    sampleTopics = payload?.sampleTopics === true;
  } catch {
    return json({ error: "Couldn't read the job description." }, 400);
  }
  if (typeof jd !== "string" || !jd.trim() || jd.length > MAX_ROLE_FIT_LENGTH)
    return json(
      {
        error:
          "Enter a job description or key requirements up to 12,000 characters.",
      },
      400,
    );
  const apiKey =
    process.env.PORTFOLIO_ROLE_FIT_OPENAI_API_KEY?.trim() ||
    process.env.OPENAI_API_KEY?.trim();
  if (!apiKey)
    return json(
      { error: "AI analysis is unavailable. Try the on-device brief instead." },
      503,
    );
  try {
    // Reserve before any provider request. Failed and cancelled reports
    // still count because a provider request may already have been billed.
    const retryAfter = await checkRoleFitBudget(
      request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
        getClientIp(request),
    );
    if (retryAfter === null) return unavailable();
    if (retryAfter)
      return json(
        {
          error:
            "AI analysis has reached its usage limit. The on-device brief is still available.",
        },
        429,
        retryAfter,
      );
    const signal = AbortSignal.any([
      request.signal,
      AbortSignal.timeout(48_000),
    ]);
    const report = await buildRoleFit(jd, roleFitModel(apiKey, signal));
    if (sampleTopics && guideLearningEnabled(request.headers)) {
      const { observed, gaps } = roleFitLearningTopics(report.requirements);
      if (observed.length) after(() => recordGuideLearning([
        { source: "role-fit", topics: observed },
        { source: "role-fit-gap", topics: gaps },
      ]));
    }
    return json({ report });
  } catch {
    // No request text, model prompts, outputs, traces or provider error payloads.
    return json(
      {
        error:
          "AI analysis couldn't finish. The on-device brief is still available.",
      },
      503,
    );
  }
}
