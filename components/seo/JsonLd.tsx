import { LINKS, SITE_NAME, SITE_URL } from "@/lib/site";
import { messages } from "@/lib/messages";

/** Site-wide Organization schema. Page-level schema lives in PageJsonLd. */
export function JsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description: messages.en.answerBody,
    sameAs: [LINKS.hub, LINKS.psychat, LINKS.mcp],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
    />
  );
}
