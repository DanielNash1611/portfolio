"use client";

import { usePathname } from "next/navigation";
import { usePortfolioAssistant } from "@/components/portfolio/PortfolioAssistantProvider";
import { resolvePageEndGuide } from "@/lib/portfolio-agent/page-end-guide";
import Container from "@/components/site/Container";
import HomePortfolioGuide from "./HomePortfolioGuide";

export default function PageEndPortfolioGuide() {
  const pathname = usePathname();
  const assistant = usePortfolioAssistant();
  const guide = resolvePageEndGuide(pathname, assistant?.catalog ?? []);
  if (!guide) return null;

  return (
    <Container
      id={`portfolio-guide-${guide.surface.slug}`}
      className="scroll-mt-24 pb-12 pt-8 md:pb-20 md:pt-14"
    >
      <HomePortfolioGuide
        key={guide.surface.href}
        page={guide.surface}
        questions={guide.questions}
      />
    </Container>
  );
}
