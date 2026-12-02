export type EvidenceVisual = {
  href: string;
  image: string;
  alt: string;
  caption: string;
};

// Only reviewed, published assets. Neither model text nor the incoming job
// description can determine the actual image or its destination.
const cards: Readonly<Record<string, Omit<EvidenceVisual, "href">>> = {
  "/products/launchmuse": {
    image: "/images/launchmuse-screenshot.webp",
    alt: "The LaunchMuse campaign wizard on its description step",
    caption: "LaunchMuse · Release planning for independent artists",
  },
  "/creative/tabletop-symphony": {
    image: "/images/tabletop-symphony/app-tablet.webp",
    alt: "The Tabletop Symphony soundtrack controls in the tablet interface",
    caption: "Tabletop Symphony · Game master controls (private alpha)",
  },
  "/creative/gravity/astra": {
    image: "/images/gravity/astra/hand-launch.webp",
    alt: "The hand-controlled Gravity experience in action",
    caption: "Gravity · Gesture design refined through user testing",
  },
  "/work/chatgpt-enterprise": {
    image: "/images/chatgpt-enterprise/frontline-ideation.webp",
    alt: "Sanitized ideation board for frontline ChatGPT workflows",
    caption: "Guitar Center · Frontline workflow discovery",
  },
  "/products/oms-chatgpt-app": {
    image: "/images/oms-chatgpt-app/cancellation-guardrails-chatgpt.png",
    alt: "A demonstration of the order cancellation confirmation in ChatGPT",
    caption: "OMS ChatGPT app · Human confirmation for cancellation",
  },
  "/work/checkout-redesign": {
    image: "/images/checkout-redesign/checkout-after.png",
    alt: "The redesigned Guitar Center checkout",
    caption: "Guitar Center · Checkout redesign",
  },
};

export function findEvidenceVisuals(
  links: ReadonlyArray<string | null | undefined>,
): EvidenceVisual[] {
  const results = new Map<string, EvidenceVisual>();
  for (const link of links) {
    if (!link) continue;
    let href: string;
    try {
      const url = new URL(link, "https://www.danielnash.co");
      if (url.protocol !== "https:" || url.username || url.password ||
          !["www.danielnash.co", "danielnash.co"].includes(url.host)) continue;
      href = url.pathname.replace(/\/$/, "");
    } catch {
      continue;
    }
    if (!Object.hasOwn(cards, href) || results.has(href)) continue;
    results.set(href, { href, ...cards[href] });
    if (results.size === 2) break;
  }
  return [...results.values()];
}
