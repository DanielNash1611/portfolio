import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Container from "@/components/site/Container";
import type { StudyBook, StudyImage } from "@/content/book-pages";
import styles from "./written-study.module.css";

function Exhibit({
  image,
  priority = false,
}: {
  image: StudyImage;
  priority?: boolean;
}) {
  return (
    <figure className={styles.exhibit}>
      <Image
        alt={image.alt}
        src={image.src}
        width={image.width}
        height={image.height}
        sizes="(max-width: 760px) 100vw, 46vw"
        priority={priority}
      />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}

export default function WrittenPortfolioStudy({ study }: { study: StudyBook }) {
  const { item, pages, worked } = study;
  return (
    <article className={styles.page}>
      <header className={styles.hero}>
        <Container className={styles.shell}>
          <Link href="/case-studies" className={styles.back}>
            <ArrowLeft size={16} aria-hidden="true" /> Case studies
          </Link>
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.kicker}>
                {item.field} · {worked}
              </p>
              <h1>{item.title}</h1>
              <p className={styles.summary}>{item.description}</p>
              <span className={styles.status}>{item.status}</span>
            </div>
            {pages[0]?.image && <Exhibit image={pages[0].image} priority />}
          </div>
        </Container>
      </header>
      <Container className={styles.body}>
        {pages.map((page, idx) => (
          <section
            key={page.title}
            aria-labelledby={`study-chapter-${idx}`}
            className={styles.chapter}
          >
            <div>
              <p className={styles.kicker}>0{idx + 1}</p>
              <h2 id={`study-chapter-${idx}`}>{page.title}</h2>
            </div>
            <div className={styles.chapterText}>
              {page.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {idx > 0 && page.image && <Exhibit image={page.image} />}
              {page.links?.map((link) => (
                <Link
                  className={styles.inline}
                  href={link.href}
                  key={link.href}
                >
                  {link.label} <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </Container>
    </article>
  );
}
