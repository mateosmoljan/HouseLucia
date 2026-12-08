import { getMessages } from "next-intl/server";
import type { LiveMessages } from "@/lib/cms/content";

async function Faq({ locale }: { locale: string }) {
  const messages = (await getMessages()) as unknown as LiveMessages;
  const faq = messages.Faq;
  const labels = messages.Ui;

  return (
    <section className="container pb-4" aria-labelledby="faq-heading">
      <h2
        id="faq-heading"
        className="font-bold text-2xl sm:text-3xl text-dark_blue_black text-center"
      >
        {faq.heading}
      </h2>
      <p className="text-center text-grey1 max-w-2xl mx-auto pt-3 pb-6">
        {labels.faqIntro}
      </p>
      <div className="max-w-3xl mx-auto">
        {faq.items.map((item) => (
          <details key={item.question} className="border-b border-grey2 py-3">
            <summary className="font-semibold text-dark_blue_black cursor-pointer">
              {item.question}
            </summary>
            <p className="pt-2 text-grey1">{item.answer}</p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          }),
        }}
      />
    </section>
  );
}

export default Faq;
