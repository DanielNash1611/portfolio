"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import CaptureFigure from "./CaptureFigure";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { BookPage } from "@/content/book-pages";
import type { DirectoryItem } from "@/content/product-directory";
import styles from "@/app/products/library.module.css";

import BookPickup from "./BookPickup";

function Page({
  page,
  number,
  item,
  left,
}: {
  page?: BookPage;
  number: number;
  item: DirectoryItem;
  left?: boolean;
}) {
  return (
    <div className={styles.paper} data-side={left ? "left" : "right"}>
      {page && (
        <>
          <div
            className={styles.pageText}
            key={number}
            tabIndex={0}
            role="region"
            aria-label={`Page ${number}, ${page.title}`}
          >
            <p className={styles.runningHead}>{item.field}</p>
            <h3>{page.title}</h3>
            {page.imprint && <p className={styles.imprint}>{page.imprint}</p>}
            {page.paragraphs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {page.steps && (
              <ol>
                {page.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            )}
            {page.image && <CaptureFigure image={page.image} />}
            {page.links?.map((link) => (
              <a className={styles.source} key={link.href} href={link.href}>
                {link.label} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
          <span className={styles.folio} aria-hidden="true">
            {number}
          </span>
        </>
      )}
    </div>
  );
}

export default function BookReader({
  item,
  pages,
  cover,
  onClose,
  source,
  shelf,
  spine,
  faceOut,
}: {
  item: DirectoryItem;
  pages: BookPage[];
  cover: ReactNode;
  onClose: () => void;
  source: DOMRect;
  shelf: RefObject<HTMLDivElement | null>;
  spine: ReactNode;
  faceOut: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeRequested = useRef(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [presented, setPresented] = useState(false);
  const rightPage = useRef<HTMLDivElement>(null);
  const [single, setSingle] = useState(
    () => window.matchMedia("(max-width: 699px)").matches,
  );
  const [index, setIndex] = useState(0);
  const [target, setTarget] = useState<number | null>(null);
  const [entrance, setEntrance] = useState<
    "pickup" | "opening" | "reading" | "closing" | "returning"
  >(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "reading"
      : "pickup",
  );
  const pickingUp = entrance === "pickup";
  const opening = entrance === "opening";
  const closing = entrance === "closing";
  const returning = entrance === "returning";
  const coverInMotion = opening || closing;
  const finishPickup = useCallback(
    () => setEntrance(closeRequested.current ? "returning" : "opening"),
    [],
  );
  const finishReturn = useCallback(() => dialog.current?.close(), []);
  const stride = single ? 1 : 2;
  const start = Math.floor(index / stride) * stride;
  const turning = target !== null;
  const forward = target !== null && target > start;

  useLayoutEffect(() => {
    const media = window.matchMedia("(max-width: 699px)");
    const resize = () => {
      setSingle(media.matches);
      setTarget(null);
      if (closeRequested.current) {
        setEntrance((phase) => (phase === "reading" ? "closing" : phase));
      }
    };
    resize();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      if (!motion.matches) return;
      if (closeRequested.current) dialog.current?.close();
      else setEntrance("reading");
    };
    motion.addEventListener("change", updateMotion);
    media.addEventListener("change", resize);
    dialog.current?.showModal();
    setPresented(true);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      motion.removeEventListener("change", updateMotion);
      media.removeEventListener("change", resize);
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    if (!opening && target === null) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timer = window.setTimeout(
      () => {
        if (target !== null) setIndex(target);
        setTarget(null);
        setEntrance(closeRequested.current ? "closing" : "reading");
      },
      reduce ? 0 : opening ? 840 : 580,
    );
    return () => window.clearTimeout(timer);
  }, [opening, target]);

  function requestClose() {
    if (closeRequested.current) return;
    closeRequested.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishReturn();
    } else if (pickingUp) {
      const modal = dialog.current;
      if (modal)
        modal.style.setProperty(
          "--shelf-shade",
          getComputedStyle(modal, "::backdrop").backgroundColor,
        );
      setEntrance("returning");
    } else if (!opening && !turning) {
      setEntrance("closing");
    }
    // Let a page or cover already in motion reach its hinge before closing it.
  }

  function turn(direction: number) {
    if (turning || pickingUp || closeRequested.current) return;
    const next = start + direction * stride;
    if (next < 0 || next >= pages.length) return;
    setEntrance("reading");
    setTarget(next);
  }

  const leaf = (i: number, left = false) => (
    <Page key={i} page={pages[i]} number={i + 1} item={item} left={left} />
  );
  // The sheet in motion always hinges on the left edge of the right-hand page.
  // A backward turn reuses the same sheet and plays its rotation in reverse.
  const earlier = Math.min(start, target ?? start);
  const later = Math.max(start, target ?? start);
  const rightOffset = single ? 0 : 1;
  const lastVisible = Math.min(start + stride, pages.length);
  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      data-entrance={entrance}
      aria-label={item.title}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
      onKeyDown={(e) => {
        if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          turn(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className={styles.reader}>
        <header className={styles.readerHead}>
          <h2>{item.title}</h2>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close book"
            autoFocus
          >
            <X size={21} />
          </button>
        </header>
        <div
          className={styles.binding}
          data-single={single}
          data-opening={opening}
          onTouchStart={(e) => {
            touch.current =
              e.touches.length === 1
                ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
                : null;
          }}
          onTouchCancel={() => {
            touch.current = null;
          }}
          onTouchEnd={(e) => {
            const origin = touch.current;
            touch.current = null;
            if (!origin || window.getSelection()?.toString()) return;
            const dx = e.changedTouches[0].clientX - origin.x;
            const dy = e.changedTouches[0].clientY - origin.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5)
              turn(dx < 0 ? 1 : -1);
          }}
        >
          {!single && (
            <div className={styles.leftPage} data-opening={opening}>
              {leaf(earlier, true)}
            </div>
          )}
          <div ref={rightPage} className={styles.rightPage}>
            {leaf(later + rightOffset)}
          </div>
          {(coverInMotion || turning) && (
            <div
              key={coverInMotion ? entrance : target}
              aria-hidden="true"
              ref={(node) => {
                if (node) node.inert = true;
              }}
              className={styles.movingLeaf}
              data-motion={
                closing
                  ? "close"
                  : opening
                    ? "open"
                    : forward
                      ? "forward"
                      : "back"
              }
              onAnimationEnd={(event) => {
                if (closing && event.target === event.currentTarget)
                  setEntrance("returning");
              }}
            >
              <div className={styles.front}>
                {coverInMotion ? (
                  <div className={styles.readerCover}>{cover}</div>
                ) : (
                  leaf(earlier + rightOffset)
                )}
              </div>
              <div className={styles.reverse}>
                {single ? (
                  <div className={styles.endpaper} />
                ) : (
                  leaf(later, true)
                )}
              </div>
            </div>
          )}
        </div>
        <footer className={styles.readerFoot}>
          <Link
            href={item.href}
            prefetch={false}
            onClick={() => dialog.current?.close()}
          >
            Study page <ArrowUpRight size={15} />
          </Link>
          <div className={styles.controls}>
            <button
              type="button"
              aria-label="Previous page"
              aria-disabled={start === 0}
              onClick={() => turn(-1)}
            >
              <ArrowLeft size={20} />
            </button>
            <span aria-live="polite" aria-atomic="true">
              {single || lastVisible === start + 1
                ? start + 1
                : `${start + 1}–${lastVisible}`}{" "}
              / {pages.length}
            </span>
            <button
              type="button"
              aria-label="Next page"
              aria-disabled={lastVisible >= pages.length}
              onClick={() => turn(1)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </footer>
      </div>
      {(pickingUp || returning) && presented && (
        <BookPickup
          source={source}
          returning={returning}
          shelf={shelf}
          destination={rightPage}
          faceOut={faceOut}
          spine={spine}
          cover={cover}
          onPickup={finishPickup}
          onReturn={finishReturn}
        />
      )}
    </dialog>
  );
}
