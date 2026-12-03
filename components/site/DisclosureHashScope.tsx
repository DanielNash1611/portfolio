"use client";

import type { ReactNode } from "react";
import useCaseHashDetails from "@/components/overnight-cases/useCaseHashDetails";

/** Open native disclosures containing a direct fragment target. */
export default function DisclosureHashScope({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const root = useCaseHashDetails();
  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
