"use client";

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { MdKeyboardArrowDown } from "react-icons/md";
import { SwiperNavButtons } from "./SwiperNavButton";
import { getHeadSwiperLib } from "@/lib/HeadSwiperLib";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";
import { useMedia } from "@/components/cms/MediaProvider";

export default function HeadSwiper() {
  const localeActive = useLocale();
  const messages = useSiteMessages();

  const pagination = {
    clickable: true,
  };

  const headSwiperLib = getHeadSwiperLib(localeActive, messages);
  const override = useMedia("home-strip");
  const slides = override
    ? override.map((image, index) => ({
        src: image.src,
        alt: image.alt,
        width: image.width,
        height: image.height,
        title: messages.HeaderSwiper.titles[index] ?? "",
        des: messages.HeaderSwiper.descriptions[index] ?? "",
        button: messages.HeaderSwiper.button,
      }))
    : headSwiperLib.images;

  return (
    <section className="block h-screen max-w-screen relative">
      <div className="block relative max-w-full head_swiper ">
        <Swiper
          loop={true}
          spaceBetween={0}
          modules={[FreeMode, Autoplay, Pagination]}
          autoplay={{
            delay: 10000,
            disableOnInteraction: true,
          }}
          pagination={pagination}
          grabCursor={true}
          speed={900}
        >
          {slides.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="flex relative items-center justify-center h-full w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  sizes="100vw"
                  priority={index === 0}
                  {...(typeof image.src === "string"
                    ? {
                        width: "width" in image ? image.width || 1920 : 1920,
                        height: "height" in image ? image.height || 1080 : 1080,
                      }
                    : { placeholder: "blur" as const })}
                  className="object-cover block h-screen w-full"
                />
                <div className="left-1/20 right-1/20 md:left-auto md:right-auto md:mx-0 md:max-w-2xl z-20 absolute bottom-8 flex items-center justify-center flex-col bg-black bg-opacity-60 rounded-md p-8 gap-3">
                  <p className="text-white font-arbutus text-center text-3xl font-bold">
                    {image.title}
                  </p>
                  <p className="text-white">{image.des}</p>
                  <a href="#about">
                    <button className="btn">
                      {image.button}{" "}
                      <MdKeyboardArrowDown className="text-2xl" />
                    </button>
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
          <SwiperNavButtons />
        </Swiper>
      </div>
    </section>
  );
}
