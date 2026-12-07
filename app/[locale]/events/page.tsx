import NavPath from "@/components/NavPath/NavPath";
import { Link } from "@/navigation";
import React from "react";
import Image, { type StaticImageData } from "next/image";
import { useTranslations } from "next-intl";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

import marqueeDay from "@/public/assets/images/white_tent.jpg";
import roundTable from "@/public/assets/images/round_tables.jpg";
import tablesInside from "@/public/assets/images/long_tables.jpg";
import oldtimerHouse from "@/public/assets/images/oldTimer_House.jpg";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return pageMetadata(locale, "events");
}

// Five slots, in the order of the photos the owner will send.
// Current files are the existing event pictures until those arrive.
const eventImageSlots: { slot: string; src: StaticImageData }[] = [
  { slot: "marquee-day", src: marqueeDay },
  { slot: "round-table", src: roundTable },
  { slot: "tables-lights", src: tablesInside },
  // No night photo on the site yet, so this slot reuses the daytime marquee.
  { slot: "marquee-night", src: marqueeDay },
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

const EventPage = () => {
  const t = useTranslations("Events");
  const intro = t.raw("intro") as string[];
  const occasions = t.raw("occasions") as string[];
  const largerBody = t.raw("largerBody") as string[];
  const marqueeBody = t.raw("marqueeBody") as string[];
  const imageAlt = t.raw("imageAlt") as string[];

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
        <Image
          src={eventImageSlots[4].src}
          alt={imageAlt[4]}
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, 768px"
          className="rounded-lg w-full h-auto object-cover mb-4"
        />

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
          {eventImageSlots.slice(0, 4).map((image, index) => (
            <Image
              key={image.slot}
              src={image.src}
              alt={imageAlt[index]}
              width={800}
              height={600}
              sizes="(max-width: 640px) 100vw, 384px"
              className="rounded-lg w-full h-auto object-cover"
            />
          ))}
        </div>

        <div className="flex justify-center">
          <Link href="/contact" className="btn justify-center min-w-[220px]">
            {t("button")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EventPage;
