import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/site/Container";
import PageHero from "@/components/site/PageHero";
import { creativeEntries, type CreativeEntry } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Creative",
  description:
    "Creative technology and music work that deepen Daniel Nash's product portfolio.",
};

const lead = creativeEntries.find(({ slug }) => slug === "tabletop-symphony")!;
const moreProjects = creativeEntries.filter(({ slug }) => slug !== lead.slug);

function CreativeProject({ entry }: { entry: CreativeEntry }) {
  return (
    <article className="border-t border-[color:var(--studio-line)] py-5">
      {entry.heroImage && (
        <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-lg border border-[color:var(--studio-line)] bg-[color:var(--studio-mist)]">
          <Image
            src={entry.heroImage}
            alt={entry.heroImageAlt ?? entry.title}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>
      )}
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[color:var(--studio-accent)]">
        {entry.eyebrow}
      </p>
      <h3 className="studio-display mt-2 text-2xl font-medium tracking-tight">
        {entry.title}
      </h3>
      <p className="mt-3 max-w-xl text-sm leading-6 text-[color:var(--studio-muted)]">
        {entry.description}
      </p>
      <Link
        href={entry.href}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[color:var(--studio-accent)] underline underline-offset-4"
      >
        Explore {entry.title} <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}

export default function CreativePage(): React.JSX.Element {
  return (
    <Container className="space-y-9 pb-20 pt-8 md:space-y-12 md:pb-28">
      <PageHero
        eyebrow="Creative"
        title="I make music people can step into"
        description="Original compositions and creative technology. This is where I experiment with how sound, interaction, and storytelling shape an experience."
      />

      <section
        aria-labelledby="creative-start"
        className="grid items-center gap-6 border-b border-[color:var(--studio-line)] pb-8 md:grid-cols-2 md:gap-12"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--studio-accent)]">
            Start here · {lead.eyebrow}
          </p>
          <h2
            id="creative-start"
            className="studio-display mt-2 text-3xl font-medium tracking-tight md:text-4xl"
          >
            {lead.title}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[color:var(--studio-muted)] md:text-base">
            {lead.summary}
          </p>
          <Link
            href={lead.href}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[color:var(--studio-accent)] underline underline-offset-4"
          >
            See how it works <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        {lead.heroImage && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[color:var(--studio-line)] bg-[color:var(--studio-mist)]">
            <Image
              src={lead.heroImage}
              alt={lead.heroImageAlt ?? lead.title}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 45vw, 100vw"
            />
          </div>
        )}
      </section>

      <details className="studio-disclosure">
        <summary>More creative projects and compositions</summary>
        <div className="studio-disclosure-content grid gap-x-10 lg:grid-cols-2">
          {moreProjects.map((entry) => (
            <CreativeProject key={entry.slug} entry={entry} />
          ))}
        </div>
      </details>
    </Container>
  );
}
