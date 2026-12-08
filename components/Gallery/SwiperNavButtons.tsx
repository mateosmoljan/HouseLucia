"use client";

import { IoIosArrowRoundForward } from "react-icons/io";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";
import { lightboxLabels } from "@/lib/lightboxLabels";

export function NextArrow(props: any) {
  const { onClick } = props;
  const messages = useSiteMessages();
  const labels = lightboxLabels(useLocale(), messages);
  return (
    <>
      <button
        type="button"
        aria-label={labels.next}
        className="h-full block absolute right-0 top-0 text-4xl z-10"
        onClick={onClick}
      >
        <div
          className="bg-grey2 sm:p-1 rounded-l-md sm:opacity-100
        opacity-30"
        >
          <IoIosArrowRoundForward className="text-black active:scale-75 transition-scale duration-100" />
        </div>
      </button>
    </>
  );
}

export function PrevArrow(props: any) {
  const { onClick } = props;
  const messages = useSiteMessages();
  const labels = lightboxLabels(useLocale(), messages);
  return (
    <>
      <button
        type="button"
        aria-label={labels.previous}
        className="h-full absolute block top-0 text-4xl left-0 z-40"
        onClick={onClick}
      >
        <div
          className="bg-grey2 sm:p-1 rounded-r-md sm:opacity-100
        opacity-30"
        >
          <IoIosArrowRoundBack className="text-black active:scale-75 transition-scale duration-100" />
        </div>
      </button>
    </>
  );
}
