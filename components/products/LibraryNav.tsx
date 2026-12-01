import Link from "next/link";
import Container from "@/components/site/Container";
import styles from "@/app/products/library.module.css";

export default function LibraryNav({
  current,
}: {
  current: "products" | "case-studies";
}) {
  return (
    <Container>
      <nav className={styles.libraryNav} aria-label="Portfolio bookshelves">
        <Link
          href="/products"
          aria-current={current === "products" ? "page" : undefined}
        >
          Products &amp; experiments
        </Link>
        <Link
          href="/case-studies"
          aria-current={current === "case-studies" ? "page" : undefined}
        >
          Case studies
        </Link>
      </nav>
    </Container>
  );
}
