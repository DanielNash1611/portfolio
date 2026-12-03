import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/site/Container";
import DisclosureHashScope from "@/components/site/DisclosureHashScope";
import LibraryNav from "@/components/products/LibraryNav";
import ProjectBook from "@/components/products/ProjectBook";
import { strategyBooks, leadershipBooks } from "./collections";
import type { StudyBook } from "@/content/book-pages";
import shelf from "@/app/products/library.module.css";
import styles from "./index.module.css";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Read case studies about product decisions, research, and measured outcomes.",
};

function Books({
  books,
  featured = false,
}: {
  books: StudyBook[];
  featured?: boolean;
}) {
  return books.map(({ item, pages, worked }, index) => (
    <ProjectBook
      key={item.href}
      item={item}
      pages={pages}
      worked={worked}
      edition={index + 1}
      featured={index === 0}
      showQuestion={featured && index === 0}
    />
  ));
}

export default function CaseStudiesPage() {
  return (
    <div className={shelf.library}>
      <LibraryNav current="case-studies" />
      <header className={shelf.hero}>
        <Container className={styles.readingRoom}>
          <div className={shelf.heading}>
            <h1>
              Case <em>studies</em>
            </h1>
            <p className={shelf.libraryIntro}>
              How I made product decisions, what informed them, and what
              happened afterward.
            </p>
          </div>
          <div
            className={`${shelf.shelf} ${styles.caseShelf}`}
            aria-label="Case study bookshelf"
          >
            <Books books={leadershipBooks.slice(0, 2)} featured />
          </div>
        </Container>
      </header>
      <Container className={shelf.caseDirectory}>
        <DisclosureHashScope className={shelf.disclosureBays}>
          <details className="studio-disclosure" suppressHydrationWarning>
            <summary>More product leadership cases</summary>
            <div className="studio-disclosure-content" id="product-leadership">
              <div className={shelf.shelf}>
                <Books books={leadershipBooks.slice(2)} />
              </div>
            </div>
          </details>
          <details className="studio-disclosure" suppressHydrationWarning>
            <summary>Strategy &amp; discovery</summary>
            <div
              className="studio-disclosure-content"
              id="strategy-and-discovery"
            >
              <div className={shelf.shelf}>
                <Books books={strategyBooks} />
              </div>
            </div>
          </details>
          <details className="studio-disclosure" suppressHydrationWarning>
            <summary>Study index</summary>
            <div
              className={`studio-disclosure-content ${styles.catalog}`}
              id="study-index"
            >
              <ul>
                {[...leadershipBooks, ...strategyBooks].map(
                  ({ item, indexText }) => (
                    <li key={item.href}>
                      <Link href={item.href}>
                        <span className={styles.title}>{item.title}</span>
                        <span>{indexText}</span>
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </details>
        </DisclosureHashScope>
        <Link href="/products" className={shelf.workLink}>
          Browse products &amp; experiments <ArrowUpRight size={16} />
        </Link>
      </Container>
    </div>
  );
}
