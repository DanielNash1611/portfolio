import Image from "next/image";
import Link from "next/link";
import { findEvidenceVisuals } from "@/lib/portfolio-agent/evidence-visuals";

export default function PortfolioEvidenceVisuals({
  links,
}: {
  links: ReadonlyArray<string | null | undefined>;
}) {
  const visuals = findEvidenceVisuals(links);
  if (!visuals.length) return null;
  return (
    <div className="assistant-evidence-visuals" aria-label="Visual evidence">
      {visuals.map((visual) => (
        <Link key={visual.href} href={visual.href}>
          <span className="assistant-evidence-image">
            <Image src={visual.image} alt={visual.alt} fill sizes="(max-width: 480px) 45vw, 220px" />
          </span>
          <span>{visual.caption}</span>
        </Link>
      ))}
    </div>
  );
}
