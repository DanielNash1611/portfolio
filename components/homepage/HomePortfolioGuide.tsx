"use client";

import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { useState, type FormEvent } from "react";
import { usePortfolioAssistant } from "@/components/portfolio/PortfolioAssistantProvider";
import PortfolioRoleAnalysis from "@/components/portfolio/PortfolioRoleAnalysis";
import PortfolioRoleBrief from "@/components/portfolio/PortfolioRoleBrief";
import { findRelevantWork } from "@/lib/portfolio-agent/capabilities";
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

const philosophyQuestions = [
  {
    text: "How did Daniel standardize prioritization?",
    title: "See the RICE worksheet",
    href: "#prioritization",
    answer:
      "Daniel helped teams compare very different proposals using one lightweight RICE scoring model and quick estimates grounded in available data.",
  },
  {
    text: "How did he make roadmaps clearer?",
    title: "See the roadmap framework",
    href: "#roadmap-horizons",
    answer:
      "The Now / Next / Later framework separated delivery commitments from ideas still being explored and made uncertainty explicit.",
  },
  {
    text: "Where did AI help the process?",
    title: "Read the AI workflow section",
    href: "#ai-workflows",
    answer:
      "Custom GPTs helped teams frame opportunities, estimate ROI, and draft requirements, so they could spend less time formatting and more time evaluating the work.",
  },
] as const;

type PreviewResult = {
  answer: string;
  links: { title: string; href: string }[];
};

export default function HomePortfolioGuide({
  isPreview,
  variant = "home",
}: {
  isPreview: boolean;
  variant?: "home" | "product-philosophy";
}) {
  const article = variant === "product-philosophy";
  const questions = article ? philosophyQuestions : homeQuestions;
  const scope = article ? "page" : "portfolio";
  const assistant = usePortfolioAssistant();
  const enabled = assistant?.enabled ?? false;
  const preview = isPreview && !enabled;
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
        const links = findRelevantWork(
          assistant.catalog,
          text.slice(0, 1000),
        ).slice(0, 2);
        setSample({
          answer: links.length
            ? "Related work from the portfolio:"
            : "No close match in this preview.",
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
      aria-labelledby="home-guide-title"
      className={article ? `${styles.guide} ${styles.articleGuide}` : styles.guide}
    >
      <p className={styles.guideKicker}>
        <Compass size={16} aria-hidden="true" /> Portfolio Guide · AI
      </p>
      <h2 id="home-guide-title">{article ? "Ask about this essay." : "Ask about my work."}</h2>
      {enabled || preview ? (
        <>
          <form className={styles.guideForm} onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="home-guide-question">
              {article ? "Ask a question about this essay" : "Ask a question about Daniel’s work"}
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
                Preview: examples and local suggestions.{" "}
                <Link href="https://www.danielnash.co/work">Try live AI</Link>
              </p>
              {sample && (
                <div className={styles.guideSample} role="status">
                  <p>{sample.answer}</p>
                  {sample.links.map(({ title, href }) => {
                    const SampleLink = href.startsWith("#") ? "a" : Link;
                    return (
                      <SampleLink key={href} href={href}>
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
