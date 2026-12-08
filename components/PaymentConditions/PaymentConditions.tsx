import { getPaymentConditionsData } from "@/lib/paymentConditions";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";
import Markdown from "react-markdown";

function PaymentConditions() {
  const localeActive = useLocale();
  const messages = useSiteMessages();
  const PaymentConditionsData = getPaymentConditionsData(localeActive, messages);

  return (
    <div>
      <div className="flex flex-col gap-5 mb-5">
        {/* <p>{PaymentConditionsData.data[0].des}</p> */}
        <p>
          <Markdown>{PaymentConditionsData.data[0].des2}</Markdown>
        </p>
        <p>
          <Markdown>{PaymentConditionsData.data[0].des3}</Markdown>
        </p>
        <p>
          <Markdown>{PaymentConditionsData.data[0].des4}</Markdown>
        </p>
        <p>
          <Markdown>{PaymentConditionsData.data[0].des5}</Markdown>
        </p>
        <p>
          <Markdown>{PaymentConditionsData.data[0].des6}</Markdown>
        </p>
      </div>
      <div>
        <p className="font-titleBold">{PaymentConditionsData.data[0].title2}</p>
        <ul>
          {messages.Fixed.payments.map((method) => (
            <li key={method}>{method}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default PaymentConditions;
