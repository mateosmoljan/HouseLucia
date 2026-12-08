import { cache } from "react";
import { unstable_cache } from "next/cache";
import {
  bundledMessages,
  deepMerge,
  normalizeContentLocale,
  type ContentLocale,
} from "@/lib/cms/bundled";
import { readDoc } from "@/lib/cms/db";
import {
  defaultCategorizationValues,
  defaultDistanceKm,
  defaultPriceRows,
  fixedCopy,
} from "@/lib/cms/fixed";
import { lightboxLabelCopy } from "@/lib/lightboxLabels";
import { staticFaqCopy, staticPageCopy, staticUiCopy } from "@/lib/seo";

export type LiveMessages = ReturnType<typeof assembleBase>;

export function assembleBase(locale: string) {
  const lang = normalizeContentLocale(locale);
  const pack = bundledMessages(lang);
  return {
    ...pack,
    Seo: staticPageCopy(lang),
    Faq: staticFaqCopy(lang),
    Ui: staticUiCopy(lang),
    Lightbox: lightboxLabelCopy[lang],
    Fixed: fixedCopy,
    DistanceKm: defaultDistanceKm,
    CategorizationValues: defaultCategorizationValues,
    PriceRows: defaultPriceRows,
  };
}

async function readStoredMessages(locale: ContentLocale) {
  if (!process.env.DATABASE_URL) return null;
  return unstable_cache(
    async () => readDoc<Record<string, unknown>>(`messages:${locale}`),
    ["cms-messages-v1", locale],
    { tags: ["cms-content", `cms-doc-messages:${locale}`] }
  )();
}

export const loadLocaleContent = cache(async (locale: string): Promise<LiveMessages> => {
  const lang = normalizeContentLocale(locale);
  const base = assembleBase(lang);
  if (!process.env.DATABASE_URL) return base;
  try {
    const stored = await readStoredMessages(lang);
    if (!stored || typeof stored !== "object") return base;
    return deepMerge(base, stored);
  } catch (error) {
    console.error("[cms] text fallback for", lang);
    return base;
  }
});

export async function saveLocaleContent(locale: string, data: unknown) {
  const { writeDoc } = await import("@/lib/cms/db");
  await writeDoc(`messages:${normalizeContentLocale(locale)}`, data);
}
