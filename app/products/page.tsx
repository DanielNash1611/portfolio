import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import Container from "@/components/site/Container";
import { getBookPages } from "@/content/book-pages";
import LibraryNav from "@/components/products/LibraryNav";
import ProjectBook from "@/components/products/ProjectBook";
import { directorySections, featuredBooks } from "@/content/product-directory";
import styles from "./library.module.css";

export const metadata: Metadata = {
  title: "Products & experiments",
  description:
    "Explore Daniel Nash’s product studies, from independent builds and creative works to workplace and model-capability experiments.",
};

const faceOut = new Set([
  "/creative/tabletop-symphony",
  "/products/immunology-scout",
  "/products/music-notation-assistant",
]);
const questionCards = new Set([
  "/creative/gravity",
  "/creative/tabletop-symphony",
]);

export default function ProductsPage() {
  return (
    <div className={styles.library}>
      <LibraryNav current="products" />
      <header className={styles.hero}>
        <Container className={styles.heroInner}>
          <div className={styles.heading}>
            <h1>
              Products <em>&amp; experiments</em>
            </h1>
            <p className={styles.libraryIntro}>
              Tools, prototypes, and creative projects. Open a book to see how
              it works.
            </p>
            <a href="#browse">
              Browse the shelves <ArrowDown size={16} />
            </a>
          </div>
          <div className={styles.featured} aria-label="Featured studies">
            {featuredBooks.map((item, i) => (
              <ProjectBook
                item={item}
                pages={getBookPages(item)}
                worked=""
                key={item.href}
                edition={i + 2}
                featured={i === 0}
                showQuestion={questionCards.has(item.href)}
              />
            ))}
          </div>
        </Container>
      </header>
      <Container>
        <nav
          id="browse"
          aria-label="Product collections"
          className={styles.nav}
        >
          {directorySections.map((section) => (
            <a href={`#${section.id}`} key={section.id}>
              {section.title}
            </a>
          ))}
        </nav>
        <div className={styles.bays}>
          {directorySections.map((section, sectionIndex) => (
            <section
              key={section.id}
              id={section.id}
              className={styles.section}
              aria-labelledby={section.id + "-heading"}
            >
              <h2 id={section.id + "-heading"}>{section.title}</h2>
              <div className={styles.shelf}>
                {section.items.map((item, index) => (
                  <ProjectBook
                    item={item}
                    pages={getBookPages(item)}
                    worked=""
                    featured={faceOut.has(item.href)}
                    showQuestion={questionCards.has(item.href)}
                    edition={sectionIndex + index}
                    key={item.href}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
        <nav
          aria-label="Related collections"
          className={styles.relatedCollections}
        >
          <Link className={styles.workLink} href="/case-studies">
            Browse case studies <ArrowRight size={18} />
          </Link>
          <Link className={styles.workLink} href="/work">
            Explore enterprise product leadership <ArrowRight size={18} />
          </Link>
        </nav>
      </Container>
    </div>
  );
}
