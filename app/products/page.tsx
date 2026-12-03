import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DisclosureHashScope from "@/components/site/DisclosureHashScope";
import { CatalogCards, CatalogFrame } from "@/components/products/Catalog";
import { directorySections, featuredBooks } from "@/content/product-directory";
import styles from "./library.module.css";

export const metadata: Metadata = {
  title: "Products & experiments",
  description:
    "Explore Daniel Nash’s product studies, from independent builds and creative works to workplace and model-capability experiments.",
};

export default function ProductsPage() {
  return (
    <CatalogFrame
      variant="products"
      title="Products & experiments"
      intro="Tools I’ve built, ideas I’ve tested, and what I learned along the way."
      browseLabel="Browse products"
    >
      <section
        className={styles.catalogFeatured}
        aria-labelledby="featured-products"
      >
        <h2 id="featured-products">Start here</h2>
        <CatalogCards items={featuredBooks} />
      </section>
      <DisclosureHashScope>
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
        <div className={styles.disclosureBays}>
          {directorySections.map((section) => (
            <details
              key={section.id}
              className="studio-disclosure"
              suppressHydrationWarning
            >
              <summary>
                <span>
                  {section.title}
                  <span className={styles.shelfCount}>
                    {section.items.length}{" "}
                    {section.items.length === 1 ? "project" : "projects"}
                  </span>
                </span>
              </summary>
              <div id={section.id} className="studio-disclosure-content">
                <CatalogCards items={section.items} />
              </div>
            </details>
          ))}
        </div>
      </DisclosureHashScope>
      <nav
        aria-label="Related collections"
        className={styles.relatedCollections}
      >
        <Link className={styles.workLink} href="/case-studies">
          Browse case studies <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link className={styles.workLink} href="/work">
          Explore enterprise product leadership{" "}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </nav>
    </CatalogFrame>
  );
}
