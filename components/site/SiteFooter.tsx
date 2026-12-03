"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/site/Container";
import { siteConfig } from "@/content/portfolio";

export default function SiteFooter(): React.JSX.Element {
  const pathname = usePathname();
  const isFieldGuide =
    pathname.startsWith("/product-system/") &&
    pathname !== "/product-system/playbook";
  if (isFieldGuide) {
    return (
      <footer className="border-t border-[#142733]/15 bg-[#ece7de] text-[#142733]">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-6 pb-20 text-xs">
          <p>
            Daniel Nash <span className="text-[#57645f]">· Portfolio</span>
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-[#924830]"
          >
            Back to portfolio <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </Container>
      </footer>
    );
  }
  return (
    <footer className="border-t border-[color:var(--studio-rule)] bg-[color:var(--studio-mist)] text-[color:var(--studio-ink)]">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 border-b border-[color:var(--studio-rule)] pb-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(420px,0.65fr)] lg:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[color:var(--studio-accent)]">
              Build what matters
            </p>
            <p className="mt-4 max-w-[16ch] studio-display text-4xl leading-[0.98] tracking-[-0.045em] md:text-6xl">
              Systems thinking, human outcomes, and the craft to make it real.
            </p>
          </div>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between border-t border-[color:var(--studio-rule)] py-4 text-sm font-bold uppercase tracking-[0.13em] transition hover:border-[color:var(--studio-accent)] hover:text-[color:var(--studio-accent)]"
          >
            Start a conversation
            <ArrowUpRight
              className="h-5 w-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="grid gap-10 pt-8 md:grid-cols-[1.35fr_0.8fr_0.8fr]">
          <div>
            <p className="studio-display text-xl">Daniel Nash</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-[color:var(--studio-muted)]">
              AI product leader, builder, and composer focused on measurable
              value, trusted adoption, and better human work.
            </p>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[color:var(--studio-muted)]">
              Navigate
            </p>
            <nav className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2 text-sm text-[color:var(--studio-muted)]">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit hover:text-[color:var(--studio-ink)] hover:underline"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/recommendations"
                className="w-fit hover:text-[color:var(--studio-ink)] hover:underline"
              >
                Recommendations
              </Link>
            </nav>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[color:var(--studio-muted)]">
              Elsewhere
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2 text-sm text-[color:var(--studio-muted)]">
              <Link href={siteConfig.contactHref}>Contact</Link>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href={siteConfig.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Spotify
              </a>
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--studio-muted)]">
          Built with Codex · Designed as an evolving studio
        </p>
      </Container>
    </footer>
  );
}
