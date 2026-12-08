import { getAccommodationData } from "@/lib/acommodation";
import PropertyCard from "./PropertyCard";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";

function Acommodation() {
  const localeActive = useLocale();
  const messages = useSiteMessages();
  const AccommodationsData = getAccommodationData(localeActive, messages);
  return (
    <section className="bg-gray-100 py-10">
      <div className="container">
        <div className="w-6xl flex flex-col gap-3 pb-10">
          <p className="text-pink font-semibold uppercase tracking-widest">
            {AccommodationsData.data[0].subtitle}
          </p>
          <h2 className="font-bold text-2xl sm:text-3xl text-dark_blue_black">
            {AccommodationsData.data[0].title}
          </h2>
        </div>
        <div className="w-full flex justify-center items-center">
          <PropertyCard />
        </div>
      </div>
    </section>
  );
}

export default Acommodation;
