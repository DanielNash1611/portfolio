import type { Metadata } from "next";
import LeadershipHome from "@/components/homepage/LeadershipHome";

const title = "Daniel Nash | Product Leadership, Strategy & Transformation";
const description =
  "Daniel Nash sets direction, brings people together, and builds products that grow businesses and change how teams work.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    url: "https://www.danielnash.co",
    siteName: "Daniel Nash",
    type: "website",
    images: [{ url: "/og-default.svg", width: 1200, height: 630 }],
  },
  twitter: {
    title,
    description,
    card: "summary_large_image",
    images: ["/og-default.svg"],
  },
};

export default function HomePage(): React.JSX.Element {
  return <LeadershipHome />;
}
