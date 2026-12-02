import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowDown } from "lucide-react";
import Container from "@/components/site/Container";
import {
  QueuePreview,
  WorkoutPreview,
} from "@/components/products/StudySamplePreviews";
import {
  independentStudies,
  independentStudyHref,
} from "@/content/independent-product-studies";
import styles from "./study.module.css";

type Props = { params: Promise<{ slug: string }> };

function studyForSlug(slug: string) {
  return independentStudies.find((study) => study.slug === slug) ?? notFound();
}

export function generateStaticParams() {
  return independentStudies.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = studyForSlug((await params).slug);
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: independentStudyHref(study.slug) },
  };
}

export default async function ProductStudyPage({ params }: Props) {
  const study = studyForSlug((await params).slug);
  return (
    <article className={styles.study}>
      <header className={styles.hero}>
        <Container className={styles.heroGrid}>
          <div className={styles.intro}>
            <Link className={styles.back} href="/products">
              <ArrowLeft size={16} aria-hidden="true" /> Products &amp;
              experiments
            </Link>
            <p className={styles.label}>
              {study.field} / {study.status}
            </p>
            <h1>{study.title}</h1>
            <p className={styles.question}>{study.question}</p>
            <p className={styles.summary}>{study.summary}</p>
          </div>
          <figure className={styles.workflow} aria-label={study.example.title}>
            <div className={styles.flowLine}>
              <span>Illustrative workflow</span>
              <span aria-hidden="true">01–03</span>
            </div>
            <figcaption>{study.example.title}</figcaption>
            <ol>
              {study.example.steps.map((step, index) => (
                <li key={step}>
                  <span aria-hidden="true">0{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </figure>
        </Container>
      </header>
      <Container className={styles.body}>
        <div className={styles.editorial}>
          <p className={styles.label}>Design notes</p>
          {study.sections.map((section) => (
            <section key={section.title} className={styles.chapter}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          {study.related && (
            <Link className={styles.related} href={study.related.href}>
              {study.related.label} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
        <div className={styles.aside}>
          {(study.image || study.preview) && (
            <p className={styles.label}>
              <ArrowDown size={15} aria-hidden="true" /> A closer look
            </p>
          )}
          {study.image && (
            <figure className={styles.capture}>
              <Image
                src={study.image.src}
                alt={study.image.alt}
                width={study.image.width}
                height={study.image.height}
                sizes="(max-width: 800px) 85vw, 440px"
              />
              <figcaption>{study.image.caption}</figcaption>
            </figure>
          )}
          {study.preview === "queue" && <QueuePreview />}
          {study.preview === "workout" && <WorkoutPreview />}
          <aside className={styles.boundary} aria-label="What this study shows">
            <h2>What this study shows</h2>
            <p>{study.boundary}</p>
          </aside>
        </div>
      </Container>
    </article>
  );
}
