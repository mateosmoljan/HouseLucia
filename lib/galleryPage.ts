import type { StaticImageData } from "next/image";
import { PropertyGalleryLib } from "@/lib/property_gallery";
import kitchen from "@/public/assets/images/gallery/kitchen.webp";
import dining from "@/public/assets/images/gallery/dining.webp";
import livingRoom from "@/public/assets/images/gallery/living-room.webp";
import bathroomSinks from "@/public/assets/images/gallery/bathroom-sinks.webp";
import toilet from "@/public/assets/images/gallery/toilet.webp";
import shower from "@/public/assets/images/gallery/shower.webp";
import towels from "@/public/assets/images/gallery/towels.webp";

type GalleryAlt = {
  kitchen: string;
  dining: string;
  living: string;
  sinks: string;
  toilet: string;
  shower: string;
  towels: string;
};

export const galleryAltCopy: Record<string, GalleryAlt> = {
  en: {
    kitchen:
      "House Lucia kitchen with white cabinets, a wooden worktop, oven and gas hob",
    dining:
      "House Lucia dining table with white chairs and a woven pendant light",
    living:
      "House Lucia living room with a white sofa, coffee tables and a television on a green wall",
    sinks:
      "House Lucia bathroom with two vessel sinks on a mosaic counter",
    toilet: "House Lucia toilet with a leafy plant beside the washbasin",
    shower: "House Lucia walk-in shower with a glass screen and mosaic tiles",
    towels: "Rolled towels on a bed at House Lucia",
  },
  de: {
    kitchen:
      "Küche von House Lucia mit weißen Schränken, Holzplatte, Backofen und Gaskochfeld",
    dining:
      "Esstisch von House Lucia mit weißen Stühlen und einer geflochtenen Pendelleuchte",
    living:
      "Wohnzimmer von House Lucia mit weißem Sofa, Couchtischen und Fernseher an einer grünen Wand",
    sinks:
      "Badezimmer von House Lucia mit zwei Aufsatzwaschbecken auf einer Mosaikplatte",
    toilet: "WC von House Lucia mit einer Blattpflanze neben dem Waschbecken",
    shower: "Begehbare Dusche von House Lucia mit Glaswand und Mosaikfliesen",
    towels: "Gerollte Handtücher auf einem Bett in House Lucia",
  },
  hr: {
    kitchen:
      "Kuhinja House Lucia s bijelim elementima, drvenom radnom plohom, pećnicom i plinskom pločom",
    dining:
      "Blagovaonski stol House Lucia s bijelim stolicama i pletenom visilicom",
    living:
      "Dnevni boravak House Lucia s bijelom sofom, stolićima i televizorom na zelenom zidu",
    sinks: "Kupaonica House Lucia s dva umivaonika na mozaik ploči",
    toilet: "WC House Lucia s lisnatom biljkom uz umivaonik",
    shower: "Walk-in tuš House Lucia sa staklenom stijenom i mozaik pločicama",
    towels: "Smotani ručnici na krevetu u House Lucia",
  },
  it: {
    kitchen:
      "Cucina di House Lucia con mobili bianchi, piano in legno, forno e piano cottura a gas",
    dining:
      "Tavolo da pranzo di House Lucia con sedie bianche e lampada intrecciata",
    living:
      "Soggiorno di House Lucia con divano bianco, tavolini e televisore su una parete verde",
    sinks:
      "Bagno di House Lucia con due lavabi da appoggio su un piano a mosaico",
    toilet: "WC di House Lucia con una pianta a foglie accanto al lavabo",
    shower:
      "Doccia walk-in di House Lucia con parete in vetro e piastrelle a mosaico",
    towels: "Asciugamani arrotolati su un letto a House Lucia",
  },
};

export function getGalleryPageImages(locale: string) {
  const copy = galleryAltCopy[locale] ?? galleryAltCopy.en;
  const images = PropertyGalleryLib.images.map((image) => ({ ...image }));
  const replacements: { index: number; src: StaticImageData; alt: string }[] =
    [
      { index: 0, src: kitchen, alt: copy.kitchen },
      { index: 1, src: dining, alt: copy.dining },
      { index: 4, src: livingRoom, alt: copy.living },
      { index: 5, src: bathroomSinks, alt: copy.sinks },
      { index: 7, src: toilet, alt: copy.toilet },
      { index: 9, src: shower, alt: copy.shower },
    ];

  for (const item of replacements) {
    images[item.index] = { src: item.src, alt: item.alt };
  }

  images.push({ src: towels, alt: copy.towels });
  return images;
}
