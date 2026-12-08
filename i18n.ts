import { notFound } from "next/navigation";
import { getRequestConfig } from "next-intl/server";
import type { AbstractIntlMessages } from "next-intl";
import { loadLocaleContent } from "@/lib/cms/content";

const locales = ["en", "de", "hr", "it"];

export default getRequestConfig(async ({ locale }) => {
  if (!locales.includes(locale as string)) notFound();

  return {
    messages: (await loadLocaleContent(locale as string)) as unknown as AbstractIntlMessages,
  };
});
