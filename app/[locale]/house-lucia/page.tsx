import HouseLuciaClient from "./HouseLuciaClient";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return pageMetadata(locale, "house");
}

function HouseLuciaPage() {
  return <HouseLuciaClient />;
}

export default HouseLuciaPage;
