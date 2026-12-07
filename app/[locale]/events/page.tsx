import EventsPageClient from "./EventsPageClient";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return pageMetadata(locale, "events");
}

export default function EventsPage() {
  return <EventsPageClient />;
}
