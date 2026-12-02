"use client";

import Link from "next/link";
import PortfolioEvidenceVisuals from "./PortfolioEvidenceVisuals";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  MAX_ROLE_FIT_LENGTH,
  type RoleEvidence,
  type RoleFitReport,
} from "@/lib/portfolio-guide/role-fit-types";

import {
  matchLabels,
  summarizeRoleFit,
  unverifiedRequirementNote,
} from "@/lib/portfolio-guide/role-fit-summary";

import {
  experienceDuration,
  includedThrough,
} from "@/lib/portfolio-guide/role-fit-tenure";

const skillDepthLabels = {
  used: "Hands-on use",
  configured: "Configured workflows",
  "led-rollout-and-taught": "Led rollout and taught others",
  administered: "Administered",
  "advised-on-licensing": "Advised on licensing",
  coached: "Coached teammates",
} as const;

function Evidence({
  item,
  counted,
}: {
  item: RoleEvidence;
  counted?: boolean;
}) {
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
      {item.skillDepth && (
        <p>
          <strong>{item.skillDepth.skill}:</strong>{" "}
          {skillDepthLabels[item.skillDepth.level]}
        </p>
      )}
      {counted && item.experienceWindow && (
        <p>
          Counted period: {item.experienceWindow.startMonth} through{" "}
          {includedThrough(item.experienceWindow.endMonthExclusive)}
        </p>
      )}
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
const priorityText = {
  required: "Required",
  preferred: "Preferred",
  responsibility: "Responsibility",
};

function FitSummary({ requirements }: Pick<RoleFitReport, "requirements">) {
  const { counts, total, percent, required, requiredDirect } =
    summarizeRoleFit(requirements);
  if (percent === null) return null;

  return (
    <div className="assistant-fit-summary">
      <p className="assistant-fit-headline">
        <strong>{percent}%</strong> evidence match
      </p>
      <p>
        Based on {total} {total === 1 ? "item" : "items"} reviewed, not the
        entire job description.
      </p>
      <dl className="assistant-fit-breakdown">
        <div>
          <dt>Meets requirement</dt>
          <dd>{counts.direct}</dd>
        </div>
        <div>
          <dt>Partial match</dt>
          <dd>{counts.transferable}</dd>
        </div>
        <div>
          <dt>Not verified</dt>
          <dd>{counts["not-established"]}</dd>
        </div>
      </dl>
      {required > 0 && (
        <p
          className="assistant-fit-required"
          data-open={requiredDirect < required}
        >
          <strong>
            {requiredDirect} of {required} required{" "}
            {required === 1 ? "item" : "items"} verified.
          </strong>
          {requiredDirect < required &&
            " Review the remaining required items below."}
        </p>
      )}
      <details className="assistant-fit-method">
        <summary>How this is calculated</summary>
        <p>
          An item that meets the requirement counts as one point, a partial
          match counts as half, and an unverified item counts as zero. Points
          are divided by the number of items reviewed. This reflects what the
          public sources show, not an eligibility decision or a hiring
          prediction.
        </p>
      </details>
    </div>
  );
}

export default function PortfolioRoleAnalysis() {
  const field = useRef<HTMLTextAreaElement>(null);
  const pending = useRef<AbortController | null>(null);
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
        body: JSON.stringify({ jd }),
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
        <span>
          <strong>Analyze fit with AI</strong>
          <small>
            Compare the role with Daniel’s skills, work and recommendations
          </small>
        </span>
      </summary>
      <form
        className="assistant-lens-form"
        onSubmit={analyze}
        autoComplete="off"
      >
        <label htmlFor="portfolio-role-fit-jd">
          Public job description or role requirements
        </label>
        <textarea
          ref={field}
          id="portfolio-role-fit-jd"
          rows={5}
          required
          maxLength={MAX_ROLE_FIT_LENGTH}
          aria-describedby="portfolio-role-fit-disclosure"
          autoComplete="off"
          spellCheck={false}
          data-private=""
        />
        <p id="portfolio-role-fit-disclosure" className="assistant-muted">
          Analyze sends the job text to OpenAI. It isn’t added to portfolio
          chat, analytics or saved by this site. Don’t paste confidential or
          personal details.
        </p>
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
          <FitSummary requirements={report.requirements} />
          {!report.requirements.length && (
            <p>
              No clear role requirements found. Try the responsibilities or
              qualifications section of a posting.
            </p>
          )}
          {report.requirements.map((row) => {
            const tenure = row.tenure;
            const note = tenure
              ? null
              : unverifiedRequirementNote(row.quote, row.status);
            return (
              <div className="assistant-fit-row" key={row.quote}>
                <p className="assistant-muted">{priorityText[row.priority]}</p>
                <h4>{row.quote}</h4>
                <p className="assistant-fit-badge" data-status={row.status}>
                  {matchLabels[row.status]}
                </p>
                {row.assessment && (
                  <p className="assistant-fit-note">{row.assessment}</p>
                )}
                {tenure && (
                  <p className="assistant-fit-note">
                    {tenure.verifiedMonths > 0
                      ? `${experienceDuration(tenure.verifiedMonths)} verified in this scope, counting overlapping periods once. ${experienceDuration(tenure.requiredMonths)} requested.`
                      : `The Guide couldn't verify the requested ${experienceDuration(tenure.requiredMonths)} in this scope. That doesn’t mean Daniel lacks the experience.`}
                  </p>
                )}
                {note && <p className="assistant-fit-note">{note}</p>}
                <PortfolioEvidenceVisuals
                  links={row.evidence.map((item) => item.href)}
                />
                {!!row.evidence.length && (
                  <ul>
                    {row.evidence.map((item) => (
                      <Evidence
                        key={item.id}
                        item={item}
                        counted={tenure?.evidenceIds.includes(item.id)}
                      />
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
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
