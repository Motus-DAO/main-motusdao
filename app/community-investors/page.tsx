import type { Metadata } from "next";
import { CommunityInvestorsView } from "@/components/community/CommunityInvestorsView";
import { messages } from "@/lib/messages";
import { COMMUNITY_PATH, SITE_NAME, SITE_URL } from "@/lib/site";

const title = messages.en.pathCommunityTitle;
const description =
  "Agents, infrastructure, and long-horizon partnerships for the MotusDAO care network. No promised returns. This page is not an offer of securities.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: COMMUNITY_PATH,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_MX"],
    url: `${SITE_URL}${COMMUNITY_PATH}`,
    siteName: SITE_NAME,
    title: `${title} · ${SITE_NAME}`,
    description,
    images: [
      {
        url: "/ecosystem/community-door.jpg",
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
    images: ["/ecosystem/community-door.jpg"],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: messages.en.communityFaq1Q,
      acceptedAnswer: {
        "@type": "Answer",
        text: messages.en.communityFaq1A,
      },
    },
    {
      "@type": "Question",
      name: messages.en.communityFaq2Q,
      acceptedAnswer: {
        "@type": "Answer",
        text: messages.en.communityFaq2A,
      },
    },
    {
      "@type": "Question",
      name: messages.en.communityFaq3Q,
      acceptedAnswer: {
        "@type": "Answer",
        text: messages.en.communityFaq3A,
      },
    },
    {
      "@type": "Question",
      name: messages.en.communityFaq4Q,
      acceptedAnswer: {
        "@type": "Answer",
        text: messages.en.communityFaq4A,
      },
    },
  ],
};

export default function CommunityInvestorsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <CommunityInvestorsView />
    </>
  );
}
