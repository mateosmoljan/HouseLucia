"use client";
import Image from "next/image";
import { createContext, useContext, useState } from "react";
import Gallery from "./Gallery";
import { MdPhotoCamera } from "react-icons/md";
import { getGalleryPageImages } from "@/lib/galleryPage";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";
import { getTitleData } from "@/lib/title";
import { blurProps, useMedia } from "@/components/cms/MediaProvider";

export type AppContextType = {
  openIndexPropertyGallery: boolean;
  setOpenIndexPropertyGallery: (_value: boolean) => void;
};

export const AppContext = createContext<AppContextType>({
  openIndexPropertyGallery: false,
  setOpenIndexPropertyGallery: (_value: boolean) => {},
});

export const usePropertyGalleryContext = () => useContext(AppContext);
function ShowcaseGallery() {
  const [openIndexPropertyGallery, setOpenIndexPropertyGallery] =
    useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const handleImageClick = (index: number) => {
    setOpenIndexPropertyGallery(true);
    setActiveIndex(index);
  };

  const localeActive = useLocale();
  const messages = useSiteMessages();
  const TitleData = getTitleData(localeActive, messages);
  const images = useMedia("house") ?? getGalleryPageImages(localeActive);

  return (
    <section>
      <div className="container py-10">
        <div className="w-6xl flex flex-col gap-3 pb-10">
          <p className="text-pink font-semibold uppercase tracking-widest">
            {messages.Fixed.houseGalleryKicker}
          </p>
          <h2 className="font-bold text-2xl sm:text-3xl text-dark_blue_black">
            {messages.Fixed.houseGalleryTitle}
          </h2>
        </div>
        <AppContext.Provider
          value={{ openIndexPropertyGallery, setOpenIndexPropertyGallery }}
        >
          <div className="flex w-full flex-col gap-3 overflow-hidden sm:h-96 sm:flex-row">
            {images.length > 0 && (
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-md sm:aspect-auto sm:h-full sm:w-1/2">
                <Image
                  src={images[0].src}
                  alt={images[0].alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  {...blurProps(images[0].src)}
                  className="cursor-pointer object-cover hover:opacity-90"
                  onClick={() => handleImageClick(0)}
                />
              </div>
            )}
            <div className="grid w-full grid-cols-2 gap-3 sm:h-full sm:min-h-0 sm:w-1/2">
              {images.slice(1, 5).map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-[3/2] min-h-0 w-full overflow-hidden rounded-md sm:aspect-auto sm:h-full"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    {...blurProps(image.src)}
                    className="cursor-pointer object-cover hover:opacity-90"
                    onClick={() => handleImageClick(index + 1)}
                  />
                  {index === 3 && (
                    <div className="absolute inline-block md:bottom-4 md:right-4 bottom-2 right-2 ">
                      <button
                        onClick={() => handleImageClick(0)}
                        className=" flex items-center p-2 sm:px-4 sm:py-2 rounded-md uppercase tracking-widest pxflex gap-2 !bg-grey2 !text-dark_blue_black font-Bold text-xs xl:text-sm"
                      >
                        <MdPhotoCamera />
                        <span>{TitleData.data[0].button}</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {openIndexPropertyGallery && (
            <Gallery
              library={images}
              initIndex={activeIndex}
            />
          )}
        </AppContext.Provider>
      </div>
    </section>
  );
}

export default ShowcaseGallery;
