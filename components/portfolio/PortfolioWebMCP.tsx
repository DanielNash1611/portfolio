"use client";
import { useEffect, useRef } from "react";
import type { RoleFitReport } from "@/lib/portfolio-guide/role-fit-types";
import { findEvidenceVisuals } from "@/lib/portfolio-agent/evidence-visuals";
import { usePortfolioAssistant } from "./PortfolioAssistantProvider";
import {
  registerPortfolioTools,
  subscribePortfolioToolCancellation,
  type ModelContext,
} from "@/lib/portfolio-agent/webmcp";

export default function PortfolioWebMCP() {
  const assistant = usePortfolioAssistant();
  const latest = useRef(assistant);
  latest.current = assistant;
  const enabled = assistant?.enabled && assistant.webmcpEnabled;
  const catalog = assistant?.catalog;
  useEffect(() => {
    const context = (document as Document & { modelContext?: ModelContext })
      .modelContext;
    if (!enabled || !catalog || typeof context?.registerTool !== "function")
      return;
    const controller = new AbortController();
    void registerPortfolioTools(
      context,
      catalog,
      {
        open: () => latest.current?.open(true),
        currentSurface: () => latest.current!.surface,
        navigate: (slug, signal) => latest.current!.navigate(slug, signal),
        evidence: async (slug, signal) => {
          const response = await fetch(
            `/api/portfolio-agent/evidence?slug=${encodeURIComponent(slug)}`,
            { signal },
          );
          if (!response.ok)
            throw new Error("Public evidence is temporarily unavailable.");
          return response.json();
        },
        ...(process.env.NEXT_PUBLIC_PORTFOLIO_ROLE_FIT_AI_ENABLED !== "false"
          ? {
              analyzeRole: async (jd, signal) => {
                if (signal.aborted) return { status: "cancelled" };
                if (!window.confirm(
                  "Send this public job description to OpenAI for portfolio role analysis? Do not continue if it contains private or personal information.",
                )) return { status: "cancelled" };
                if (signal.aborted) return { status: "cancelled" };
                try {
                  const response = await fetch("/api/portfolio-role-fit", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "omit",
                    cache: "no-store",
                    body: JSON.stringify({ jd }),
                    signal,
                  });
                  const result = (await response.json()) as { report?: RoleFitReport; error?: string };
                  if (!response.ok || !result.report)
                    return { error: result.error ?? "Portfolio role analysis is temporarily unavailable." };
                  return {
                    report: result.report,
                    visuals: findEvidenceVisuals(
                      result.report.requirements.flatMap((row) => row.evidence.map((item) => item.href)),
                    ),
                  };
                } catch {
                  return signal.aborted
                    ? { status: "cancelled" }
                    : { error: "Portfolio role analysis is temporarily unavailable." };
                }
              },
            }
          : {}),
      },
      controller.signal,
    ).catch((error) => {
      controller.abort();
      if (error?.name !== "AbortError")
        console.warn("Portfolio WebMCP registration unavailable.");
    });
    const unsubscribeCancellation = subscribePortfolioToolCancellation(
      context,
      window,
      () => latest.current?.cancel(),
    );
    return () => {
      controller.abort();
      unsubscribeCancellation();
    };
  }, [enabled, catalog]);
  return null;
}
