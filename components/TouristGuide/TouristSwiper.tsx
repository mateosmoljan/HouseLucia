"use client";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getTouristGuideData } from "@/lib/TouristImageData";
import { blurProps, useMedia } from "@/components/cms/MediaProvider";
import Image from "next/image";
import { NextArrow, PrevArrow } from "./SwiperNavButtonsGuide";
import { Link } from "@/navigation";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";
import { useEffect, useRef } from "react";

function TouristSwiper() {
  const localeActive = useLocale();
  const messages = useSiteMessages();
  const PhotogalleriesData = getTouristGuideData(localeActive, messages);
  const override = useMedia("vodnjan");
  const slides = PhotogalleriesData.data.map((image, index) => {
    const custom = override?.[index];
    return custom ? { ...image, src: custom.src, alt: custom.alt } : image;
  });
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const syncHiddenSlides = () => {
      root.querySelectorAll(".slick-slide").forEach((slide) => {
        const hidden = slide.getAttribute("aria-hidden") === "true";
        slide.querySelectorAll<HTMLElement>("a, button").forEach((el) => {
          if (hidden) el.setAttribute("tabindex", "-1");
          else el.removeAttribute("tabindex");
        });
      });
    };

    syncHiddenSlides();
    const observer = new MutationObserver(syncHiddenSlides);
    observer.observe(root, {
      attributes: true,
      subtree: true,
      attributeFilter: ["aria-hidden", "class"],
    });
    return () => observer.disconnect();
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    loop: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 10000,
    pauseOnHover: true,
    slidesToShow: 4,
    swipeToSlide: true,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          dots: false,
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          dots: true,
          nextArrow: <></>,
          prevArrow: <></>,
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <>
      <div ref={rootRef} className="tourist-guide max-w-full">
        <Slider {...settings}>
          {slides.slice(0, 6).map((image, index) => (
            <div key={index} className="xl:h-80 h-96">
              <Link
                href="/surroundings"
                className="flex items-center justify-center relative h-full"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  sizes="(max-width: 768px) 80vw, 33vw"
                  {...blurProps(image.src)}
                  className="object-cover  h-full w-full rounded-md"
                />
              </Link>
              <div className="absolute text-left p-4 bottom-0 z-10 flex flex-col gap-2">
                <h2
                  className="text-white font-bold text-xl drop-shadow-xl"
                  style={{
                    textShadow:
                      "1px 1px 2px red, 0 0 1em blue, 0 0 0.2em #B29600",
                  }}
                >
                  {image.image_title}
                </h2>
                <p
                  className="text-white drop-shadow-xl"
                  style={{
                    textShadow:
                      "1px 1px 2px red, 0 0 1em blue, 0 0 0.2em #B29600",
                  }}
                >
                  {image.image_des}
                </p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </>
  );
}

export default TouristSwiper;
