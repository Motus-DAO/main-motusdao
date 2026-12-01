import type { Metadata } from "next";
import { CommunityInvestorsView } from "@/components/community/CommunityInvestorsView";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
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

export default function CommunityInvestorsPage() {
  return (
    <>
      <PageJsonLd
        path={COMMUNITY_PATH}
        name={`${title} · ${SITE_NAME}`}
        description={description}
        faq={[
          { q: messages.en.communityFaq1Q, a: messages.en.communityFaq1A },
          { q: messages.en.communityFaq2Q, a: messages.en.communityFaq2A },
          { q: messages.en.communityFaq3Q, a: messages.en.communityFaq3A },
          { q: messages.en.communityFaq4Q, a: messages.en.communityFaq4A },
        ]}
      />
      <CommunityInvestorsView />
    </>
  );
}
