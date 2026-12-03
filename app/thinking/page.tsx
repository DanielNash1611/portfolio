import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Container from "@/components/site/Container";
import EssayCard from "@/components/site/EssayCard";
import PageHero from "@/components/site/PageHero";
import { thinkingEntries } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Thinking",
  description:
    "Essays by Daniel Nash on AI product leadership, measurable impact, responsible adoption, human flourishing, and systems thinking.",
};

const lead = thinkingEntries.find(({ slug }) => slug === "product-philosophy")!;
const moreEssays = thinkingEntries.filter(({ slug }) => slug !== lead.slug);

export default function ThinkingPage(): React.JSX.Element {
  return (
    <Container className="space-y-9 pb-20 pt-8 md:space-y-12 md:pb-28">
      <PageHero
        eyebrow="Thinking"
        title="How I think about building products"
        description="Essays on making better decisions, putting AI to useful work, and keeping people in view."
      />

      <section
        aria-labelledby="thinking-start"
        className="border-b border-[color:var(--studio-line)] pb-6"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--studio-accent)]">
          Start here · {lead.readTime}
        </p>
        <h2
          id="thinking-start"
          className="studio-display mt-2 text-3xl font-medium tracking-tight md:text-4xl"
        >
          {lead.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[color:var(--studio-muted)] md:text-base">
          {lead.summary}
        </p>
        <Link
          href={lead.href}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[color:var(--studio-accent)] underline underline-offset-4"
        >
          Read the essay <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </section>

      <details className="studio-disclosure">
        <summary>Explore the Product Operating System</summary>
        <div className="studio-disclosure-content">
          <Link
            href="/product-system"
            className="group grid overflow-hidden rounded-xl border border-[color:var(--studio-line)] bg-[image:var(--studio-glass-surface)] text-[color:var(--studio-ink)] md:grid-cols-2"
          >
            <div className="p-5 md:p-8">
              <p className="max-w-md text-sm leading-7 text-[color:var(--studio-muted)]">
                How ideas become products through a living definition, shared
                context, and evidence. Find the starting point for your role.
              </p>
              <span className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">
                Open the field guide <ArrowRight size={16} aria-hidden="true" />
              </span>
            </div>
            <div className="relative min-h-[160px]">
              <Image
                src="/images/product-system/iterative-paper-study.webp"
                alt="Paper studies evolving from loose forms into a deliberate structure."
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Link>
        </div>
      </details>

      <details className="studio-disclosure">
        <summary>More essays on AI strategy and adoption</summary>
        <div className="studio-disclosure-content grid gap-x-12 gap-y-6 lg:grid-cols-2">
          {moreEssays.map((entry) => (
            <EssayCard key={entry.slug} entry={entry} />
          ))}
        </div>
      </details>
    </Container>
  );
}
