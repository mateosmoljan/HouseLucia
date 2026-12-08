import { getTouristGuideData } from "@/lib/TouristImageData";
import TouristSwiper from "./TouristSwiper";
import "./touristguide.css";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";

function TouristGuide() {
  const localeActive = useLocale();
  const messages = useSiteMessages();
  const PhotogalleriesData = getTouristGuideData(localeActive, messages);
  return (
    <>
      <section className="py-10 bg-gray-100 Tourist">
        <div className="container">
          <div className="w-6xl flex flex-col gap-3 pb-10">
            <p className="text-pink font-semibold uppercase tracking-widest">
              {PhotogalleriesData.data[0].subtitle}
            </p>
            <h2 className="font-bold text-4xl sm:text-3xl text-dark_blue_black">
              {PhotogalleriesData.data[0].title}
            </h2>
          </div>
          <TouristSwiper />
        </div>
      </section>
    </>
  );
}

export default TouristGuide;
