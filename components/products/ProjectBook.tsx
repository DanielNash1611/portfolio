"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Music2,
  Feather,
  Layers,
  Leaf,
} from "lucide-react";
import type { DirectoryItem } from "@/content/product-directory";
import type { BookPage } from "@/content/book-pages";
import BookReader from "./BookReader";
import styles from "@/app/products/library.module.css";

const ornaments = [BookOpen, Compass, Feather, Music2, Layers, Leaf];

export default function ProjectBook({
  item,
  pages,
  worked,
  edition,
  featured = false,
  showQuestion = false,
}: {
  item: DirectoryItem;
  pages: BookPage[];
  worked: string;
  edition: number;
  featured?: boolean;
  showQuestion?: boolean;
}) {
  const [source, setSource] = useState<DOMRect | null>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const binding = useRef<HTMLDivElement>(null);
  const Ornament = ornaments[edition % ornaments.length];
  // Compact two-year ranges for the narrow foot of the binding.
  const spinePeriod = worked
    .replace(
      /([A-Z][a-z]{2}) 20(\d{2})–([A-Z][a-z]{2}) 20(\d{2})/,
      "$1 ’$2\n–$3 ’$4",
    )
    .replace(" · ", "\n");
  const jacket = (
    <div className={styles.jacket}>
      {worked && <span className={styles.coverDate}>{worked}</span>}
      <span className={styles.field}>{item.field}</span>
      {item.art ? (
        <div className={styles.plate}>
          <Image
            src={item.art}
            alt=""
            fill
            sizes="(min-width: 700px) 210px, 42vw"
          />
        </div>
      ) : (
        <div className={styles.stamp} aria-hidden="true">
          <Ornament strokeWidth={1.25} />
        </div>
      )}
      <span
        className={styles.coverTitle}
        data-long-word={
          (item.title.length >= 10 && !item.title.includes(" ")) || undefined
        }
      >
        {item.title}
      </span>
      <span className={styles.colophon}>{item.status}</span>
    </div>
  );

  const spine = (
    <div className={styles.spine}>
      <Ornament size={17} strokeWidth={1.3} aria-hidden="true" />
      <span className={styles.spineTitle}>{item.title}</span>
      {worked && <span className={styles.spineDate}>{spinePeriod}</span>}
    </div>
  );

  return (
    <article
      className={styles.slot}
      data-ink={edition % 6}
      data-display={featured ? "cover" : "spine"}
      data-long-title={item.title.length > 23 || undefined}
      id={
        item.href.startsWith("/creative/gravity#")
          ? "gravity-experiment"
          : undefined
      }
    >
      <Link
        className={styles.shelfEntry}
        href={item.href}
        prefetch={false}
        ref={trigger}
        title={showQuestion ? undefined : item.question}
        aria-label={`${item.question} Open ${item.title}. ${item.status}.${worked ? ` Worked on ${worked}.` : ""}`}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (
            !binding.current ||
            event.defaultPrevented ||
            event.metaKey ||
            event.ctrlKey ||
            event.altKey ||
            event.shiftKey ||
            event.button !== 0 ||
            typeof HTMLDialogElement === "undefined" ||
            !HTMLDialogElement.prototype.showModal
          )
            return;
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
          setSource(binding.current.getBoundingClientRect());
        }}
      >
        <div
          ref={binding}
          className={styles.book}
          data-picked-up={Boolean(source) || undefined}
          aria-hidden="true"
        >
          {featured ? jacket : spine}
        </div>
        {showQuestion && (
          <div className={styles.shelfCard}>
            <span className={styles.cardQuestion}>{item.question}</span>
            <span className={styles.cardCredit}>
              {item.title}
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </div>
        )}
      </Link>
      {source && (
        <BookReader
          item={item}
          pages={pages}
          cover={jacket}
          spine={spine}
          faceOut={featured}
          source={source}
          shelf={binding}
          onClose={() => {
            setSource(null);
            if (document.activeElement === document.body)
              trigger.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </article>
  );
}
