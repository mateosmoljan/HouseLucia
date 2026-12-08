"use client";
import { Link } from "@/navigation";
import { usePathname } from "next/navigation";
import { FaHome } from "react-icons/fa";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";
import {
  breadcrumbJsonLd,
  pageFromPathname,
} from "@/lib/seo";

type Props = {
  homePage?: boolean;
};
function NavPath({ homePage = false }: Props) {
  const pathname = usePathname();
  const locale = useLocale();
  const messages = useSiteMessages();
  const labels = messages.Ui;
  const page = pageFromPathname(pathname);
  const current = messages.Seo[page].crumb;

  return (
    <nav className="b bg-gray-100 py-3 px-4 sm:px-8" aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 container">
        <li>
          <Link href="/" className="text-dark_blue_black" aria-label={labels.home}>
            <FaHome />
          </Link>
        </li>
        {!homePage && (
          <li className="flex items-center gap-2" aria-current="page">
            <span className="text-xl" aria-hidden="true">
              {">"}
            </span>
            <span className="text-dark_blue_black">{current}</span>
          </li>
        )}
      </ol>
      {!homePage && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              breadcrumbJsonLd(locale, page, { home: labels.home, current })
            ),
          }}
        />
      )}
    </nav>
  );
}

export default NavPath;
