import ShowcaseGallery from "@/components/Gallery/ShowcaseGallery";
import ShowcaseGallery2 from "@/components/Gallery/ShowcaseGallery2";
import NavPath from "@/components/NavPath/NavPath";
import SendMessage from "@/components/SendMessage/SendMessage";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return pageMetadata(locale, "photogallery");
}

function Photogallery({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations("Titles");
  const labels = useSiteMessages().Ui;
  return (
    <section className="pt-16 md:pt-14">
      <NavPath />
      <div className="">
        <h1 className="mt-12 font-ExtraBold text-center text-4xl text-dark_blue_black tracking-wider">
          {t("Photogallery")}
        </h1>
        <p className="container text-center text-grey1 max-w-3xl mx-auto">
          {labels.photoIntro}
        </p>
        <div>
          <div>
            <ShowcaseGallery />
          </div>
        </div>
        <div>
          <ShowcaseGallery2 />
        </div>
        <div className="mb-24">
          <SendMessage />
        </div>
      </div>
    </section>
  );
}

export default Photogallery;
