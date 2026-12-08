import React from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Arbutus_Slab, Poppins } from "next/font/google";
import Navbar from "@/components/Navigation/Navbar";
import Footer from "@/components/Footer/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics/GoogleAnalitics";
import JsonLd from "@/components/site/JsonLd";
import InquiryBar from "@/components/site/InquiryBar";
import { siteUrl, ui } from "@/lib/seo";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { MediaProvider } from "@/components/cms/MediaProvider";
import { getCustomMedia } from "@/lib/cms/media";

const arbutus = Arbutus_Slab({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-arbutus",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "House Lucia",
  icons: {
    icon: "/assets/images/logo.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: "Mateo Smoljan", url: "https://boostweb.io" }],
  creator: "Mateo Smoljan",
  publisher: "Mateo Smoljan",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const messages = await getMessages();
  const labels =
    (messages as { Ui?: ReturnType<typeof ui> }).Ui ?? ui(locale);
  let media = null;
  try {
    media = await getCustomMedia(locale);
  } catch {
    media = null;
  }

  return (
    <html lang={locale}>
      <body
        className={`${poppins.variable} font-poppins ${arbutus.variable} font-arbutus min-h-screen flex flex-col`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <MediaProvider media={media}>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-dark_blue_black"
          >
            {labels.skip}
          </a>
          <JsonLd />
          <Navbar />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
          <InquiryBar />
          <GoogleAnalytics />
          </MediaProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
