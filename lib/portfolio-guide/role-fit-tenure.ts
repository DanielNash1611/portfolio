import type { ExperienceWindow } from "./role-fit-types";

const quantities = "one|two|three|four|five|six|seven|eight|nine|ten";
const quantity = `(?:[0-9]{1,2}(?:\\.[0-9]{1,2})?|${quantities})`;
const duration = new RegExp(
  `\\b(${quantity})\\s*(?:\\+\\s*|[-–—]\\s*${quantity}\\s*|to\\s+${quantity}\\s+)?(years?|yrs?\\.?|months?|mos\\.?)(?![a-z])`,
  "gi",
);
const wordNumber = quantities.split("|");

export function requestedTenure(quote: string): number | null {
  // A recency window is not a minimum experience duration. Multiple durations
  // must be split into separate requirements by extraction, never guessed.
  const matches = [...quote.matchAll(duration)].filter(
    ({ index }) =>
      !/\b(?:last|past|next|within|preceding)\s+(?:the\s+)?$/i.test(
        quote.slice(0, index),
      ),
  );
  if (matches.length !== 1) return null;
  const [, value, unit] = matches[0];
  const amount = Number(value) || wordNumber.indexOf(value.toLowerCase()) + 1;
  if (amount < 1) return null;
  return Math.ceil(amount * (/^y/i.test(unit) ? 12 : 1));
}

export function canCountTenure(quote: string): boolean {
  // The v1 counter handles minimum aggregate scope, not recency, uninterrupted
  // service, upper bounds, or two duration thresholds in the same row.
  return (
    [...quote.matchAll(duration)].length === 1 &&
    !/\b(?:continuous|consecutive|uninterrupted|at most|up to|no more than|full[ -]time equivalent)\b/i.test(
      quote,
    )
  );
}

export function mentionsDuration(quote: string): boolean {
  return [...quote.matchAll(duration)].some(
    ({ index }) =>
      !/\b(?:last|past|next|within|preceding)\s+(?:the\s+)?$/i.test(
        quote.slice(0, index),
      ),
  );
}

function monthIndex(value: string): number | null {
  if (!/^[1-9]\d{3}-(?:0[1-9]|1[0-2])$/.test(value)) return null;
  const [year, month] = value.split("-").map(Number);
  return year * 12 + month - 1;
}

export function isExperienceWindow(value: ExperienceWindow, asOf: string) {
  const start = monthIndex(value.startMonth);
  const end = monthIndex(value.endMonthExclusive);
  const ceiling = monthIndex(asOf);
  return (
    start !== null &&
    end !== null &&
    ceiling !== null &&
    start < end &&
    end <= ceiling
  );
}

export function verifiedMonths(
  windows: ExperienceWindow[],
  asOf: string,
): number {
  const months = new Set<number>();
  for (const window of windows) {
    if (!isExperienceWindow(window, asOf)) continue;
    for (
      let month = monthIndex(window.startMonth)!;
      month < monthIndex(window.endMonthExclusive)!;
      month++
    ) {
      months.add(month);
    }
  }
  return months.size;
}

export function experienceDuration(months: number): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [
    ...(years ? [`${years} ${years === 1 ? "year" : "years"}`] : []),
    ...(rest || !years ? [`${rest} ${rest === 1 ? "month" : "months"}`] : []),
  ].join(" ");
}

export function includedThrough(endMonthExclusive: string): string {
  const end = monthIndex(endMonthExclusive);
  if (end === null) return endMonthExclusive;
  const prior = end - 1;
  return `${Math.floor(prior / 12)}-${String((prior % 12) + 1).padStart(2, "0")}`;
}
