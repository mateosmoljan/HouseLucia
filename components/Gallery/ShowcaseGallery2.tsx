"use client";
import Image from "next/image";
import { createContext, useContext, useState } from "react";
import { MdPhotoCamera } from "react-icons/md";
import { TouristImageData } from "@/lib/TouristImageData";
import Gallery from "./Gallery";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";
import { getTitleData } from "@/lib/title";
import { blurProps, useMedia } from "@/components/cms/MediaProvider";

export type AppContextType = {
  openIndexShowcaseGallery2Context: boolean;
  setOpenIndexShowcaseGallery2Context: (_value: boolean) => void;
};

export const AppContext = createContext<AppContextType>({
  openIndexShowcaseGallery2Context: false,
  setOpenIndexShowcaseGallery2Context: (_value: boolean) => {},
});

export const useShowcaseGallery2Context = () => useContext(AppContext);
function ShowcaseGallery2() {
  const [
    openIndexShowcaseGallery2Context,
    setOpenIndexShowcaseGallery2Context,
  ] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const handleImageClick = (index: number) => {
    setOpenIndexShowcaseGallery2Context(true);
    setActiveIndex(index);
  };
  const localeActive = useLocale();
  const messages = useSiteMessages();
  const TitleData = getTitleData(localeActive, messages);
  const images = useMedia("vodnjan") ?? TouristImageData;

  return (
    <section>
      <div className="container py-10">
        <div className="w-6xl flex flex-col gap-3 pb-10">
          <p className="text-pink font-semibold uppercase tracking-widest">
            {TitleData.data[0].subtitle2}
          </p>
          <h2 className="font-bold text-2xl sm:text-3xl text-dark_blue_black">
            {TitleData.data[0].title5}
          </h2>
        </div>
        <AppContext.Provider
          value={{
            openIndexShowcaseGallery2Context,
            setOpenIndexShowcaseGallery2Context,
          }}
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

          {openIndexShowcaseGallery2Context && (
            <Gallery library={images} initIndex={activeIndex} />
          )}
        </AppContext.Provider>
      </div>
    </section>
  );
}

export default ShowcaseGallery2;
