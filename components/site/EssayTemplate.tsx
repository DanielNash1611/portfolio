import type { ThinkingEntry } from "@/content/portfolio";
import EditorialEssayLayout, {
  type EditorialEssaySection,
} from "@/components/site/EditorialEssayLayout";

type EssayTemplateProps = {
  entry: ThinkingEntry;
};

export default function EssayTemplate({
  entry,
}: EssayTemplateProps): React.JSX.Element {
  const sections: EditorialEssaySection[] = entry.sections.map((section) => ({
    title: section.title,
    blocks: section.body.map((paragraph) => ({
      type: "paragraph" as const,
      text: paragraph,
    })),
  }));

  return (
    <EditorialEssayLayout
      eyebrow={entry.eyebrow}
      title={entry.title}
      readTime={entry.readTime}
      introParagraphs={[entry.summary]}
      tags={entry.tags}
      sections={sections}
    />
  );
}
