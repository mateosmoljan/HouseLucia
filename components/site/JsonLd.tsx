import { lodgingJsonLd } from "@/lib/seo";

function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingJsonLd()) }}
    />
  );
}

export default JsonLd;
