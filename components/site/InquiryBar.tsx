"use client";

import { Link } from "@/navigation";
import { ui } from "@/lib/seo";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";

function InquiryBar() {
  const locale = useLocale();
  const pathname = usePathname();
  const labels = ui(locale);
  const onContact = pathname.includes("/contact");

  if (onContact) return null;

  return (
    <>
      <div className="h-16 lg:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-grey2 bg-white px-3 py-2 shadow-md lg:hidden">
        <div className="flex gap-2">
          <Link href="/contact" className="btn flex-1 justify-center">
            {labels.inquiryBook}
          </Link>
          <a
            href="mailto:houseluciainfo@gmail.com"
            className="btn-2 flex-1 justify-center"
          >
            {labels.inquiryEmail}
          </a>
        </div>
      </div>
    </>
  );
}

export default InquiryBar;
