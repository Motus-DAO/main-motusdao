import type { Metadata } from "next";
import { ProfessionalsView } from "@/components/audience/ProfessionalsView";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { messages } from "@/lib/messages";
import { PROFESSIONALS_PATH, SITE_NAME, SITE_URL } from "@/lib/site";

const title = messages.en.pathProsTitle;
const description =
  "Community, Academia, supervision, and digital practice tools for psychologists and PSMs. MotusDAO does not issue a license or guarantee patients, income, or clinical outcomes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: PROFESSIONALS_PATH,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_MX"],
    url: `${SITE_URL}${PROFESSIONALS_PATH}`,
    siteName: SITE_NAME,
    title: `${title} · ${SITE_NAME}`,
    description,
    images: [
      {
        url: "/ecosystem/academia.jpg",
        width: 1024,
        height: 463,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} · ${SITE_NAME}`,
    description,
    images: ["/ecosystem/academia.jpg"],
  },
};

export default function ProfessionalsPage() {
  return (
    <>
      <PageJsonLd
        path={PROFESSIONALS_PATH}
        name={`${title} · ${SITE_NAME}`}
        description={description}
        faq={[
          { q: messages.en.prosFaq1Q, a: messages.en.prosFaq1A },
          { q: messages.en.prosFaq2Q, a: messages.en.prosFaq2A },
          { q: messages.en.prosFaq3Q, a: messages.en.prosFaq3A },
          { q: messages.en.prosFaq4Q, a: messages.en.prosFaq4A },
        ]}
      />
      <ProfessionalsView />
    </>
  );
}
