import { NextRequest, NextResponse } from "next/server";
import { getClientIp, isAllowedOrigin } from "@/lib/contact";
import {
  checkSuggestionLimit,
  matchesRequestHost,
  readBoundedJson,
} from "@/lib/product-workspace/suggestion-limits";
import {
  buildRoleFit,
  roleFitModel,
} from "@/lib/portfolio-guide/role-fit-service";
import { MAX_ROLE_FIT_LENGTH } from "@/lib/portfolio-guide/role-fit-types";
import { getPortfolioGuideModel } from "@/lib/portfolio-guide/model";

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

export async function POST(request: NextRequest) {
  if (process.env.PORTFOLIO_ROLE_FIT_AI_ENABLED !== "true")
    return json(
      {
        error:
          "AI role analysis is not enabled. The on-device brief is still available.",
      },
      503,
    );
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
  try {
    jd = ((await readBoundedJson(request, 50_000)) as { jd?: unknown })?.jd;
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
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey)
    return json(
      { error: "AI analysis is unavailable. Try the on-device brief instead." },
      503,
    );
  try {
    // Shares the existing durable paid-request quota with the playbook.
    // Production fails closed if that limiter or its configured salt is missing.
    const retryAfter = await checkSuggestionLimit(getClientIp(request));
    if (retryAfter)
      return json(
        {
          error:
            "AI analysis is busy. Try the on-device brief or check back shortly.",
        },
        429,
        retryAfter,
      );
    const signal = AbortSignal.any([
      request.signal,
      AbortSignal.timeout(48_000),
    ]);
    const report = await buildRoleFit(
      jd,
      roleFitModel(
        apiKey,
        process.env.PORTFOLIO_ROLE_FIT_MODEL?.trim() ||
          getPortfolioGuideModel(),
        signal,
      ),
    );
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
