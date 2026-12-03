"use client";

import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { useState, type FormEvent } from "react";
import { usePortfolioAssistant } from "@/components/portfolio/PortfolioAssistantProvider";
import PortfolioRoleAnalysis from "@/components/portfolio/PortfolioRoleAnalysis";
import PortfolioRoleBrief from "@/components/portfolio/PortfolioRoleBrief";
import { findRelevantWork } from "@/lib/portfolio-agent/capabilities";
import type { PageGuideQuestion } from "@/lib/portfolio-agent/page-guide-questions";
import type { PublicSurface } from "@/lib/portfolio-agent/types";
import styles from "./leadership-home.module.css";

const homeQuestions = [
  {
    text: "How did Daniel scale AI?",
    title: "ChatGPT Enterprise",
    href: "/work/chatgpt-enterprise",
    answer:
      "Daniel led a controlled pilot with frontline agents and helped expand ChatGPT Enterprise to more than 1,000 licensed employees.",
  },
  {
    text: "How does Daniel lead teams?",
    title: "Contact center roadmap",
    href: "/work/contact-center-roadmap",
    answer:
      "Daniel turned contact-center discovery into a three-year roadmap and aligned business and technology leaders on what to tackle first.",
  },
  {
    text: "What has Daniel built on his own?",
    title: "Explore independent products",
    href: "/products",
    answer:
      "His independent projects include Tabletop Symphony, which brings responsive music to game night, and ScoreThread, which he used to finish a real transcription.",
  },
] as const;

type PreviewResult = {
  answer: string;
  links: { title: string; href: string }[];
};

export default function HomePortfolioGuide({
  page,
  questions = homeQuestions,
}: {
  page?: PublicSurface;
  questions?: readonly PageGuideQuestion[];
} = {}) {
  const scope = page ? "page" : "portfolio";
  const assistant = usePortfolioAssistant();
  const enabled = assistant?.enabled ?? false;
  const preview = !enabled && Boolean(assistant);
  const ready = enabled ? !assistant?.busy && !assistant?.hydrating : preview;
  const [question, setQuestion] = useState("");
  const [sample, setSample] = useState<PreviewResult | null>(null);

  function ask(input: string, source: "input" | "chip") {
    const text = input.trim();
    if (!text || !ready || !assistant) return;
    if (enabled) {
      assistant.setScope(scope);
      assistant.setLensOpen(false);
      assistant.setDraft(text);
      void assistant.submit(text, source, "ui", scope);
    } else {
      const example = questions.find(
        ({ text: q }) => q.toLowerCase() === text.toLowerCase(),
      );
      if (example) {
        setSample({ answer: example.answer, links: [example] });
      } else {
        const results = findRelevantWork(
          assistant.catalog,
          text.slice(0, 1000),
        );
        const links = (
          page ? results.filter(({ slug }) => slug === page.slug) : results
        ).slice(0, 2);
        setSample({
          answer: links.length
            ? "Explore the related published work:"
            : "No sample answer for that question. Try one of the examples.",
          links,
        });
      }
    }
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
      {enabled || preview ? (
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
            <>
              <p className={styles.guideNotice}>
                Examples and local suggestions only.{" "}
                <Link href="https://www.danielnash.co/work">
                  Try the live Portfolio Guide
                </Link>
              </p>
              {sample && (
                <div className={styles.guideSample} role="status">
                  <p>{sample.answer}</p>
                  {sample.links.map(({ title, href }) => {
                    const destination =
                      page && href.startsWith(`${page.href}#`)
                        ? href.slice(page.href.length)
                        : href;
                    const SampleLink = destination.startsWith("#") ? "a" : Link;
                    return (
                      <SampleLink key={href} href={destination}>
                        {title} <ArrowRight aria-hidden="true" size={14} />
                      </SampleLink>
                    );
                  })}
                </div>
              )}
            </>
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
