import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Container from "@/components/site/Container";
import type { DirectoryItem } from "@/content/product-directory";
import styles from "@/app/products/library.module.css";

const cardCopy: Record<string, string> = {
  "From artist order to print production":
    "Give artists control of their order details and send them straight to production.",
  "Establishing product management in the Contact Center":
    "A shared roadmap in weeks and a planning practice the next PM could use.",
  "From discovery to credible AI prototypes":
    "Three enterprise AI prototypes informed by discovery at Zimmer Biomet.",
  "From AI experiments to platform foundations":
    "How testing a customer-facing AI prototype informed a platform strategy.",
  "Cresta coaching rollout":
    "Help managers coach from real conversations instead of relying on notes alone.",
  "Scoping the LaunchMuse MVP":
    "Start with one artist release and one six-week campaign.",
  "Gravity × Astra":
    "Explore musical worlds and play 3D instruments with simpler gestures.",
  Farraginous:
    "A composition about mixed identity, shaped by tuning and biometric signals.",
  "Selected compositions":
    "Recordings and performance pieces from my work as a composer.",
  "Chompers Together": "A shared queue for listening to Chompers in order.",
  "The Book of Mormon: Original Reader":
    "Switch between historical paragraphs and modern verses without losing your place.",
  "FORM/12": "A training plan and the checklist for today’s workout.",
  "IEP Compass": "A demo pairing an assignment with an approved accommodation.",
  EchoSteps: "Teacher-reviewed instructions, one classroom step at a time.",
  "Root & Record":
    "Compare Chinese-language family records with transcriptions and translations.",
  "LDS Exegesis Evaluation Assistant":
    "A ChatGPT plugin for checking scripture interpretations against sources.",
  "Immiatrics Website":
    "A research website that gives prospective collaborators a clear next step.",
  "Temple Stories": "Browse temples and discover the stories behind them.",
  "Temple Ride": "Offer seats, join a ride, or get on the waitlist.",
  "Temple Trip Scavenger Hunt":
    "A photo hunt that turns a group activity into a private keepsake.",
  "Portfolio AI": "Ask about the work or compare it with a job description.",
  "Daniel Analytics":
    "A first-party dashboard that separates visits from meaningful actions.",
  "Personal PM Agent":
    "A Zimmer Biomet plugin for product briefs, planning, and narrated demos.",
  ScoreThread:
    "Score annotations and a pitch checker for hands-on transcription.",
  "Just Because I Feel Good":
    "Movement becomes pencil outlines and drifting watercolor trails.",
  "Shadow Casters: Lantern Stage":
    "Make a hand shadow to summon a creature from the book.",
  "Music of Daniel Nash":
    "Recordings, scores, and notes, with playback that follows you.",
  "Checkout redesign":
    "A faster checkout with conversion lift validated after launch.",
  "Contact Center ChatGPT pilot":
    "A controlled pilot that helped inform the decision to expand ChatGPT.",
  "Jira Product Discovery adoption":
    "A shared way to prioritize and plan across product, business, and technology.",
  "Scaling ChatGPT across the organization":
    "From a focused pilot to grassroots champions and enterprise adoption.",
  "AI Career Operating System":
    "Find evidence for a role and turn it into a tailored résumé.",
  LaunchMuse: "Turn the story behind a song into a release campaign.",
  "Immunology Scout": "Trace research connections back to supporting evidence.",
  "OMS ChatGPT App":
    "Look up an order and review a cancellation in one conversation.",
  "Tabletop Symphony":
    "Shape the music during a tabletop session without losing focus on play.",
  Gravity: "Explore an interactive concert piece from the cellist’s seat.",
  "Jumping on Coals": "Play through the world of an album.",
  DigitalFusion:
    "Turn artists’ production orders into work the team can act on.",
};

export function CatalogFrame({
  variant,
  title,
  intro,
  browseLabel,
  children,
}: {
  variant: "products" | "case-studies";
  title: string;
  intro: string;
  browseLabel: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.catalog} data-catalog={variant}>
      <div
        className={styles.catalogArt}
        data-catalog-hero={variant}
        aria-hidden="true"
      >
        <div className={styles.catalogLens} />
      </div>
      <Container>
        <nav className={styles.libraryNav} aria-label="Portfolio collections">
          <Link
            href="/products"
            aria-current={variant === "products" ? "page" : undefined}
          >
            Products &amp; experiments
          </Link>
          <Link
            href="/case-studies"
            aria-current={variant === "case-studies" ? "page" : undefined}
          >
            Case studies
          </Link>
        </nav>
        <header className={styles.catalogHero}>
          <p>
            {variant === "products"
              ? "The product studio"
              : "The work behind the outcomes"}
          </p>
          <h1>{title}</h1>
          <div>{intro}</div>
          <a href="#browse" className={styles.catalogJump}>
            {browseLabel} <ArrowDown size={16} aria-hidden="true" />
          </a>
        </header>
      </Container>
      <div className={styles.catalogBody}>
        <Container>{children}</Container>
      </div>
    </div>
  );
}

export function CatalogCards({ items }: { items: readonly DirectoryItem[] }) {
  return (
    <ul className={styles.catalogGrid}>
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className={styles.catalogCard}
            data-catalog-card={item.href}
          >
            {item.art ? (
              <div className={styles.catalogCardArt}>
                <Image
                  src={item.art}
                  alt=""
                  fill
                  sizes="(max-width: 580px) 90vw, (max-width: 1000px) 45vw, 420px"
                />
              </div>
            ) : (
              <div
                className={styles.catalogCardArt}
                data-placeholder=""
                aria-hidden="true"
              />
            )}
            <div className={styles.catalogCardText}>
              <h3>{item.title}</h3>
              <ArrowUpRight size={17} aria-hidden="true" />
              <p>{cardCopy[item.title] ?? item.description}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
