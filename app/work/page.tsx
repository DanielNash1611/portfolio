import type { Metadata } from "next";
import StudioCollectionPage from "@/components/site/StudioCollectionPage";
import { workEntries } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected case studies covering real-world AI systems, platform thinking, workflow modernization, and measurable business impact.",
};

const highlights: Record<string, { title: string; takeaway: string }> = {
  "contact-center-roadmap": {
    title: "Contact center roadmap",
    takeaway: "I aligned business and technology leaders on what to fix first.",
  },
  "checkout-redesign": {
    title: "Checkout redesign",
    takeaway:
      "A faster checkout with higher conversion in a post-launch A/B test.",
  },
  "chatgpt-enterprise": {
    title: "ChatGPT Enterprise",
    takeaway:
      "A controlled frontline pilot informed expansion to about 1,000 licensed users.",
  },
};
const featuredOrder = Object.keys(highlights);
const entryOrder = (slug: string) => {
  const index = featuredOrder.indexOf(slug);
  return index === -1 ? featuredOrder.length : index;
};

export default function WorkPage(): React.JSX.Element {
  return (
    <StudioCollectionPage
      title="How I lead product work."
      description="A few examples of setting direction, improving a customer experience, and scaling AI that proved useful."
      entries={[...workEntries]
        .sort((a, b) => entryOrder(a.slug) - entryOrder(b.slug))
        .map((entry) => ({
          slug: entry.slug,
          href: entry.href,
          title: entry.title,
          eyebrow: entry.eyebrow,
          meta: `${entry.company} · ${entry.timeframe}`,
          description: entry.description,
          image: entry.heroImage,
          imageAlt: entry.heroImageAlt,
          metrics: entry.featuredMetrics,
          featured: highlights[entry.slug],
        }))}
    />
  );
}
