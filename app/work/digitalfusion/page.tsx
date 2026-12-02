import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  digitalFusion as study,
  digitalFusionOutcome,
} from "@/content/projects/digitalfusion";
import FrameCalculator from "./FrameCalculator";
import styles from "./digitalfusion.module.css";

export const metadata: Metadata = {
  title: `DigitalFusion: ${study.title}`,
  description: study.description,
  alternates: { canonical: study.href },
  openGraph: {
    type: "article",
    title: study.title,
    description: study.description,
    url: study.href,
  },
};

const example = [
  [
    "Shopify",
    "The artist places the order",
    "Two 12 × 16 in prints of Tide Study, with the print specifications included.",
  ],
  [
    "Zapier",
    "The order creates a card",
    "The print title, size, and quantity go to the production board.",
  ],
  [
    "Trello",
    "The print team can start",
    "The production card arrives where the team already manages its work.",
  ],
];

export default function DigitalFusionPage() {
  return (
    <article className={styles.caseStudy}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <Link className={styles.textLink} href="/case-studies">
            ← Case studies
          </Link>
          <p className={styles.eyebrow}>DigitalFusion · 2017–2020</p>
          <h1>{study.title}</h1>
          <p>
            I built a way for artists to submit print orders themselves, so our
            production team could start without days of back-and-forth.
          </p>
          <a className={styles.textLink} href="#ordering">
            Follow an order <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
        <figure className={styles.heroArt}>
          <Image
            src={study.heroImage}
            alt={study.heroImageAlt}
            width={1120}
            height={820}
            sizes="(max-width: 740px) 100vw, 52vw"
            priority
            unoptimized
          />
        </figure>
      </header>

      <div className={styles.study}>
        <section id="ordering" aria-labelledby="ordering-heading">
          <p className={styles.eyebrow}>01 / Ordering</p>
          <h2 id="ordering-heading">
            Take the conversation out of the critical path
          </h2>
          <p className={styles.intro}>
            {study.context[0]} {study.problem[0]}
          </p>
          <p className={styles.intro}>
            {study.execution[0] && typeof study.execution[0] !== "string"
              ? study.execution[0].body
              : ""}
          </p>
          <figure className={styles.workflow}>
            <figcaption>
              From storefront to print floor{" "}
              <span>Reconstruction · fictional order</span>
            </figcaption>
            <ol>
              {example.map(([tool, title, detail], index) => (
                <li key={tool}>
                  <p>{tool}</p>
                  <h3>{title}</h3>
                  <div>{detail}</div>
                  {index !== example.length - 1 && (
                    <ArrowRight aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </figure>
          <aside className={styles.outcome} aria-label="Business outcome">
            <p className={styles.eyebrow}>Business outcome</p>
            <p>{digitalFusionOutcome}</p>
            <small>
              My firsthand account of the workflow’s contribution, not a claim
              that it drove the turnaround on its own.
            </small>
          </aside>
        </section>

        <section id="handoffs" aria-labelledby="handoffs-heading">
          <p className={styles.eyebrow}>02 / Internal handoffs</p>
          <h2 id="handoffs-heading">
            Give the next team a queue it can act on
          </h2>
          <p className={styles.intro}>
            An order arriving was only the first handoff. I set up Trello
            workflows across departments to guide work from intake to
            completion. After delivery, staff could filter the board to see
            which jobs still needed an invoice. For recurring exceptions, I
            started adding onboarding guidance so the next person wouldn’t have
            to ask the same question again.
          </p>
          <ol className={styles.handoffs} aria-label="Example billing handoff">
            <li>
              <span>01</span> Job delivered
            </li>
            <li>
              <span>02</span> Visible in the invoice queue
            </li>
            <li>
              <span>03</span> Billing takes it from there
            </li>
          </ol>
        </section>

        <section id="frame-calculator" aria-labelledby="frame-heading">
          <p className={styles.eyebrow}>03 / Custom framing</p>
          <h2 id="frame-heading">
            Quote the frame without starting from scratch
          </h2>
          <p className={styles.intro}>
            I built a spreadsheet to model which costs changed with the size and
            materials of a frame. The 2019 calculator survives as both an Excel
            workbook and a Google Sheet. Moulding was priced by the foot; mat
            board, backing, and acrylic depended on area. The original also
            modeled labor, waste, and bulk buying.
          </p>
          <p className={styles.intro}>
            This reconstruction shows how dimensions and materials change the
            quote, using a fictional print and sample rates.
          </p>
          <FrameCalculator />
        </section>

        <footer className={styles.next}>
          <Link className={styles.textLink} href="/case-studies">
            Browse more case studies <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </article>
  );
}
