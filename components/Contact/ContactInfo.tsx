import { getContactData } from "@/lib/contact";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";

function ContactInfo() {
  const localeActive = useLocale();
  const messages = useSiteMessages();
  const ContactData = getContactData(localeActive, messages);
  return (
    <section className="sticky top-14 sm:px-3">
      <div className=" rounded-md custom_border shadow-md px-4 pt-8 pb-5 hover:shadow-xl">
        <div className="ml-4 mb-4">
          <h2 className="mb-4 font-titleBold text-xl">{messages.Fixed.contact.personName}</h2>
          <span className="text-sm">
            ( {messages.Fixed.contact.role} )
          </span>
        </div>
        <div>
          <ul className="flex flex-col gap-3">
            <li>
              <address className="not-italic">
                {messages.Fixed.contact.addressLabel}{" "}
                <span className="font-Bold">{messages.Fixed.contact.address}</span>
              </address>
            </li>
            {/* <li> */}
            {/* {ContactData.data[0].mobile} */}
            {/* Mobile:{" "}
              <span className="text-yellow font-Bold">+(385) 98 263 136</span>
            </li> */}
            <li>
              {messages.Fixed.contact.emailWord}{" "}
              <a
                href={`mailto:${messages.Fixed.contact.email}`}
                className="font-Bold text-yellow"
              >
                {messages.Fixed.contact.email}
              </a>
            </li>
            <li>
              {/* {ContactData.data[0].we_speak} */}
              {messages.Fixed.contact.weSpeak}
            </li>
            <li className="font-Bold">{messages.Fixed.contact.languages}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ContactInfo;
