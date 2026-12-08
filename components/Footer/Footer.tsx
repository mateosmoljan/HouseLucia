import Image from "next/image";
import SSL from "@/public/assets/images/ssl.png";
import "./footer.css";
import { Link } from "@/navigation";
import FooterSvg from "./FooterSvg";
import { useTranslations } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";

const houseLinks = [
  { href: "/house-lucia", index: 0 },
  { href: "/pricelist", index: 1 },
  { href: "/photogallery", index: 2 },
  { href: "/surroundings", index: 3 },
  { href: "/events", index: 4 },
  { href: "/contact", index: 5 },
];

function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Navigation");
  const fixed = useSiteMessages().Fixed;
  const navLinks = nav.raw("navlinks") as string[];
  return (
    <section className="flex relative justify-center bg-dark_blue_black xl:px-20 pb-10 xl:pb-20 ">
      <FooterSvg />
      <div className="pt-8 max-w-screen-2xl grid w-full text-white sm:grid-cols-2 gap-y-8 lg:grid-cols-4 place-items-center">
        <div className="h-full relative pl-5 sm:pl-0 w-full sm:w-3/5 lg:w-auto">
          <div className="space-y-4 ">
            <Image src={SSL} alt={fixed.sslAlt} width={200} />
            <p>{t("year")}</p>
            <p>{t("rights")}</p>
            {/* <p className="">
              <a
                href="https://www.boostweb.io"
                className="!text-white hover:!text-yellow"
              >
                {t("created_by")}
              </a>
            </p> */}
          </div>
        </div>
        <div className="w-full h-full relative pl-5 sm:pl-0 sm:w-3/5 lg:w-auto">
          <h2 className="font-bold uppercase text-xl pb-5">
            {t("Discover.title")}
          </h2>
          <ul className="space-y-4 !text-white">
            {houseLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="!text-white underline hover:!text-yellow"
                >
                  {navLinks[item.index]}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="https://www.vodnjanski.info/"
                target="_blank"
                rel="noopener noreferrer"
                className="!text-white underline hover:!text-yellow"
              >
                {t("Discover.list.Pula")}
              </Link>
            </li>
            <li>
              <Link
                href="https://www.istra.hr/"
                target="_blank"
                rel="noopener noreferrer"
                className="!text-white underline hover:!text-yellow"
              >
                {t("Discover.list.Guide")}
              </Link>
            </li>
          </ul>
        </div>
        <div className="h-full relative pl-5 sm:pl-0 w-full sm:w-3/5 lg:w-auto">
          <h2 className="font-bold uppercase text-xl pb-5">
            {t("Contact_Us.title")}
          </h2>
          <ul className="space-y-4">
            <li>{fixed.footer.personName}</li>
            <li>{fixed.footer.address}</li>
            {/* <li>+(385) 98 263 136</li> */}
            <li>
              <a
                href={`mailto:${fixed.footer.email}`}
                className="!text-white underline hover:!text-yellow"
              >
                {fixed.footer.email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-bold uppercase text-xl pb-5">
            {t("Contact_Us.title")}
          </h2>
          <ul className="space-y-4">
            <li>
              <a
                href="https://www.facebook.com/share/1ChpqK9FBc/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="!text-white hover:!text-yellow"
              >
                {fixed.footer.facebook}
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/houseluciavodnjan?igsh=MWZ1b2dsbnRyY2d2bg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="!text-white hover:!text-yellow"
              >
                {fixed.footer.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Footer;
