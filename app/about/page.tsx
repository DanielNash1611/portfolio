import type { Metadata } from "next";
import Portrait, { getPortrait } from "@/components/Portrait";
import AboutJourneyTimeline from "@/components/site/AboutJourneyTimeline";
import Container from "@/components/site/Container";
import ContentSection from "@/components/site/ContentSection";
import CTASection from "@/components/site/CTASection";
import PageHero from "@/components/site/PageHero";
import TestimonialsSection from "@/components/site/TestimonialsSection";
import { aboutContent, siteConfig } from "@/content/portfolio";
import { recommendationsHref } from "@/content/recommendations";
import { testimonials } from "@/data/testimonials";

const aboutPortrait = getPortrait("about-header");

export const metadata: Metadata = {
  title: "About",
  description:
    "About Daniel Nash, an AI product leader focused on measurable business impact, trusted adoption, responsible change, and AI that improves human work.",
};

export default function AboutPage(): React.JSX.Element {
  return (
    <Container className="space-y-7 pb-20 pt-8 md:space-y-9 md:pb-28">
      <PageHero
        eyebrow="About Daniel Nash"
        title="Product leader, builder, and composer."
        description="I turn hard problems into products people can use. My work spans commerce, enterprise AI, and the creative tools I build independently."
        actions={[
          { href: "/work", label: "See selected work" },
          { href: "/resume", label: "View résumé" },
        ]}
      />

      <h2 className="studio-display text-2xl font-medium tracking-tight md:text-3xl">
        Get to know my work
      </h2>
      <details
        className="studio-disclosure scroll-mt-24"
        suppressHydrationWarning
      >
        <summary>
          <span>The through-line: commerce, service, and enterprise AI</span>
        </summary>
        <div className="studio-disclosure-content space-y-8">
          <section className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
            <ContentSection
              title="The through-line"
              description="The domains change, but the product logic underneath is consistent."
            >
              <p className="text-base font-semibold leading-7 text-[color:var(--studio-ink)]">
                {aboutContent.title}
              </p>
              <p className="text-base leading-7 text-[color:var(--studio-muted)]">
                {aboutContent.summary}
              </p>
              {aboutContent.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-7 text-[color:var(--color-slate)]/72"
                >
                  {paragraph}
                </p>
              ))}
            </ContentSection>

            {aboutPortrait ? (
              <Portrait
                variant="about-header"
                portrait={aboutPortrait}
                className="!rounded-none border border-[color:var(--color-teal)]/18 shadow-[12px_14px_0_var(--studio-mist)]"
              />
            ) : null}
          </section>
        </div>
      </details>

      <details
        className="studio-disclosure scroll-mt-24"
        suppressHydrationWarning
      >
        <summary>
          <span>What I want AI to make better</span>
        </summary>
        <div className="studio-disclosure-content space-y-8">
          <section className="relative overflow-hidden border-y border-white/10 bg-[color:var(--color-slate)] px-6 py-9 text-[color:var(--color-cream)] md:px-8 md:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(157,183,217,0.17),_transparent_36%)]"
            />
            <div className="relative space-y-8">
              <div className="max-w-3xl space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[color:var(--color-tan)]">
                  {aboutContent.humanFlourishing.eyebrow}
                </p>
                <h2 className="studio-display text-balance text-3xl font-semibold tracking-tight md:text-5xl">
                  {aboutContent.humanFlourishing.title}
                </h2>
                <p className="text-base leading-7 text-[color:var(--color-cream)]/76 md:text-lg md:leading-8">
                  {aboutContent.humanFlourishing.description}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="border-t border-white/14 pt-5">
                  <h3 className="text-lg font-semibold">Professional focus</h3>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--color-cream)]/72 md:text-base">
                    {aboutContent.humanFlourishing.professional}
                  </p>
                </div>
                <div className="border-t border-white/14 pt-5">
                  <h3 className="text-lg font-semibold">
                    Personal exploration
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--color-cream)]/72 md:text-base">
                    {aboutContent.humanFlourishing.personal}
                  </p>
                </div>
              </div>

              <blockquote className="max-w-4xl border-l-2 border-[color:var(--color-orange)] pl-5 text-xl font-semibold leading-8 text-[color:var(--color-cream)] md:text-2xl md:leading-9">
                {aboutContent.humanFlourishing.manifesto}
              </blockquote>
            </div>
          </section>
        </div>
      </details>

      <details
        className="studio-disclosure scroll-mt-24"
        suppressHydrationWarning
      >
        <summary>
          <span>My path from music to product leadership</span>
        </summary>
        <div className="studio-disclosure-content space-y-8">
          <AboutJourneyTimeline
            eyebrow={aboutContent.timeline.eyebrow}
            title={aboutContent.timeline.title}
            description={aboutContent.timeline.description}
            items={aboutContent.timeline.items}
          />
        </div>
      </details>

      <details
        className="studio-disclosure scroll-mt-24"
        suppressHydrationWarning
      >
        <summary>
          <span>The principles I work by</span>
        </summary>
        <div className="studio-disclosure-content space-y-8">
          <ContentSection
            title="How I work"
            description="The operating principles that shape how I build, ship, and scale."
            tone="muted"
          >
            <ul className="space-y-4">
              {aboutContent.principles.map((principle) => (
                <li
                  key={principle}
                  className="border-l-2 border-[color:var(--color-orange)] bg-white/40 px-5 py-4 text-base leading-7 text-[color:var(--color-slate)]/72"
                >
                  {principle}
                </li>
              ))}
            </ul>
          </ContentSection>
        </div>
      </details>

      <details
        className="studio-disclosure scroll-mt-24"
        suppressHydrationWarning
      >
        <summary>
          <span>What colleagues say about working with me</span>
        </summary>
        <div className="studio-disclosure-content space-y-8">
          <TestimonialsSection
            id="recommendations"
            eyebrow="Recommendations"
            title="What leaders, engineers, and partners say about the work"
            description="Short excerpts pull out the strongest signal; tap any card to read the full recommendation and see how the person worked with me. LinkedIn recommendations link out for verification; direct recommendations are noted as such."
            testimonials={testimonials}
            footerLink={{
              href: recommendationsHref,
              label: "Browse recommendations by topic",
            }}
          />
        </div>
      </details>

      <CTASection
        title="If you're hiring for AI product leadership, let's talk"
        description="I'm most useful in conversations with hiring managers, recruiters, founders, and collaborators who need AI capability translated into practical products, workflows, and systems. If that sounds relevant, reach out on LinkedIn or through the contact form."
        primaryAction={{
          href: siteConfig.linkedinUrl,
          label: "Connect on LinkedIn",
          external: true,
        }}
        secondaryAction={{
          href: siteConfig.contactHref,
          label: "Send a message",
        }}
      />
    </Container>
  );
}
