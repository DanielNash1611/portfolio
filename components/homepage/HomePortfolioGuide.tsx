"use client";

import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { useState, type FormEvent } from "react";
import { usePortfolioAssistant } from "@/components/portfolio/PortfolioAssistantProvider";
import PortfolioRoleAnalysis from "@/components/portfolio/PortfolioRoleAnalysis";
import PortfolioRoleBrief from "@/components/portfolio/PortfolioRoleBrief";
import {
  homeGuideQuestions,
  type PageGuideQuestion,
} from "@/lib/portfolio-agent/page-guide-questions";
import type { PublicSurface } from "@/lib/portfolio-agent/types";
import styles from "./leadership-home.module.css";

export default function HomePortfolioGuide({
  page,
  questions = homeGuideQuestions,
}: {
  page?: PublicSurface;
  questions?: readonly PageGuideQuestion[];
} = {}) {
  const scope = page ? "page" : "portfolio";
  const assistant = usePortfolioAssistant();
  const enabled = assistant?.enabled ?? false;
  const preview = assistant?.preview ?? false;
  const available = enabled || preview;
  const ready = available && !assistant?.busy && !assistant?.hydrating;
  const [question, setQuestion] = useState("");

  function ask(input: string, source: "input" | "chip") {
    const text = input.trim();
    if (!text || !ready || !assistant) return;
    assistant.setScope(scope);
    assistant.setLensOpen(false);
    assistant.setDraft(text);
    void assistant.submit(text, source, "ui", scope);
    setQuestion("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(question, "input");
  }

  return (
    <section
      id="portfolio-guide"
      data-home-guide
      data-guide-page={page?.slug ?? "site-home"}
      aria-labelledby="home-guide-title"
      className={page ? `${styles.guide} ${styles.articleGuide}` : styles.guide}
    >
      <p className={styles.guideKicker}>
        <Compass size={16} aria-hidden="true" /> Portfolio Guide · AI
      </p>
      <h2 id="home-guide-title">
        {page ? "Ask about this page." : "Ask about my work."}
      </h2>
      {available ? (
        <>
          <form className={styles.guideForm} onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="home-guide-question">
              {page
                ? `Ask about ${page.title}`
                : "Ask a question about Daniel’s work"}
            </label>
            <input
              id="home-guide-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              autoComplete="off"
              data-private=""
              maxLength={4000}
              placeholder="Ask a question…"
              required
            />
            <button type="submit" aria-disabled={!ready || !question.trim()}>
              Ask <ArrowRight aria-hidden="true" size={17} />
            </button>
          </form>
          <ul className={styles.guideChips} aria-label="Example questions">
            {questions.map(({ text }) => (
              <li key={text}>
                <button
                  type="button"
                  aria-disabled={!ready}
                  onClick={(event) => {
                    event.currentTarget.focus({ preventScroll: true });
                    ask(text, "chip");
                  }}
                >
                  {text}
                </button>
              </li>
            ))}
          </ul>
          {preview && (
            <p className={styles.guideNotice}>
              Preview uses sample answers, without sending questions to AI.
            </p>
          )}
          <div className={styles.guideRole}>
            {enabled &&
            process.env.NEXT_PUBLIC_PORTFOLIO_ROLE_FIT_AI_ENABLED !==
              "false" ? (
              <PortfolioRoleAnalysis compact />
            ) : (
              <PortfolioRoleBrief compact />
            )}
          </div>
        </>
      ) : (
        <Link href="/work">
          Browse case studies <ArrowRight aria-hidden="true" size={16} />
        </Link>
      )}
    </section>
  );
}
