import type { Metadata } from "next";
import WrittenPortfolioStudy from "@/components/case-studies/WrittenPortfolioStudy";
import { crestaCoaching as study } from "@/content/projects/cresta-coaching";

export const metadata: Metadata = {
  title: study.item.title,
  description: study.item.description,
  alternates: { canonical: study.item.href },
};

export default function CrestaCaseStudyPage() {
  return <WrittenPortfolioStudy study={study} />;
}
