"use client";

import Link from "next/link";
import { FileText } from "lucide-react";
import PortfolioEvidenceVisuals from "./PortfolioEvidenceVisuals";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  MAX_ROLE_FIT_LENGTH,
  type RoleEvidence,
  type RoleFitReport,
} from "@/lib/portfolio-guide/role-fit-types";

function Evidence({ item }: { item: RoleEvidence }) {
  return (
    <li>
      <strong>{item.title}</strong>
      <p className="assistant-muted">
        {item.kind === "career"
          ? "Approved résumé evidence"
          : item.kind === "portfolio"
            ? "Portfolio evidence"
            : item.attribution}
      </p>
      {item.claims.map((claim, i) =>
        item.kind === "recommendation" ? (
          <blockquote key={i}>“{claim}”</blockquote>
        ) : (
          <p key={i}>{claim}</p>
        ),
      )}
      {item.boundaries.map((boundary, i) => (
        <p key={i}>Scope: {boundary}</p>
      ))}
      {item.href && (
        <Link href={item.href}>
          {item.kind === "career"
            ? "Related portfolio context"
            : item.kind === "recommendation"
              ? "Read their recommendation"
              : item.href.startsWith("https://")
                ? "View the public project"
                : "Read the case study"}
        </Link>
      )}
    </li>
  );
}
const statusText = {
  direct: "Direct match",
  transferable: "Related experience",
  "not-established": "Not established by the approved evidence",
};
const priorityText = {
  required: "Required",
  preferred: "Preferred",
  responsibility: "Responsibility",
};

export default function PortfolioRoleAnalysis({
  compact = false,
}: {
  compact?: boolean;
}) {
  const id = useId();
  const field = useRef<HTMLTextAreaElement>(null);
  const pending = useRef<AbortController | null>(null);
  const learningConsent = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLElement>(null);
  const [report, setReport] = useState<RoleFitReport | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => () => pending.current?.abort(), []);
  useEffect(() => {
    if (report) results.current?.focus();
  }, [report]);

  function clear() {
    pending.current?.abort();
    pending.current = null;
    if (field.current) field.current.value = "";
    if (learningConsent.current) learningConsent.current.checked = false;
    setBusy(false);
    setError("");
    setReport(null);
  }

  async function analyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const jd = field.current?.value.trim();
    if (!jd || !field.current || pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    field.current.value = "";
    const sampleTopics = learningConsent.current?.checked === true;
    if (learningConsent.current) learningConsent.current.checked = false;
    setError("");
    setReport(null);
    setBusy(true);
    try {
      const response = await fetch("/api/portfolio-role-fit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "omit",
        cache: "no-store",
        signal: controller.signal,
        body: JSON.stringify({ jd, ...(sampleTopics ? { sampleTopics } : {}) }),
      });
      const payload = (await response.json()) as {
        report?: RoleFitReport;
        error?: string;
      };
      if (controller.signal.aborted) return;
      if (response.ok && payload.report) setReport(payload.report);
      else
        setError(
          payload.error ??
            "AI analysis is unavailable. Try the on-device brief.",
        );
    } catch {
      if (!controller.signal.aborted)
        setError("AI analysis is unavailable. Try the on-device brief.");
    } finally {
      if (pending.current === controller) {
        pending.current = null;
        setBusy(false);
      }
    }
  }

  return (
    <details
      className="assistant-role-brief"
      onToggle={(event) => {
        if (!event.currentTarget.open) clear();
      }}
    >
      <summary>
        {compact && <FileText size={16} aria-hidden="true" />}
        <span>
          <strong>
            {compact ? "Compare a job description" : "Analyze fit with AI"}
          </strong>
          {!compact && (
            <small>
              Compare the role with Daniel’s skills, work and recommendations
            </small>
          )}
        </span>
      </summary>
      <form
        className="assistant-lens-form"
        onSubmit={analyze}
        autoComplete="off"
      >
        <label htmlFor={`portfolio-role-fit-jd-${id}`}>
          Public job description or role requirements
        </label>
        <textarea
          ref={field}
          id={`portfolio-role-fit-jd-${id}`}
          rows={5}
          required
          maxLength={MAX_ROLE_FIT_LENGTH}
          aria-describedby={`portfolio-role-fit-disclosure-${id}`}
          autoComplete="off"
          spellCheck={false}
          data-private=""
        />
        <p
          id={`portfolio-role-fit-disclosure-${id}`}
          className="assistant-muted"
        >
          Analyze sends the job text to OpenAI. This site doesn’t save the
          job text or add it to chat. Don’t paste confidential or personal
          details.
        </p>
        {process.env.NEXT_PUBLIC_PORTFOLIO_GUIDE_LEARNING_ENABLED === "true" && (
          <label className="assistant-muted">
            <input type="checkbox" ref={learningConsent} />{" "}
            Help improve the Guide by counting broad skill topics, not job text.
          </label>
        )}
        <div className="assistant-role-actions">
          <button className="assistant-primary" type="submit" disabled={busy}>
            {busy ? "Analyzing…" : "Analyze with AI"}
          </button>
          <button
            className="assistant-text-button"
            type="button"
            onClick={clear}
          >
            {busy ? "Cancel" : "Clear"}
          </button>
        </div>
      </form>
      {busy && (
        <p role="status" className="assistant-role-result">
          Checking role requirements against approved evidence…
        </p>
      )}
      {error && (
        <p role="alert" className="assistant-role-result">
          {error}
        </p>
      )}
      {report && (
        <section
          className="assistant-role-result"
          ref={results}
          tabIndex={-1}
          aria-label="AI role-fit brief"
        >
          <h3>Role-fit brief</h3>
          {!report.requirements.length && (
            <p>
              No clear role requirements found. Try the responsibilities or
              qualifications section of a posting.
            </p>
          )}
          {report.requirements.map((row) => (
            <div key={row.quote}>
              <h4>{statusText[row.status]}</h4>
              {row.assessment && (
                <p className="assistant-fit-note">{row.assessment}</p>
              )}
              <p className="assistant-muted">
                {priorityText[row.priority]}: “{row.quote}”
              </p>
              <PortfolioEvidenceVisuals
                links={row.evidence.map((item) => item.href)}
              />
              {!!row.evidence.length && (
                <ul>
                  {row.evidence.map((item) => (
                    <Evidence key={item.id} item={item} />
                  ))}
                </ul>
              )}
            </div>
          ))}
          {!!report.recommendations.length && (
            <>
              <h4>What colleagues say</h4>
              <p className="assistant-muted">
                Endorsements are a separate perspective, not proof of job
                requirements.
              </p>
              <ul>
                {report.recommendations.map((item) => (
                  <Evidence key={item.id} item={item} />
                ))}
              </ul>
            </>
          )}
        </section>
      )}
    </details>
  );
}
