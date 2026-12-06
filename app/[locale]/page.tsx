import About from "@/components/About/About";
import HeadSwiper from "@/components/HeadSwiper/HeadSwiper";
import SendMessage from "@/components/SendMessage/SendMessage";
import React from "react";
import NavPath from "@/components/NavPath/NavPath";
import Faq from "@/components/site/Faq";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import dynamic from "next/dynamic";

const Distances = dynamic(() => import("@/components/About/Distances"));
const Acommodation = dynamic(
  () => import("@/components/Accommodations/Accommodation")
);
const Photogalleries = dynamic(
  () => import("@/components/Gallery/Photogalleries")
);
const TouristGuide = dynamic(
  () => import("@/components/TouristGuide/TouristGuide")
);

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return pageMetadata(locale, "home");
}

function Home({ params: { locale } }: { params: { locale: string } }) {
  return (
    <div>
      <HeadSwiper />
      <div>
        <NavPath homePage={true} />
        <About />
        <Distances />
        <Acommodation />
        <Photogalleries />
        <TouristGuide />
        <Faq locale={locale} />
        <div className="mb-24">
          <SendMessage />
        </div>
      </div>
    </div>
  );
}

export default Home;
