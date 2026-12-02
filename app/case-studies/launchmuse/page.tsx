import type { Metadata } from "next";
import WrittenPortfolioStudy from "@/components/case-studies/WrittenPortfolioStudy";
import { launchMuseScope as study } from "@/content/projects/launchmuse-scope";

export const metadata: Metadata = {
  title: study.item.title,
  description: study.item.description,
  alternates: { canonical: study.item.href },
};

export default function LaunchMuseCaseStudyPage() {
  return <WrittenPortfolioStudy study={study} />;
}
