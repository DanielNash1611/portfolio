import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/site/Container";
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
            <p className={styles.intro}>
              How I made product decisions, what informed them, and what
              happened afterward.
            </p>
          </div>
          <div
            className={`${shelf.shelf} ${styles.caseShelf}`}
            aria-label="Case study bookshelf"
          >
            <Books books={leadershipBooks} featured />
          </div>
        </Container>
      </header>
      <Container>
        <div className={shelf.bays}>
          <section
            className={shelf.section}
            aria-label="Strategy and discovery"
          >
            <h2>Strategy &amp; discovery</h2>
            <div className={shelf.shelf}>
              <Books books={strategyBooks} />
            </div>
          </section>
        </div>
      </Container>
      <Container className={styles.catalog}>
        <h2>Study index</h2>
        <ul>
          {[...leadershipBooks, ...strategyBooks].map(({ item, indexText }) => (
            <li key={item.href}>
              <Link href={item.href}>
                <span className={styles.title}>{item.title}</span>
                <span>{indexText}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/products" className={shelf.workLink}>
          Browse products &amp; experiments <ArrowUpRight size={16} />
        </Link>
      </Container>
    </div>
  );
}
