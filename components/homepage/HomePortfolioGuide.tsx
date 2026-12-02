"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Compass } from "lucide-react";
import { usePortfolioAssistant } from "@/components/portfolio/PortfolioAssistantProvider";
import styles from "./leadership-home.module.css";

const questions = [
  {
    text: "How did Daniel get teams to adopt AI?",
    href: "/work/chatgpt-enterprise",
  },
  {
    text: "How does Daniel lead across teams?",
    href: "/work/contact-center-roadmap",
  },
  {
    text: "What has Daniel built on his own?",
    href: "/products",
  },
] as const;

export function HomeGuideLink() {
  return (
    <a className={styles.secondary} href="#portfolio-guide">
      Ask the AI guide <ArrowDown size={16} aria-hidden="true" />
    </a>
  );
}

export default function HomePortfolioGuide({
  isPreview,
}: {
  isPreview: boolean;
}) {
  const assistant = usePortfolioAssistant();
  const enabled = assistant?.enabled ?? false;

  function openQuestion(question?: string) {
    if (!assistant) return;
    assistant.setScope("portfolio");
    if (question) {
      assistant.setLensOpen(false);
      assistant.setDraft(question);
    }
    assistant.open();
  }

  return (
    <section
      id="portfolio-guide"
      data-home-guide
      aria-labelledby="home-guide-title"
      className={styles.guide}
    >
      <div className={styles.guideIntro}>
        <p className={styles.guideKicker}>
          <Compass size={16} aria-hidden="true" /> Portfolio Guide · AI
        </p>
        <h2 id="home-guide-title">Ask about the work.</h2>
        <p>
          Explore what I owned, how I led, or how my experience maps to a role.
          The guide points you to the published work behind its answers.
        </p>
        {enabled ? (
          <button
            type="button"
            className={styles.guideOpen}
            aria-controls="portfolio-assistant-panel"
            aria-expanded={assistant?.isOpen}
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              openQuestion();
            }}
          >
            Open the guide <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        ) : (
          <>
            <Link
              className={styles.guideOpen}
              href={isPreview ? "https://www.danielnash.co/work" : "/work"}
            >
              {isPreview ? "Try the live guide" : "Browse case studies"}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            {isPreview && (
              <p className={styles.guideNote}>
                Live chat is off in this preview. Find it under Explore with AI
                on the live site.
              </p>
            )}
          </>
        )}
      </div>
      <div className={styles.guidePrompts}>
        <p>{enabled ? "Start with a question" : "Read the related work"}</p>
        <ul>
          {questions.map(({ text, href }) => (
            <li key={text}>
              {enabled ? (
                <button
                  type="button"
                  aria-controls="portfolio-assistant-panel"
                  aria-expanded={assistant?.isOpen}
                  onClick={(event) => {
                    event.currentTarget.focus({ preventScroll: true });
                    openQuestion(text);
                  }}
                >
                  {text} <ArrowRight size={16} aria-hidden="true" />
                </button>
              ) : (
                <Link href={href}>
                  {text} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
