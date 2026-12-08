import { unstable_cache } from "next/cache";
import fs from "fs";
import path from "path";
import sharp from "sharp";
import { normalizeContentLocale, type ContentLocale } from "@/lib/cms/bundled";
import { readDoc } from "@/lib/cms/db";
import { bundledMessages } from "@/lib/cms/bundled";
import { galleryAltCopy } from "@/lib/galleryPage";

export const mediaCollections = [
  {
    id: "home-strip",
    label: "Početna · traka fotografija",
    description: "Četiri velike fotografije na vrhu početne stranice.",
    href: "/hr",
  },
  {
    id: "villa",
    label: "Kuća · galerija",
    description:
      "Fotografije na stranici kuće. Ista zbirka puni karticu kuće i pregled na početnoj.",
    href: "/hr/house-lucia",
  },
  {
    id: "house",
    label: "Galerija · mreža kuće",
    description: "Mreža House Lucia na stranici fotogalerije.",
    href: "/hr/photogallery",
  },
  {
    id: "vodnjan",
    label: "Galerija · mreža Vodnjana",
    description:
      "Mreža Vodnjana. Iste se fotografije koriste u turističkom vodiču i na stranici lokacije.",
    href: "/hr/photogallery",
  },
  {
    id: "events",
    label: "Događaji · fotografije",
    description: "Fotografije na stranici događaja.",
    href: "/hr/events",
  },
] as const;

export type MediaCollectionId = (typeof mediaCollections)[number]["id"];

export type MediaItem = {
  id: string;
  src: string;
  avifSrc?: string;
  width: number;
  height: number;
  alt: Record<ContentLocale, string>;
};

export type MediaCollection = {
  customized: boolean;
  items: MediaItem[];
};

export type MediaDocument = {
  collections: Record<MediaCollectionId, MediaCollection>;
};

export type PublicImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const sizeCache = new Map<string, { width: number; height: number }>();

export async function imageSize(publicPath: string) {
  const cached = sizeCache.get(publicPath);
  if (cached) return cached;
  try {
    const file = path.join(process.cwd(), "public", publicPath.replace(/^\//, ""));
    const meta = await sharp(fs.readFileSync(file)).metadata();
    const size = { width: meta.width || 1600, height: meta.height || 1067 };
    sizeCache.set(publicPath, size);
    return size;
  } catch {
    return { width: 1600, height: 1067 };
  }
}

function item(
  id: string,
  src: string,
  alt: Record<ContentLocale, string> | string,
  size = { width: 0, height: 0 }
): MediaItem {
  const text = typeof alt === "string" ? { hr: alt, en: alt, it: alt, de: alt } : alt;
  return { id, src, width: size.width, height: size.height, alt: text };
}

function houseAlt(index: number) {
  return `House Lucia holiday villa with pool in Vodnjan, photo ${index + 1}`;
}

export function staticMediaCatalog(): MediaDocument {
  const villa: MediaItem[] = Array.from({ length: 50 }, (_, index) =>
    item(`villa-${index + 1}`, `/assets/images/i/${index + 1}.jpg`, houseAlt(index))
  );

  const housePaths = villa.map((image) => image.src);
  const replacements: Record<number, { src: string; key: keyof (typeof galleryAltCopy)["en"] }> = {
    0: { src: "/assets/images/gallery/kitchen.webp", key: "kitchen" },
    1: { src: "/assets/images/gallery/dining.webp", key: "dining" },
    4: { src: "/assets/images/gallery/living-room.webp", key: "living" },
    5: { src: "/assets/images/gallery/bathroom-sinks.webp", key: "sinks" },
    7: { src: "/assets/images/gallery/toilet.webp", key: "toilet" },
    9: { src: "/assets/images/gallery/shower.webp", key: "shower" },
  };
  const house: MediaItem[] = housePaths.map((src, index) => {
    const replacement = replacements[index];
    if (!replacement) return item(`house-${index + 1}`, src, houseAlt(index));
    const alt = {
      hr: galleryAltCopy.hr[replacement.key],
      en: galleryAltCopy.en[replacement.key],
      it: galleryAltCopy.it[replacement.key],
      de: galleryAltCopy.de[replacement.key],
    };
    return item(`house-${index + 1}`, replacement.src, alt);
  });
  house.push(
    item("house-towels", "/assets/images/gallery/towels.webp", {
      hr: galleryAltCopy.hr.towels,
      en: galleryAltCopy.en.towels,
      it: galleryAltCopy.it.towels,
      de: galleryAltCopy.de.towels,
    })
  );

  const homeStrip = [
    item("home-42", "/assets/images/i/42.jpg", "House Lucia at night"),
    item("home-45", "/assets/images/i/45.jpg", "House Lucia"),
    item("home-49", "/assets/images/i/49.jpg", "Jacuzzi House Lucia"),
    item("home-36", "/assets/images/i/36.jpg", "Dinning table House Lucia"),
  ];

  const vodnjanSources: { src: string; alt: string }[] = [
    { src: "/assets/images/aquarium.jpg", alt: "Aquarium Pula" },
    { src: "/assets/images/np-brijuni.jpg", alt: "NP Brijuni" },
    { src: "/assets/images/aquacolors.jpg", alt: "Aquacolors Poreč" },
    { src: "/assets/images/arena.jpg", alt: "Arena Pula" },
    { src: "/assets/images/istralandia.jpg", alt: "Istralandia" },
    { src: "/assets/images/beach3.jpg", alt: "Kamenjak" },
    { src: "/assets/images/aquacolors2.jpg", alt: "Aquacolors Poreč" },
    { src: "/assets/images/aquacolors3.jpg", alt: "Aquacolors Poreč" },
    { src: "/assets/images/aquacolors4.jpg", alt: "Aquacolors Poreč" },
    { src: "/assets/images/aquarium2.jpg", alt: "Aquarium Pula" },
    { src: "/assets/images/arena2.jpg", alt: "Arena Pula" },
    { src: "/assets/images/beach.jpg", alt: "Beach" },
    { src: "/assets/images/beach2.jpg", alt: "Beach" },
    { src: "/assets/images/kamenjak.jpg", alt: "Island Kamenjak" },
  ];
  const vodnjan = vodnjanSources.map((image, index) =>
    item(`vodnjan-${index + 1}`, image.src, image.alt)
  );

  const events = [
    "/assets/images/events/marquee-day.webp",
    "/assets/images/events/round-table.webp",
    "/assets/images/events/tables-inside.webp",
    "/assets/images/events/marquee-night.webp",
    "/assets/images/events/oldtimer.webp",
  ].map((src, index) => {
    const alt = {
      hr: bundledMessages("hr").Events.imageAlt[index],
      en: bundledMessages("en").Events.imageAlt[index],
      it: bundledMessages("it").Events.imageAlt[index],
      de: bundledMessages("de").Events.imageAlt[index],
    };
    return item(`event-${index + 1}`, src, alt);
  });

  const plain = (items: MediaItem[]): MediaCollection => ({ customized: false, items });
  return {
    collections: {
      "home-strip": plain(homeStrip),
      villa: plain(villa),
      house: plain(house),
      vodnjan: plain(vodnjan),
      events: plain(events),
    },
  };
}

export async function withSizes(document: MediaDocument): Promise<MediaDocument> {
  const collections = {} as MediaDocument["collections"];
  for (const key of Object.keys(document.collections) as MediaCollectionId[]) {
    const collection = document.collections[key];
    collections[key] = {
      ...collection,
      items: await Promise.all(
        collection.items.map(async (image) => {
          if (image.width && image.height) return image;
          if (!image.src.startsWith("/")) return image;
          const size = await imageSize(image.src);
          return { ...image, ...size };
        })
      ),
    };
  }
  return { collections };
}

async function readMediaDocument() {
  if (!process.env.DATABASE_URL) return null;
  return unstable_cache(
    async () => readDoc<MediaDocument>("media"),
    ["cms-media-v1"],
    { tags: ["cms-content", "cms-doc-media"] }
  )();
}

export async function loadMediaDocument(): Promise<MediaDocument | null> {
  if (!process.env.DATABASE_URL) return null;
  try {
    return await readMediaDocument();
  } catch (error) {
    console.error("[cms] media fallback");
    return null;
  }
}

export async function getCustomMedia(locale: string): Promise<Record<string, PublicImage[]> | null> {
  const document = await loadMediaDocument();
  if (!document?.collections) return null;
  const lang = normalizeContentLocale(locale);
  const out: Record<string, PublicImage[]> = {};
  for (const key of Object.keys(document.collections) as MediaCollectionId[]) {
    const collection = document.collections[key];
    if (!collection?.customized || !collection.items?.length) continue;
    out[key] = collection.items.map((image) => ({
      src: image.src,
      alt: image.alt?.[lang] || image.alt?.en || "",
      width: image.width || 1600,
      height: image.height || 1067,
    }));
  }
  return Object.keys(out).length ? out : null;
}

export async function editorMedia() {
  const defaults = await withSizes(staticMediaCatalog());
  const stored = await loadMediaDocument();
  if (!stored?.collections) {
    return { database: Boolean(process.env.DATABASE_URL), collections: defaults.collections };
  }
  const collections = { ...defaults.collections };
  for (const key of Object.keys(defaults.collections) as MediaCollectionId[]) {
    if (stored.collections[key]?.items?.length) {
      collections[key] = await withSizes({
        collections: { ...defaults.collections, [key]: stored.collections[key] },
      }).then((doc) => doc.collections[key]);
    }
  }
  return { database: true, collections };
}
