import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import DisclosureHashScope from "@/components/site/DisclosureHashScope";
import { CatalogCards, CatalogFrame } from "@/components/products/Catalog";
import { strategyBooks, leadershipBooks } from "./collections";
import styles from "@/app/products/library.module.css";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Read case studies about product decisions, research, and measured outcomes.",
};

const groups = [
  {
    id: "product-leadership",
    title: "More product leadership cases",
    studies: leadershipBooks.slice(2),
  },
  {
    id: "strategy-and-discovery",
    title: "Strategy & discovery",
    studies: strategyBooks,
  },
  {
    id: "study-index",
    title: "Study index",
    studies: [...leadershipBooks, ...strategyBooks],
  },
];

export default function CaseStudiesPage() {
  return (
    <CatalogFrame
      variant="case-studies"
      title="Case studies"
      intro="How I made product decisions, what informed them, and what happened afterward."
      browseLabel="Browse cases"
    >
      <section
        className={styles.catalogFeatured}
        aria-labelledby="featured-cases"
      >
        <h2 id="featured-cases">Start here</h2>
        <CatalogCards
          items={leadershipBooks.slice(0, 2).map(({ item }) => item)}
        />
      </section>
      <div id="browse" className={styles.catalogBrowse}>
        <h2>Explore more cases</h2>
        <DisclosureHashScope className={styles.disclosureBays}>
          {groups.map(({ id, title, studies }) => (
            <details
              className="studio-disclosure"
              key={id}
              suppressHydrationWarning
            >
              <summary>
                <span>
                  {title}
                  <span className={styles.shelfCount}>
                    {studies.length} cases
                  </span>
                </span>
              </summary>
              <div className="studio-disclosure-content" id={id}>
                <CatalogCards items={studies.map(({ item }) => item)} />
              </div>
            </details>
          ))}
        </DisclosureHashScope>
      </div>
      <nav
        aria-label="Related collections"
        className={styles.relatedCollections}
      >
        <Link href="/products" className={styles.workLink}>
          Browse products &amp; experiments{" "}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </nav>
    </CatalogFrame>
  );
}
