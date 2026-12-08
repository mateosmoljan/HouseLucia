"use client";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image, { StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import FullscreenButton from "../About/FullscreenButton";
import { RxCross2 } from "react-icons/rx";
import { useGlobalContext } from "./Photogalleries";
import { usePropertyGalleryContext } from "./ShowcaseGallery";
import { NextArrow, PrevArrow } from "./SwiperNavButtons";
import { useShowcaseGallery2Context } from "./ShowcaseGallery2";
import { useGalleryContext } from "../PropertyGallery/PropertyGallery";
import { useFourGalleryContext } from "./FourGallery";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";
import { lightboxLabels } from "@/lib/lightboxLabels";

type Props = {
  initIndex: number;
  library: { src: StaticImageData | string; alt: string; width?: number; height?: number }[];
  onClose?: () => void;
};

function Gallery({ initIndex, library, onClose }: Props) {
  const locale = useLocale();
  const messages = useSiteMessages();
  const labels = lightboxLabels(locale, messages);
  const { setFourGalleryContext } = useFourGalleryContext();
  const { setOpenIndex } = useGlobalContext();
  const { setOpenIndexPropertyGallery } = usePropertyGalleryContext();
  const { setOpenIndexShowcaseGallery2Context } = useShowcaseGallery2Context();
  const { setOpenGalleryContext } = useGalleryContext();
  const [currentSlide, setCurrentSlide] = useState<number>(initIndex);
  const totalImages = library.length;
  const dialogRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<Slider | null>(null);
  const onCloseRef = useRef(onClose);
  const swiped = useRef(false);
  const touchStartX = useRef<number | null>(null);
  onCloseRef.current = onClose;

  const settings = {
    infinite: true,
    fade: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    swipe: false,
    draggable: false,
    accessibility: false,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    afterChange: (index: number) => setCurrentSlide(index),
    initialSlide: initIndex,
  };

  function handleClose() {
    if (document.body) {
      document.body.style.overflowY = "";
    }
    setOpenIndexPropertyGallery(false);
    setOpenIndex(false);
    setOpenIndexShowcaseGallery2Context(false);
    setOpenGalleryContext(false);
    setFourGalleryContext(false);
    if (document.fullscreenElement) {
      document.exitFullscreen();
    }
    onCloseRef.current?.();
  }

  function showNext() {
    sliderRef.current?.slickNext();
  }

  function showPrevious() {
    sliderRef.current?.slickPrev();
  }

  useEffect(() => {
    const previousOverflow = document.body.style.overflowY;
    document.body.style.overflowY = "hidden";
    dialogRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflowY = previousOverflow;
    };
    // Mount-only: the dialog owns keyboard and scroll lock for its lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onBackdropClick(event: React.MouseEvent<HTMLElement>) {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    const target = event.target as HTMLElement;
    if (target.closest("img, button, a")) return;
    handleClose();
  }

  function onTouchStart(event: React.TouchEvent) {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  }

  function onTouchEnd(event: React.TouchEvent) {
    if (touchStartX.current == null) return;
    const dx = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    swiped.current = true;
    if (dx < 0) showNext();
    else showPrevious();
  }

  return (
    <section
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={labels.dialog}
      tabIndex={-1}
      className="fixed !inset-0 w-screen !h-screen bg-black z-[1000] overflow-y-hidden outline-none"
      onClick={onBackdropClick}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="mx-auto w-full">
        <div className="flex justify-end mr-4 absolute w-full z-[100]">
          <div className="inline-block ml-auto">
            <div className="rounded-md bg-grey2 flex justify-end items-center gap-2 mt-6 m-4 landscape:mt-3 landscape:m-3 landscape:z-[10000] landscape:flex-col-reverse">
              <FullscreenButton />
              <button
                type="button"
                onClick={() => handleClose()}
                aria-label={labels.close}
                className="text-white cursor-pointer p-2 close-button"
              >
                <RxCross2 className="text-2xl text-dark_blue_black hover:scale-150 transition-scale duration-300" />
              </button>
            </div>
          </div>
        </div>
        <div className="h-screen flex items-center justify-center">
          <div className="w-screen m-auto landscape:m-0">
            <div className="mx-auto z-50 flex justify-center landscape:inline-block mb-3 sm:mb-10">
              <div className="block text-white landscape:pl-3 landscape:pt-3 landscape:absolute landscape:inline-block landscape:top-0">
                {currentSlide + 1}/{totalImages}
              </div>
            </div>
            <Slider ref={sliderRef} {...settings}>
              {library.map((image, index) => (
                <div key={index} className="my-auto">
                  <div className="flex items-center justify-center relative m-auto overflow-hidden px-12">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      sizes="100vw"
                      {...(typeof image.src === "string"
                        ? { width: image.width || 1600, height: image.height || 1067 }
                        : { placeholder: "blur" as const })}
                      className="object-contain max-h-[85vh] max-w-[95vw] w-auto h-auto m-auto"
                    />
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
