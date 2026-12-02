import directory from "@/content/evidence/product-guide-directory.json";
import publicCareer from "@/content/evidence/role-career-public.json";
import type { CopilotRequest, PageContext } from "./types";

type ProductEntry = {
  recordId: string;
  names: string[];
  surfaceSlug?: string;
};

const records = new Map(
  publicCareer.records.map((record) => [record.id, record]),
);

export function getPublicProductDirectory() {
  return (directory as ProductEntry[]).flatMap((entry) => {
    const record = records.get(entry.recordId);
    return record ? [{ ...entry, record }] : [];
  });
}

const quoted = (name: string) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function findNamedPublicProducts(request: CopilotRequest) {
  return getPublicProductDirectory().filter(({ record, names, surfaceSlug }) =>
    request.scope === "portfolio"
      ? names.some((name) =>
          new RegExp(`\\b${quoted(name)}\\b`, "i").test(request.message),
        )
      : surfaceSlug === request.pageContext.slug &&
        record.contextHref === request.pageContext.href,
  );
}

export function getPublicProductSurfaceContexts(): PageContext[] {
  return getPublicProductDirectory().flatMap(({ surfaceSlug, record }) =>
    surfaceSlug && record.contextHref
      ? [
          {
            slug: surfaceSlug,
            href: record.contextHref,
            title: record.title,
            category: "Product study",
            oneLiner: record.claim,
            evidenceHighlights: [
              {
                label: "Approved product description",
                detail: record.claim,
                type: "workflow" as const,
              },
            ],
            claimBoundaries: { explicitUnknowns: record.boundaries },
            authoredSections: [
              {
                label: "Approved product description",
                snippets: [record.claim, ...record.boundaries],
              },
            ],
          },
        ]
      : [],
  );
}

export function getPublicProductRecord(id: string) {
  return getPublicProductDirectory().find((entry) => entry.recordId === id)
    ?.record;
}
