import { getLocationsData } from "@/lib/LocationToVisit";
import { Link } from "@/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";
import Markdown from "react-markdown";

function About() {
  const a = useTranslations("About");
  const t = useTranslations("Titles");
  const localeActive = useLocale();
  const messages = useSiteMessages();
  const LocationsData = getLocationsData(localeActive, messages);

  return (
    <section className="pt-20 Visit" id="about">
      <div className="container">
        <h1 className="flex justify-center font-arbutus text-3xl sm:text-4xl font-bold text-dark_blue_black">
          {t("homepage_title")}
        </h1>
        <div className="pt-10">
          <Markdown>{a("des")}</Markdown>
          <Markdown>{a("des2")}</Markdown>
          <br />
          <h2 className="font-ExtraBold text-lg">
            <Markdown>{a("the_space.title")}</Markdown>
          </h2>
          <Markdown>{a("the_space.des")}</Markdown>
          <br />
          <Markdown>{a("the_space.des2")}</Markdown>
          <br />
          <h2 className="font-ExtraBold text-lg">{a("guest_access.title")}</h2>
          <p>{a("guest_access.des")}</p>
          <nav
            aria-label={messages.Ui.exploreLabel}
            className="flex flex-wrap gap-x-5 gap-y-2 pt-6"
          >
            {messages.Ui.explore.map((item) => (
              <Link key={item.href} href={item.href} className="underline font-semibold">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="pt-5">
          <h2 className="font-ExtraBold">{a("locations.title")}</h2>
          <ul className="list-disc	p-3 pl-8">
            {LocationsData.locations.map((item, index) => (
              <li key={index} className="mb-2 Visit">
                {item.placeToVisit} {item.des}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
