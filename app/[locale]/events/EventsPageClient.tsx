"use client";

import NavPath from "@/components/NavPath/NavPath";
import Gallery from "@/components/Gallery/Gallery";
import { Link } from "@/navigation";
import React, { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { useTranslations } from "next-intl";
import { useMedia } from "@/components/cms/MediaProvider";

import marqueeDay from "@/public/assets/images/events/marquee-day.webp";
import roundTable from "@/public/assets/images/events/round-table.webp";
import tablesInside from "@/public/assets/images/events/tables-inside.webp";
import marqueeNight from "@/public/assets/images/events/marquee-night.webp";
import oldtimerHouse from "@/public/assets/images/events/oldtimer.webp";

const eventImageSlots: { slot: string; src: StaticImageData }[] = [
  { slot: "marquee-day", src: marqueeDay },
  { slot: "round-table", src: roundTable },
  { slot: "tables-lights", src: tablesInside },
  { slot: "marquee-night", src: marqueeNight },
  { slot: "oldtimer", src: oldtimerHouse },
];

const VISAEM_URL =
  "https://www.facebook.com/share/1BKZu6AJjK/?mibextid=wwXIfr";

function TextWithVisaem({ text }: { text: string }) {
  const parts = text.split("VISAEM");
  if (parts.length === 1) return <>{text}</>;

  return (
    <>
      {parts.map((part, index) => (
        <React.Fragment key={index}>
          {part}
          {index < parts.length - 1 && (
            <a
              href={VISAEM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              VISAEM
            </a>
          )}
        </React.Fragment>
      ))}
    </>
  );
}

function EventsPageClient() {
  const t = useTranslations("Events");
  const intro = t.raw("intro") as string[];
  const occasions = t.raw("occasions") as string[];
  const largerBody = t.raw("largerBody") as string[];
  const marqueeBody = t.raw("marqueeBody") as string[];
  const imageAlt = t.raw("imageAlt") as string[];
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const override = useMedia("events");

  const photos = override
    ? override
    : eventImageSlots.map((image, index) => ({
        src: image.src,
        alt: imageAlt[index] ?? image.slot,
      }));

  return (
    <section className="pt-16 md:pt-14 min-h-screen mb-24">
      <NavPath />
      <div className="max-w-3xl mx-auto mt-12 mb-10 px-4">
        <h1 className="mb-8 text-center font-ExtraBold text-4xl text-dark_blue_black tracking-wider">
          {t("title")}
        </h1>
        {intro.map((paragraph) => (
          <p key={paragraph} className="text-grey1 mb-4">
            {paragraph}
          </p>
        ))}
        <ul className="list-disc pl-8 mb-4 space-y-2 text-grey1">
          {occasions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 className="mt-12 mb-4 font-bold text-2xl text-dark_blue_black">
          {t("vintageTitle")}
        </h2>
        <p className="text-grey1 mb-6">{t("vintageBody")}</p>
        <button
          type="button"
          onClick={() => setOpenIndex(4)}
          className="block w-full cursor-pointer"
        >
          <Image
            src={photos[4].src}
            alt={photos[4].alt}
            width={1200}
            height={800}
            sizes="(max-width: 768px) 100vw, 768px"
            className="rounded-lg w-full h-auto object-cover mb-4"
          />
        </button>

        <h2 className="mt-12 mb-4 font-bold text-2xl text-dark_blue_black">
          {t("largerTitle")}
        </h2>
        {largerBody.map((paragraph) => (
          <p key={paragraph} className="text-grey1 mb-4">
            {paragraph}
          </p>
        ))}

        <h2 className="mt-12 mb-4 font-bold text-2xl text-dark_blue_black">
          {t("marqueeTitle")}
        </h2>
        {marqueeBody.map((paragraph) => (
          <p key={paragraph} className="text-grey1 mb-4">
            <TextWithVisaem text={paragraph} />
          </p>
        ))}
        <p className="text-grey1 mb-8">{t("closing")}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {photos.slice(0, 4).map((image, index) => (
            <button
              key={eventImageSlots[index].slot}
              type="button"
              onClick={() => setOpenIndex(index)}
              className="block w-full cursor-pointer"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={800}
                height={600}
                sizes="(max-width: 640px) 100vw, 384px"
                className="rounded-lg w-full h-auto object-cover"
              />
            </button>
          ))}
        </div>

        <div className="flex justify-center">
          <Link href="/contact" className="btn justify-center min-w-[220px]">
            {t("button")}
          </Link>
        </div>
      </div>
      {openIndex !== null && (
        <Gallery
          library={photos}
          initIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}

export default EventsPageClient;
