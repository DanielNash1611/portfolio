"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Compass,
  Ellipsis,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { usePortfolioAssistant } from "./PortfolioAssistantProvider";
import PortfolioWebMCP from "./PortfolioWebMCP";
import PortfolioRoleBrief from "./PortfolioRoleBrief";
import PortfolioRoleAnalysis from "./PortfolioRoleAnalysis";
import PortfolioEvidenceVisuals from "./PortfolioEvidenceVisuals";
import FeedbackButton from "@/components/feedback/FeedbackButton";
import {
  findRelevantWork,
  getPortfolioHref,
  submitAnnotatedForm,
} from "@/lib/portfolio-agent/capabilities";
import { guideStarters } from "@/lib/portfolio-agent/preview-guide";
import { ROLE_INTENT_QUICK_SELECTS } from "@/lib/portfolio-guide/intent";
import { formatGuideAnswer } from "@/lib/portfolio-guide/answer-format";
import type { GuideConversationMessage } from "@/lib/portfolio-guide/types";
import "./portfolio-assistant.css";

function followUpHref(label: string) {
  if (
    /^(?:generate a resume for my role|compare daniel to this job description)$/i.test(
      label.trim(),
    )
  )
    return "/resume/generate";
  return /^contact daniel$/i.test(label.trim()) ? "/contact" : null;
}

function ResponseTimer({ startedAt }: { startedAt: number }) {
  const [now, setNow] = useState(startedAt);
  useEffect(() => {
    const tick = () => setNow(performance.now());
    tick();
    const interval = setInterval(tick, 250);
    return () => clearInterval(interval);
  }, [startedAt]);
  return <span className="assistant-response-timer" aria-hidden="true">{Math.max(0, Math.floor((now - startedAt) / 1000))}s</span>;
}

function AnswerText({ text }: { text: string }) {
  const blocks = useMemo(() => formatGuideAnswer(text), [text]);
  return (
    <div className="assistant-answer assistant-answer--formatted">
      {blocks.map((block, index) => {
        if (block.kind === "list") {
          const List = block.start === undefined ? "ul" : "ol";
          return (
            <List key={index} start={block.start}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </List>
          );
        }
        if (block.kind === "heading") return <h3 key={index}>{block.text}</h3>;
        return <p key={index}>{block.text}</p>;
      })}
    </div>
  );
}

function Turn({
  message,
  sourceHref,
  showContext,
  onFollowUp,
  disabled,
}: {
  message: GuideConversationMessage;
  sourceHref?: string;
  showContext: boolean;
  onFollowUp: (value: string) => void;
  disabled: boolean;
}) {
  const citations = message.citations?.filter(
    (source, index, all) =>
      all.findIndex(
        (other) =>
          other.kind === source.kind &&
          other.url === source.url &&
          other.title === source.title,
      ) === index,
  );
  return (
    <article className={`assistant-turn assistant-turn--${message.role}`}>
      <p className="assistant-turn-byline">
        {message.role === "user" ? "You" : message.evidenceFollowUp ? "Guide · More evidence" : "Guide"}
      </p>
      {showContext && message.pageTitle && (
        <p className="assistant-turn-context">
          {sourceHref ? (
            <Link href={sourceHref}>{message.pageTitle}</Link>
          ) : (
            message.pageTitle
          )}
        </p>
      )}
      {message.role === "assistant" ? (
        <AnswerText text={message.content} />
      ) : (
        <p className="assistant-answer">{message.content}</p>
      )}
      {message.role === "assistant" && (
        <>
          <PortfolioEvidenceVisuals
            links={citations?.map((source) => source.url) ?? []}
          />
          {!!citations?.length && (
            <details className="assistant-sources">
              <summary>Sources · {citations.length}</summary>
              {citations.map((source) => (
                <div key={`${source.sourceId}:${source.excerpt}`}>
                  {source.url && /^(https:\/\/|\/(?!\/))/.test(source.url) ? (
                    getPortfolioHref(source.url) ? (
                      <Link href={getPortfolioHref(source.url)!}>
                        {source.title}
                      </Link>
                    ) : (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {source.title}
                      </a>
                    )
                  ) : (
                    source.title
                  )}
                  {source.kind === "approved_career" && (
                    <small>
                      {" "}
                      · Approved career evidence
                      {source.url ? " · Portfolio context link" : ""}
                    </small>
                  )}
                </div>
              ))}
            </details>
          )}
          {!!message.relatedPages?.length && (
            <div className="assistant-next">
              <span>Read next</span>
              {message.relatedPages.slice(0, 2).map((page) => (
                <Link key={page.slug} href={page.href}>
                  {page.title}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
          {!!message.suggestedFollowUps?.length && (
            <div className="assistant-followups">
              {message.suggestedFollowUps.slice(0, 2).map((label) => {
                const href = followUpHref(label);
                return href ? (
                  <Link key={label} href={href}>
                    {label}
                  </Link>
                ) : (
                  <button
                    key={label}
                    disabled={disabled}
                    onClick={() => onFollowUp(label)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </article>
  );
}

export default function PortfolioAssistantShell() {
  const assistant = usePortfolioAssistant();
  const panel = useRef<HTMLElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [docked, setDocked] = useState(false);
  const [lensDraft, setLensDraft] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [pathExpanded, setPathExpanded] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsButton = useRef<HTMLButtonElement>(null);
  const [evidence, setEvidence] = useState<{
    slug: string;
    data: import("@/lib/portfolio-agent/types").PublicPageEvidence;
  } | null>(null);
  const [evidenceLoading, setEvidenceLoading] = useState(false);
  const isOpen = assistant?.isOpen ?? false;
  const preview = assistant?.preview ?? false;
  const enabled = Boolean(assistant?.enabled || preview);
  const open = assistant?.open;
  const close = assistant?.close;

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1440px)");
    const update = () => setDocked(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!enabled) return;
    const shortcut = (event: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return;
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k" &&
        !(
          event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName))
        )
      ) {
        event.preventDefault();
        if (isOpen) close?.();
        else open?.();
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [enabled, isOpen, open, close]);
  useEffect(() => {
    if (!enabled || !isOpen) return;
    previousFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const launchButton = launcher.current;
    panel.current?.focus();
    const content = document.getElementById("portfolio-site-content");
    const previousOverflow = document.body.style.overflow;
    if (!docked) {
      document.body.style.overflow = "hidden";
      if (content) content.inert = true;
    }
    document.body.classList.toggle("portfolio-assistant-docked", docked);
    const keyboard = (event: KeyboardEvent) => {
      // Let media dialogs above the assistant own their Escape/Tab behavior.
      if (
        document.querySelector(
          'dialog[open], [aria-modal="true"]:not(dialog, #portfolio-assistant-panel)',
        )
      )
        return;
      if (event.key === "Escape") {
        event.preventDefault();
        close?.();
      }
      if (!docked && event.key === "Tab") {
        const items = Array.from(
          panel.current?.querySelectorAll<HTMLElement>(
            'a[href],button:not(:disabled),textarea:not(:disabled),input:not(:disabled),select:not(:disabled),summary,[tabindex="0"]',
          ) ?? [],
        ).filter((element) => element.getClientRects().length > 0);
        const first = items[0],
          last = items.at(-1);
        const focusOutside = !panel.current?.contains(document.activeElement);
        if (
          event.shiftKey &&
          (focusOutside ||
            document.activeElement === first ||
            document.activeElement === panel.current)
        ) {
          event.preventDefault();
          last?.focus();
        } else if (
          !event.shiftKey &&
          (focusOutside ||
            document.activeElement === last ||
            document.activeElement === panel.current)
        ) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", keyboard);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (content) content.inert = false;
      document.body.classList.remove("portfolio-assistant-docked");
      document.removeEventListener("keydown", keyboard);
      const target = previousFocus.current?.isConnected
        ? previousFocus.current
        : launchButton;
      target?.focus({ preventScroll: true });
    };
  }, [enabled, isOpen, docked, close]);
  useEffect(() => {
    if (assistant?.lensOpen)
      setLensDraft(assistant.state.visitorIntent?.rawInput ?? "");
  }, [assistant?.lensOpen, assistant?.state.visitorIntent?.rawInput]);
  useEffect(() => {
    const view = window.visualViewport;
    const element = panel.current;
    if (!isOpen || docked || !view || !element) return;
    const resize = () => {
      element.style.setProperty(
        "--assistant-visible-height",
        `${view.height}px`,
      );
      element.style.setProperty(
        "--assistant-visible-top",
        `${view.offsetTop}px`,
      );
    };
    resize();
    view.addEventListener("resize", resize);
    view.addEventListener("scroll", resize);
    return () => {
      view.removeEventListener("resize", resize);
      view.removeEventListener("scroll", resize);
      element.style.removeProperty("--assistant-visible-height");
      element.style.removeProperty("--assistant-visible-top");
    };
  }, [isOpen, docked]);
  const messageCount = assistant?.messages.length ?? 0;
  const answering = assistant?.answering ?? false;
  useEffect(() => {
    if (!isOpen || !log.current) return;
    const latestQuestion = Array.from(
      log.current.querySelectorAll<HTMLElement>(".assistant-turn--user"),
    ).at(-1);
    if ((answering || messageCount) && latestQuestion) {
      log.current.scrollTop +=
        latestQuestion.getBoundingClientRect().top -
        log.current.getBoundingClientRect().top -
        16;
    } else log.current.scrollTop = 0;
  }, [messageCount, answering, isOpen]);
  useEffect(() => {
    if (!assistant?.lensOpen) return;
    setToolsOpen(true);
    if (log.current) log.current.scrollTop = 0;
  }, [assistant?.lensOpen]);
  useEffect(() => {
    const hasLens = Boolean(assistant?.state.visitorIntent?.rawInput);
    setPathExpanded(hasLens);
    if (hasLens && log.current) log.current.scrollTop = 0;
  }, [assistant?.state.visitorIntent?.rawInput]);
  const lensInput = assistant?.state.visitorIntent?.rawInput;
  const pageCatalog = assistant?.catalog;
  const recommendations = useMemo(
    () =>
      lensInput && pageCatalog ? findRelevantWork(pageCatalog, lensInput) : [],
    [pageCatalog, lensInput],
  );

  if (!assistant || !enabled) return null;
  const disabled = assistant.busy || assistant.hydrating;
  const prompts = guideStarters(assistant.surface, assistant.scope);
  const hasRoleAnalysis =
    assistant.enabled &&
    process.env.NEXT_PUBLIC_PORTFOLIO_ROLE_FIT_AI_ENABLED !== "false";

  function dismissTools() {
    setToolsOpen(false);
    assistant?.setLensOpen(false);
  }

  function toggleTools() {
    if (toolsOpen) {
      dismissTools();
    } else {
      setToolsOpen(true);
      if (log.current) log.current.scrollTop = 0;
    }
  }

  function ask(question: string, source: "chip" | "follow-up") {
    dismissTools();
    void assistant?.submit(question, source);
  }
  // Do not publish a temporary schema with required inputs disabled while the
  // saved conversation restores. Agents can discover the forms once ready.
  const annotations = assistant.webmcpEnabled && !assistant.hydrating;
  // Disabled fields disappear from native form schemas. Keep their eligibility
  // stable during respondWith; the provider serializes all submissions.
  const formFieldDisabled = assistant.hydrating;

  function handleLens(event: FormEvent<HTMLFormElement>) {
    void submitAnnotatedForm(event, "intent", async (value, entryPoint) => {
      if (!value.trim() || value.length > 1000) {
        setFormError("Enter a role or interest up to 1,000 characters.");
        return { error: "Invalid lens." };
      }
      setFormError(null);
      return assistant!.applyLens(value, entryPoint === "webmcp");
    });
  }

  async function showEvidence() {
    if (evidence?.slug === assistant!.surface.slug) {
      setEvidence(null);
      return;
    }
    setEvidenceLoading(true);
    setFormError(null);
    const slug = assistant!.surface.slug;
    try {
      const response = await fetch(
        `/api/portfolio-agent/evidence?slug=${encodeURIComponent(slug)}`,
      );
      if (!response.ok) throw new Error("Evidence is temporarily unavailable.");
      setEvidence({ slug, data: await response.json() });
    } catch {
      setFormError(
        "Evidence is temporarily unavailable. You can still read the page.",
      );
    } finally {
      setEvidenceLoading(false);
    }
  }

  return (
    <>
      <PortfolioWebMCP />
      <button
        ref={launcher}
        hidden={isOpen}
        type="button"
        className="assistant-launcher"
        aria-haspopup={docked ? undefined : "dialog"}
        aria-controls="portfolio-assistant-panel"
        aria-expanded={isOpen}
        onClick={() => assistant.open()}
      >
        <Compass size={18} aria-hidden="true" />
        <span>Ask my Portfolio Guide</span>
      </button>
      {isOpen && (
        <>
          {!docked && (
            <div
              className="assistant-backdrop"
              onClick={assistant.close}
              aria-hidden="true"
            />
          )}
          <aside
            ref={panel}
            id="portfolio-assistant-panel"
            className="portfolio-assistant"
            role={docked ? "complementary" : "dialog"}
            aria-modal={docked ? undefined : true}
            aria-labelledby="assistant-title"
            tabIndex={-1}
          >
            <header className="assistant-header">
              <div className="assistant-heading">
                <Compass size={20} aria-hidden="true" />
                <div>
                  <h2 id="assistant-title">Portfolio Guide</h2>
                  {preview && (
                    <span className="assistant-preview-badge">Sample chat</span>
                  )}
                </div>
              </div>
              <div className="assistant-header-actions">
                <button
                  type="button"
                  ref={toolsButton}
                  className="assistant-icon-button"
                  aria-label="Guide tools and history"
                  aria-controls="assistant-tools"
                  aria-expanded={toolsOpen}
                  title="Tools and history"
                  onClick={toggleTools}
                >
                  <Ellipsis size={21} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="assistant-icon-button"
                  onClick={() => {
                    dismissTools();
                    assistant.close();
                  }}
                  aria-label="Close assistant"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <div className="assistant-context">
                <p title={assistant.surface.title}>
                  {assistant.scope !== "portfolio"
                    ? assistant.surface.title
                    : "Daniel Nash’s work"}
                </p>
                <label className="assistant-scope">
                  <span className="sr-only">Answer scope</span>
                  <select
                    value={assistant.scope}
                    onChange={(event) =>
                      assistant.setScope(
                        event.target.value as "auto" | "page" | "portfolio",
                      )
                    }
                  >
                    <option value="auto">Automatic</option>
                    <option
                      value="page"
                      disabled={
                        !assistant.pageKnown || assistant.surface.href === "/"
                      }
                    >
                      This page
                    </option>
                    <option value="portfolio">Whole portfolio</option>
                  </select>
                  <ChevronDown size={12} aria-hidden="true" />
                </label>
              </div>
            </header>
            <div
              ref={log}
              className="assistant-scroll"
              aria-label="Portfolio guide content"
              onClickCapture={(event) => {
                const target =
                  event.target instanceof Element
                    ? event.target.closest("a[href]")
                    : null;
                if (
                  !target ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey ||
                  target.getAttribute("target") === "_blank" ||
                  !getPortfolioHref(target.getAttribute("href") ?? "")
                )
                  return;
                const url = new URL(
                  target.getAttribute("href")!,
                  window.location.href,
                );
                if (
                  url.pathname === window.location.pathname &&
                  url.search === window.location.search
                ) {
                  event.preventDefault();
                  requestAnimationFrame(() => {
                    if (!url.hash) {
                      window.scrollTo({ top: 0, behavior: "instant" });
                      return;
                    }
                    const unchanged = window.location.hash === url.hash;
                    window.location.hash = url.hash;
                    if (unchanged) {
                      let id = url.hash.slice(1);
                      try {
                        id = decodeURIComponent(id);
                      } catch {}
                      window.dispatchEvent(new Event("hashchange"));
                      document
                        .getElementById(id)
                        ?.scrollIntoView({ block: "start" });
                    }
                  });
                }
                dismissTools();
                assistant.close();
              }}
            >
              <section
                id="assistant-tools"
                className="assistant-tools"
                hidden={!toolsOpen}
              >
                <h3>Guide tools</h3>
                {hasRoleAnalysis && <PortfolioRoleAnalysis compact />}
                <PortfolioRoleBrief />
                <div className="assistant-lens-bar">
                  <button
                    type="button"
                    onClick={() => assistant.setLensOpen(!assistant.lensOpen)}
                    aria-expanded={assistant.lensOpen}
                    className="assistant-text-button"
                  >
                    {assistant.state.visitorIntent
                      ? "Edit your role or interest"
                      : "Add a role or interest"}
                  </button>
                  {assistant.state.visitorIntent && (
                    <>
                      <span className="assistant-lens-label">
                        {assistant.state.visitorIntent.rawInput}
                      </span>
                      <button
                        type="button"
                        className="assistant-text-button"
                        disabled={disabled}
                        onClick={() => void assistant.applyLens(null)}
                      >
                        Clear
                      </button>
                    </>
                  )}
                </div>
                {assistant.lensOpen && (
                  <form
                    className="assistant-lens-form"
                    toolname={annotations ? "guide_portfolio_tour" : undefined}
                    tooldescription={
                      annotations
                        ? "Set an optional role or interest and show relevant published work. Does not call an AI model. Saved with an existing conversation; otherwise kept in this tab until a question is asked."
                        : undefined
                    }
                    toolautosubmit={annotations ? "" : undefined}
                    onSubmit={handleLens}
                  >
                    <label htmlFor="assistant-intent">
                      What brings you here?
                    </label>
                    <textarea
                      id="assistant-intent"
                      name="intent"
                      toolparamdescription="Role, short job brief, or interest. Maximum 1,000 characters."
                      required
                      maxLength={1000}
                      rows={3}
                      value={lensDraft}
                      onChange={(event) => setLensDraft(event.target.value)}
                      placeholder="A role, short brief, or creative interest…"
                      disabled={formFieldDisabled}
                    />
                    <button
                      type="submit"
                      className="assistant-primary"
                      disabled={disabled}
                    >
                      Find relevant work{" "}
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                    <div className="assistant-quickstarts">
                      {ROLE_INTENT_QUICK_SELECTS.map((label) => (
                        <button
                          key={label}
                          type="button"
                          disabled={disabled}
                          onClick={() => void assistant.applyLens(label)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </form>
                )}
                {assistant.pageKnown && (
                  <div className="assistant-evidence">
                    <button
                      type="button"
                      className="assistant-text-button"
                      onClick={() => void showEvidence()}
                      disabled={evidenceLoading}
                      aria-expanded={evidence?.slug === assistant.surface.slug}
                    >
                      <Check size={14} aria-hidden="true" />
                      {evidenceLoading
                        ? "Loading evidence…"
                        : evidence?.slug === assistant.surface.slug
                          ? "Hide page evidence"
                          : "Inspect page evidence"}
                    </button>
                    {evidence?.slug === assistant.surface.slug && (
                      <div>
                        <Link
                          href={getPortfolioHref(evidence.data.source.url)!}
                        >
                          {evidence.data.title}
                        </Link>
                        <p>
                          Published portfolio content · Independent verification
                          not assessed
                        </p>
                        {evidence.data.highlights.map((item) => (
                          <p key={item.label}>
                            <strong>{item.label}:</strong> {item.detail}
                          </p>
                        ))}
                        {Object.entries(evidence.data.claimBoundaries).map(
                          ([kind, items]) => (
                            <div key={kind}>
                              <strong>
                                {kind
                                  .replace(/([A-Z])/g, " $1")
                                  .toLowerCase()
                                  .replace(/^./, (letter) =>
                                    letter.toUpperCase(),
                                  )}
                              </strong>
                              <ul>
                                {items?.map((item: string) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                )}
                <div className="assistant-session">
                  <p>
                    {preview
                      ? "Examples only. No questions are sent or saved."
                      : assistant.persistence === "durable"
                        ? "Chat saved in this browser"
                        : "Temporary chat"}
                  </p>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      void assistant.reset();
                      dismissTools();
                      toolsButton.current?.focus();
                    }}
                  >
                    New chat
                  </button>
                  {!preview && (
                    <details>
                      <summary>Delete chat</summary>
                      <p>Remove this conversation and its saved history?</p>
                      <button
                        type="button"
                        disabled={disabled || !assistant.messages.length}
                        onClick={() => {
                          void assistant.reset(true);
                          dismissTools();
                          toolsButton.current?.focus();
                        }}
                      >
                        Confirm delete
                      </button>
                    </details>
                  )}
                </div>
                <FeedbackButton />
              </section>
              {assistant.hydrating && (
                <p className="assistant-muted" role="status">
                  Restoring this browser’s conversation…
                </p>
              )}
              {!assistant.hydrating &&
                !toolsOpen &&
                !assistant.messages.length &&
                !assistant.pendingQuestion &&
                !recommendations.length && (
                  <div className="assistant-welcome">
                    <h3>
                      {assistant.scope === "page"
                        ? "What would you like to know?"
                        : "Explore Daniel’s work."}
                    </h3>
                    <div className="assistant-starters">
                      {prompts.map(({ text }) => (
                        <button
                          key={text}
                          type="button"
                          disabled={disabled}
                          onClick={() => ask(text, "chip")}
                        >
                          {text}
                          <ArrowRight size={14} aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              {!!recommendations.length && (
                <details
                  className="assistant-recommendations"
                  open={pathExpanded}
                  onToggle={(event) =>
                    setPathExpanded(event.currentTarget.open)
                  }
                >
                  <summary>Your suggested path</summary>
                  {recommendations.map((page) => (
                    <Link key={page.slug} href={page.href}>
                      <strong>{page.title}</strong>
                      <span>{page.reason}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  ))}
                </details>
              )}
              <div
                role="log"
                aria-label="Portfolio conversation"
                aria-relevant="additions text"
              >
                {assistant.messages.map((turn) => (
                  <Turn
                    key={turn.id}
                    message={turn}
                    showContext={
                      turn.role === "user" &&
                      turn.pageSlug !== assistant.surface.slug
                    }
                    sourceHref={
                      assistant.catalog.find(
                        (page) => page.slug === turn.pageSlug,
                      )?.href
                    }
                    disabled={disabled}
                    onFollowUp={(question) => ask(question, "follow-up")}
                  />
                ))}
                {assistant.pendingQuestion && (
                  <article className="assistant-turn assistant-turn--user">
                    <p className="assistant-turn-byline">You</p>
                    <p className="assistant-answer">
                      {assistant.pendingQuestion}
                    </p>
                  </article>
                )}
              </div>
              {(assistant.error || formError) && (
                <div className="assistant-error" role="alert">
                  <p>{assistant.error ?? formError}</p>
                  {assistant.error && (
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => void assistant.retry()}
                    >
                      Retry question
                    </button>
                  )}
                </div>
              )}
            </div>
            <footer className="assistant-composer">
              {assistant.answering && (
                <div className="assistant-status" role="status">
                  <span className="assistant-working" aria-hidden="true" />
                  <span>{assistant.checkingEvidence ? "Checking deeper career evidence…" : "Working with the public evidence…"}</span>
                  {assistant.startedAt !== null && <ResponseTimer startedAt={assistant.startedAt} />}
                  <button type="button" onClick={assistant.cancel}>
                    {assistant.checkingEvidence ? "Stop search" : "Stop"}
                  </button>
                </div>
              )}
              <form
                toolname={annotations ? "ask_portfolio_guide" : undefined}
                tooldescription={
                  annotations
                    ? "Ask a grounded portfolio question using the visible answer scope and role lens. Uses OpenAI and saves the question and answer in this browser's conversation for up to 90 days. Returns the displayed answer, citations, and next reads. Does not send contact messages or generate resumes."
                    : undefined
                }
                toolautosubmit={annotations ? "" : undefined}
                onSubmit={(event) => {
                  void submitAnnotatedForm(
                    event,
                    "question",
                    (value, entryPoint) => {
                      if (!value.trim() || value.length > 4000) {
                        setFormError(
                          "Enter a question between 1 and 4,000 characters.",
                        );
                        return Promise.resolve({ error: "Invalid question." });
                      }
                      setFormError(null);
                      dismissTools();
                      return assistant.submit(value, "input", entryPoint);
                    },
                  );
                }}
              >
                <label htmlFor="assistant-question" className="sr-only">
                  Ask the portfolio assistant
                </label>
                <div className="assistant-input-row">
                  <textarea
                    id="assistant-question"
                    name="question"
                    required
                    maxLength={4000}
                    rows={1}
                    data-private=""
                    toolparamdescription="Question about this page or portfolio, up to 4,000 characters. To navigate, explicitly ask to open a named page."
                    value={assistant.draft}
                    onChange={(event) => assistant.setDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" &&
                        !event.shiftKey &&
                        !event.nativeEvent.isComposing &&
                        (event.ctrlKey ||
                          event.metaKey ||
                          matchMedia("(pointer: fine)").matches)
                      ) {
                        event.preventDefault();
                        event.currentTarget.form?.requestSubmit();
                      }
                    }}
                    placeholder={
                      assistant.scope === "auto"
                        ? "Ask about Daniel’s work…"
                        : assistant.scope === "page"
                          ? "Ask about this page…"
                          : "Ask about the portfolio…"
                    }
                    disabled={formFieldDisabled}
                  />
                  <button
                    type="submit"
                    className="assistant-send"
                    aria-label="Send question"
                    disabled={
                      disabled || (!annotations && !assistant.draft.trim())
                    }
                  >
                    <ArrowUp size={18} />
                  </button>
                </div>
                <p className="assistant-privacy">
                  {preview
                    ? "Preview only. No AI requests or saved chat."
                    : process.env.NEXT_PUBLIC_PORTFOLIO_GUIDE_LEARNING_ENABLED === "true"
                      ? "Uses OpenAI. Chat may be saved for 90 days. Broad question topics help improve the Guide. Don’t share private information."
                      : "Uses OpenAI. Chat may be saved for 90 days. Don’t share private information."}
                </p>
              </form>
              {assistant.warning && (
                <p className="assistant-warning" role="status">
                  {assistant.warning}
                </p>
              )}
            </footer>
          </aside>
        </>
      )}
    </>
  );
}
