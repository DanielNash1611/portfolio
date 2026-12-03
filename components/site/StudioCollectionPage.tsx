import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Container from "@/components/site/Container";
import MediaFrame from "@/components/site/MediaFrame";
import type { Metric } from "@/content/portfolio";

export type StudioCollectionEntry = {
  slug: string;
  href: string;
  title: string;
  eyebrow: string;
  meta: string;
  description: string;
  image: string;
  imageAlt: string;
  metrics: Metric[];
  featured?: {
    title: string;
    takeaway: string;
  };
};

type StudioCollectionPageProps = {
  title: string;
  description: string;
  entries: StudioCollectionEntry[];
};

function CaseRow({ entry }: { entry: StudioCollectionEntry }) {
  const title = entry.featured?.title ?? entry.title;
  return (
    <article className="border-t border-[color:var(--studio-rule)] py-5 md:py-6">
      <h3 className="studio-display text-[clamp(1.2rem,3vw,1.6rem)] font-semibold leading-tight tracking-[-0.04em]">
        <Link
          href={entry.href}
          className="flex min-h-11 items-center justify-between gap-3 hover:underline"
        >
          <span>{title}</span>
          <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" />
        </Link>
      </h3>
      {entry.featured ? (
        <p className="mt-1 max-w-[58ch] text-sm leading-relaxed text-[color:var(--studio-muted)] md:text-base">
          {entry.featured.takeaway}
        </p>
      ) : null}
      <details className="studio-disclosure mt-3">
        <summary>
          See the evidence<span className="sr-only">: {title}</span>
        </summary>
        <div className="studio-disclosure-content grid items-start gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(12rem,0.6fr)] md:gap-7">
          <div>
            <p className="text-xs font-semibold text-[color:var(--studio-accent)]">
              {entry.eyebrow} · {entry.meta}
            </p>
            <p className="mt-3 max-w-prose text-sm leading-relaxed">
              {entry.description}
            </p>
            {entry.metrics.length > 0 && (
              <dl className="mt-4 grid gap-3">
                {entry.metrics.slice(0, 2).map(({ label, value, detail }) => (
                  <div key={label}>
                    <dt className="text-xs font-semibold text-[color:var(--studio-muted)]">
                      {label}
                    </dt>
                    <dd className="studio-display text-lg font-semibold">
                      {value}
                    </dd>
                    {detail && (
                      <dd className="text-sm text-[color:var(--studio-muted)]">
                        {detail}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            )}
            <Link
              href={entry.href}
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4"
            >
              Read the full case <span className="sr-only">: {title}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <MediaFrame
            src={entry.image}
            alt={entry.imageAlt}
            fallbackTitle={entry.title}
            sizes="(min-width: 768px) 30vw, 100vw"
            className="aspect-[16/10] rounded-xl border border-[color:var(--studio-rule)] bg-white"
            imageClassName="object-cover"
          />
        </div>
      </details>
    </article>
  );
}

export default function StudioCollectionPage({
  title,
  description,
  entries,
}: StudioCollectionPageProps): React.JSX.Element {
  const featured = entries.filter((entry) => entry.featured);
  const remaining = entries.filter((entry) => !entry.featured);
  return (
    <div className="pb-16 md:pb-24">
      <header className="border-b border-[color:var(--studio-rule)] bg-[image:var(--studio-glass-surface)]">
        <Container className="py-10 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[color:var(--studio-accent)]">
            Selected case studies
          </p>
          <h1 className="studio-display mt-3 text-balance text-[clamp(2.65rem,6.8vw,5.75rem)] font-medium leading-[0.99] tracking-[-0.06em]">
            {title}
          </h1>
          <p className="mt-4 max-w-[43ch] text-pretty text-base leading-relaxed text-[color:var(--studio-muted)] md:text-lg">
            {description}
          </p>
          <a
            href="#selected"
            className="studio-button mt-5 inline-flex items-center gap-2 bg-[color:var(--studio-ink)] px-4 text-sm font-semibold text-[color:var(--studio-paper)]"
          >
            Browse selected cases <ArrowDown size={16} aria-hidden="true" />
          </a>
        </Container>
      </header>
      <Container id="selected" className="scroll-mt-24 pt-9 md:pt-12">
        <h2 className="studio-display mb-4 text-2xl font-medium tracking-[-0.04em] md:text-3xl">
          Start with these
        </h2>
        {featured.map((entry) => (
          <CaseRow key={entry.slug} entry={entry} />
        ))}
        {remaining.length > 0 && (
          <details className="studio-disclosure my-4">
            <summary>Browse the other cases ({remaining.length})</summary>
            <div className="studio-disclosure-content">
              {remaining.map((entry) => (
                <CaseRow key={entry.slug} entry={entry} />
              ))}
            </div>
          </details>
        )}
        <Link
          href="/case-studies"
          className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4"
        >
          Browse the case study bookshelf{" "}
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </Container>
    </div>
  );
}
