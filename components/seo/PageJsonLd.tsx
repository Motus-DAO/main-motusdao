import { SITE_NAME, SITE_URL } from "@/lib/site";

type FaqItem = {
  q: string;
  a: string;
};

type PageJsonLdProps = {
  path: string;
  name: string;
  description: string;
  faq?: readonly FaqItem[];
};

/**
 * Per-route WebPage + optional FAQPage schema. The site-wide Organization
 * schema lives in the root layout; FAQ schema must match the visible page.
 */
export function PageJsonLd({
  path,
  name,
  description,
  faq = [],
}: PageJsonLdProps) {
  const url = `${SITE_URL}${path}`;

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url,
    inLanguage: ["en", "es"],
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  const faqPage =
    faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />
      {faqPage ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
        />
      ) : null}
    </>
  );
}
