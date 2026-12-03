"use client";

import type { ReactNode } from "react";
import useCaseHashDetails from "@/components/overnight-cases/useCaseHashDetails";

/** Open the relevant native detail for existing deep links, including nested targets. */
export default function RoadmapLayers({ children }: { children: ReactNode }) {
  const root = useCaseHashDetails();
  return <div ref={root}>{children}</div>;
}
