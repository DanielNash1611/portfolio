// Presentation only. Keep the original conversation, evidence and API answer intact.
type AnswerBlock =
  | { kind: "paragraph" | "heading"; text: string }
  | { kind: "list"; items: string[]; start?: number };

const blockLabel =
  /^(?:(?:On this page|Elsewhere in the portfolio|From approved product evidence|From ResumeCustomizer evidence) [—–] [^:\n]{1,96}|For [^:\n]{1,82}, relevant page evidence):(?=\s|$)/;
const abbreviation =
  /(?:\b(?:[A-Za-z]\.){2,}|\b(?:Dr|Mr|Mrs|Ms|Jr|Sr|vs|etc)\.)["”’)]?$/;

function readableParagraphs(text: string) {
  if (text.length <= 270 || typeof Intl.Segmenter !== "function") return [text];

  const sentences: string[] = [];
  const segmenter = new Intl.Segmenter("en", { granularity: "sentence" });
  for (const { segment } of segmenter.segment(text)) {
    const last = sentences.at(-1);
    if (last && abbreviation.test(last.trimEnd()))
      sentences[sentences.length - 1] += segment;
    else sentences.push(segment);
  }
  if (sentences.length < 2) return [text];

  const paragraphs: string[] = [];
  let current = "";
  let offset = 0;
  for (const [index, sentence] of sentences.entries()) {
    current += sentence;
    offset += sentence.length;
    const next = sentences[index + 1];
    const remaining = text.length - offset;
    if (
      next &&
      remaining >= 55 &&
      (current.length >= 215 ||
        (current.length >= 105 && current.length + next.length > 260))
    ) {
      paragraphs.push(current.trim());
      current = "";
    }
  }
  if (current.trim()) paragraphs.push(current.trim());
  return paragraphs;
}

export function formatGuideAnswer(answer: string): AnswerBlock[] {
  const blocks: AnswerBlock[] = [];
  let activeList: Extract<AnswerBlock, { kind: "list" }> | undefined;

  for (const rawLine of answer.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) {
      activeList = undefined;
      continue;
    }

    const bullet = /^(?:[-*•]|([1-9]\d?)[.)])\s+(\S.*)$/.exec(line);
    if (bullet) {
      const start = bullet[1] ? Number(bullet[1]) : undefined;
      if (
        !activeList ||
        (activeList.start === undefined) !== (start === undefined) ||
        (start !== undefined &&
          start !== activeList.start! + activeList.items.length)
      ) {
        activeList = { kind: "list", items: [], start };
        blocks.push(activeList);
      }
      activeList.items.push(bullet[2]);
      continue;
    }

    activeList = undefined;
    const heading = /^#{1,4}\s+(.+)$/.exec(line);
    if (heading) {
      blocks.push({ kind: "heading", text: heading[1] });
      continue;
    }
    const label = blockLabel.exec(line)?.[0];
    if (label) blocks.push({ kind: "heading", text: label });
    const prose = label ? line.slice(label.length).trim() : line;
    if (prose)
      for (const text of readableParagraphs(prose))
        blocks.push({ kind: "paragraph", text });
  }
  return blocks;
}
