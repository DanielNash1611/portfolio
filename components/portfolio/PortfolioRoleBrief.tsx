"use client";

import Link from "next/link";
import { ArrowRight, FileText, Volume2 } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  makeRoleBrief,
  MAX_ROLE_BRIEF_LENGTH,
  roleBriefNarration,
  UNPROVEN_ROLE_FIT,
  type RoleBrief,
} from "@/lib/portfolio-guide/role-brief";

export default function PortfolioRoleBrief({
  compact = false,
}: {
  compact?: boolean;
}) {
  const id = useId();
  const input = useRef<HTMLTextAreaElement>(null);
  const result = useRef<HTMLElement>(null);
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const [brief, setBrief] = useState<RoleBrief | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [audioNote, setAudioNote] = useState("");

  useEffect(() => {
    if (brief) result.current?.focus();
  }, [brief]);
  useEffect(
    () => () => {
      if (utterance.current) {
        utterance.current = null;
        window.speechSynthesis.cancel();
      }
    },
    [],
  );

  function stopAudio() {
    if (utterance.current) {
      utterance.current = null;
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = input.current;
    if (!field?.value.trim()) {
      field?.focus();
      return;
    }
    stopAudio();
    setAudioNote("");
    setBrief(makeRoleBrief(field.value));
    field.value = "";
  }

  function reset() {
    stopAudio();
    setAudioNote("");
    setBrief(null);
    if (input.current) {
      input.current.value = "";
      input.current.focus();
    }
  }

  function play() {
    if (!brief) return;
    if (speaking) {
      stopAudio();
      return;
    }
    const synth = window.speechSynthesis;
    const voices = synth?.getVoices() ?? [];
    const voice = voices.find(
      (item) => item.localService && /^en(?:-|$)/i.test(item.lang),
    );
    if (!voice || typeof SpeechSynthesisUtterance === "undefined") {
      setAudioNote(
        "No on-device English voice is available here. The full brief is below.",
      );
      return;
    }
    const speech = new SpeechSynthesisUtterance(roleBriefNarration(brief));
    speech.voice = voice;
    speech.lang = voice.lang;
    speech.rate = 0.94;
    speech.onend = () => {
      if (utterance.current !== speech) return;
      utterance.current = null;
      setSpeaking(false);
    };
    speech.onerror = () => {
      if (utterance.current !== speech) return;
      utterance.current = null;
      setSpeaking(false);
      setAudioNote("The audio could not play. The full brief is below.");
    };
    utterance.current = speech;
    setAudioNote("");
    setSpeaking(true);
    synth.speak(speech);
  }

  return (
    <details
      className="assistant-role-brief"
      onToggle={(event) => {
        if (!event.currentTarget.open) reset();
      }}
    >
      <summary>
        <FileText size={16} aria-hidden="true" />
        <span>
          <strong>
            {compact ? "Compare a job description" : "Paste a job description"}
          </strong>
          {!compact && <small>Get a quick, evidence-backed role brief</small>}
        </span>
      </summary>
      <form
        className="assistant-lens-form"
        onSubmit={handleSubmit}
        autoComplete="off"
      >
        <label htmlFor={`assistant-role-description-${id}`}>
          Job description or key requirements
        </label>
        <textarea
          id={`assistant-role-description-${id}`}
          ref={input}
          rows={5}
          required
          maxLength={MAX_ROLE_BRIEF_LENGTH}
          spellCheck={false}
          autoComplete="off"
          data-private=""
          aria-describedby={`assistant-role-privacy-${id}`}
          placeholder="Paste the public posting or a few responsibilities…"
        />
        <p id={`assistant-role-privacy-${id}`} className="assistant-muted">
          This brief runs in this tab. The pasted text is not sent, saved, or
          added to chat.
        </p>
        <div className="assistant-role-actions">
          <button className="assistant-primary" type="submit">
            Compare with Daniel’s work{" "}
            <ArrowRight size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="assistant-text-button"
            onClick={reset}
          >
            Clear
          </button>
        </div>
      </form>
      {brief && (
        <section
          ref={result}
          tabIndex={-1}
          className="assistant-role-result"
          aria-labelledby={`assistant-role-result-title-${id}`}
        >
          <h3 id={`assistant-role-result-title-${id}`}>Your role brief</h3>
          {brief.matches.length ? (
            <>
              <button
                type="button"
                onClick={play}
                className="assistant-text-button"
              >
                <Volume2 size={15} aria-hidden="true" />{" "}
                {speaking ? "Stop audio" : "Listen to this brief"}
              </button>
              <p className="assistant-muted">Computer voice · no microphone</p>
              {audioNote && (
                <p role="status" className="assistant-muted">
                  {audioNote}
                </p>
              )}
              <h4>Where Daniel’s work matches</h4>
              <ul>
                {brief.matches.map((match) => (
                  <li key={match.id}>
                    <strong>{match.label}</strong>
                    <p>{match.proof}</p>
                    <Link href={match.href}>
                      {match.title} <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                    <p>
                      <span>What this doesn’t prove:</span> {match.gap}
                    </p>
                  </li>
                ))}
              </ul>
              <h4>What Daniel would investigate first</h4>
              <p>{brief.firstStep}</p>
              <p className="assistant-muted">
                A possible starting point, not a claim about your team.
              </p>
              <p className="assistant-muted">{UNPROVEN_ROLE_FIT}</p>
            </>
          ) : (
            <p>
              No clear matches in the published cases. Try pasting specific
              responsibilities, or browse the{" "}
              <Link href="/work">case studies</Link>.
            </p>
          )}
          <Link href="/resume/generate">Prefer a tailored PDF?</Link>
        </section>
      )}
    </details>
  );
}
