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

const titleKeyMoves: Record<string, string> = {
  Villa_Panorama: "house_page_title",
  Villa_Map_Location: "map_heading",
  Availability_Appointments_sub: "calendar_subtitle",
  homepage_title: "home_heading",
};

/** Keep values edited under old keys after those keys were renamed. */
export function migrateStoredMessages(stored: Record<string, unknown>) {
  const titles = stored.Titles;
  if (!titles || typeof titles !== "object" || Array.isArray(titles)) return stored;
  const current = titles as Record<string, unknown>;
  if (!Object.keys(titleKeyMoves).some((key) => key in current)) return stored;
  const next = { ...current };
  for (const [from, to] of Object.entries(titleKeyMoves)) {
    if (!(from in next)) continue;
    if (next[to] === undefined) next[to] = next[from];
    delete next[from];
  }
  return { ...stored, Titles: next };
}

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
    return deepMerge(base, migrateStoredMessages(stored));
  } catch (error) {
    console.error("[cms] text fallback for", lang);
    return base;
  }
});

export async function saveLocaleContent(locale: string, data: unknown) {
  const { writeDoc } = await import("@/lib/cms/db");
  await writeDoc(`messages:${normalizeContentLocale(locale)}`, data);
}
