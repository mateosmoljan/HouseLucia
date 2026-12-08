"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { SwiperNavButtonsAcommodation } from "./SwiperNavButtonsAcommodation";
import { PropertyGalleryLib } from "@/lib/property_gallery";
import { blurProps, useMedia } from "@/components/cms/MediaProvider";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";
import { getAccommodationData } from "@/lib/acommodation";
import { Link } from "@/navigation";

function PropertyCard() {
  const localeActive = useLocale();
  const messages = useSiteMessages();
  const AccommodationsData = getAccommodationData(localeActive, messages);
  const images = useMedia("villa") ?? PropertyGalleryLib.images;
  return (
    <div className=" md:w-3/5 lg:w-1/2 shadow-md hover:shadow-xl custom_border rounded-md z-10 w-full overflow-hidden">
      <Swiper
        loop={true}
        spaceBetween={0}
        effect={"fade"}
        modules={[EffectFade]}
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-60 w-full overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                {...blurProps(image.src)}
                className="object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
        <SwiperNavButtonsAcommodation />
      </Swiper>
      <div className="p-3">
        <h3 className="font-black text-xl font-arbutus">
          <Link
            href="/house-lucia"
            className="!text-dark_blue_black hover:!text-yellow"
          >
            {AccommodationsData.data[0].card_title}
          </Link>
        </h3>
        <p className="text-sm">{AccommodationsData.data[0].card_des}</p>
        <p className="text-sm">
          {AccommodationsData.data[0].card_des2}{" "}
          <span className="font-bold text-yellow text-xl">{messages.Fixed.nightPrice}</span>{" "}
          {AccommodationsData.data[0].card_des3}
        </p>
      </div>
    </div>
  );
}

export default PropertyCard;
