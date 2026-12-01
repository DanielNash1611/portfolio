"use client";

import { useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import styles from "@/app/products/library.module.css";

export default function BookPickup({
  source,
  shelf,
  returning,
  destination,
  faceOut,
  spine,
  cover,
  onPickup,
  onReturn,
}: {
  source: DOMRect;
  shelf: RefObject<HTMLDivElement | null>;
  returning: boolean;
  destination: RefObject<HTMLDivElement | null>;
  faceOut: boolean;
  spine: ReactNode;
  cover: ReactNode;
  onPickup: () => void;
  onReturn: () => void;
}) {
  const actor = useRef<HTMLDivElement>(null);
  const volume = useRef<HTMLDivElement>(null);

  const startsOnReturn = useRef(returning);
  const motions = useRef<Animation[]>([]);

  useLayoutEffect(() => {
    const frame = actor.current;
    const book = volume.current;
    const page = destination.current?.getBoundingClientRect();
    const finish = () => {
      if (motions.current[0]?.playbackRate < 0 || startsOnReturn.current)
        onReturn();
      else onPickup();
    };
    if (!frame || !book || !page?.width || !page.height || !frame.animate) {
      finish();
      return;
    }

    const slot = startsOnReturn.current
      ? (shelf.current?.getBoundingClientRect() ?? source)
      : source;
    const width = faceOut ? slot.width : slot.height * 0.7;
    const scaleX = width / page.width;
    const scaleY = slot.height / page.height;
    const thickness = faceOut ? slot.height * 0.12 : slot.width;
    const depth = thickness / scaleX;
    // The hinge is the right edge of a visible spine, or the left edge of a front cover.
    const dx = (faceOut ? slot.left : slot.right) - page.left;
    const dy = slot.top - page.top;
    Object.assign(frame.style, {
      left: page.left + "px",
      top: page.top + "px",
      width: page.width + "px",
      height: page.height + "px",
    });
    frame.style.setProperty("--depth", depth + "px");
    frame.style.setProperty(
      "--shelf-width",
      (faceOut ? width : thickness) + "px",
    );
    frame.style.setProperty("--shelf-height", slot.height + "px");
    frame.style.setProperty(
      "--from-shelf",
      `scale(${1 / scaleX}, ${1 / scaleY})`,
    );

    // Lift clear of the ledge before carrying the book to the reader's hinge.
    const place = (x: number, y: number, sx: number, sy: number) =>
      `translate(${x}px, ${y}px) scale(${sx}, ${sy})`;
    const timing = { duration: faceOut ? 830 : 1120, fill: "both" } as const;
    const travel = frame.animate(
      [
        {
          transform: place(dx, dy, scaleX, scaleY),
          offset: 0,
          easing: "ease-out",
        },
        {
          transform: place(
            dx + (faceOut ? -4 : 5),
            dy - 20,
            scaleX * 1.15,
            scaleY * 1.15,
          ),
          offset: 0.26,
          easing: "cubic-bezier(.37,.02,.2,1)",
        },
        { transform: place(0, 0, 1, 1), offset: 0.85 },
        { transform: place(0, 0, 1, 1) },
      ],
      timing,
    );
    const angle = (yaw: number, tilt = 0) =>
      `rotateX(${tilt}deg) rotateY(${yaw}deg)`;
    const rotate = book.animate(
      [
        { transform: angle(faceOut ? 0 : 90), offset: 0, easing: "ease-in" },
        {
          transform: angle(faceOut ? 5 : 90, -4),
          offset: 0.24,
          easing: "cubic-bezier(.4,.02,.16,1)",
        },
        { transform: angle(0), offset: 0.8 },
        { transform: angle(0) },
      ],
      timing,
    );
    const shelfCover = frame.querySelector<HTMLElement>("[data-shelf-cover]");
    const dissolve = shelfCover?.animate(
      [
        { opacity: 1, offset: 0 },
        { opacity: 1, offset: 0.26 },
        { opacity: 0, offset: 0.73 },
        { opacity: 0 },
      ],
      timing,
    );
    motions.current = dissolve ? [travel, rotate, dissolve] : [travel, rotate];
    if (startsOnReturn.current) {
      for (const motion of motions.current)
        motion.currentTime = timing.duration;
    }
    travel.onfinish = finish;
    window.addEventListener("resize", finish, { once: true });
    return () => {
      window.removeEventListener("resize", finish);
      travel.onfinish = null;
      for (const motion of motions.current) motion.cancel();
      motions.current = [];
    };
  }, [source, shelf, destination, faceOut, onPickup, onReturn]);

  // Reversing the live animations also handles closing during the initial pickup.
  useLayoutEffect(() => {
    if (returning) {
      for (const motion of motions.current) motion.updatePlaybackRate(-1);
    }
  }, [returning]);

  return (
    <div ref={actor} className={styles.pickup} aria-hidden="true">
      <div ref={volume} className={styles.volume}>
        <div className={styles.pickupSpine}>
          {!faceOut && (
            <div className={styles.shelfImpression}>
              <div className={styles.book}>{spine}</div>
            </div>
          )}
        </div>
        <div className={styles.pageEdges} />
        <div className={styles.pickupCover}>
          <div className={styles.readerCover}>{cover}</div>
          {faceOut && (
            <div data-shelf-cover className={styles.shelfImpression}>
              <div className={styles.book}>{cover}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
