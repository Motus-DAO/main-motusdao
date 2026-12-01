import type { Metadata } from "next";
import { UsersView } from "@/components/audience/UsersView";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { messages } from "@/lib/messages";
import { SITE_NAME, SITE_URL, USERS_PATH } from "@/lib/site";

const title = messages.en.pathUsersTitle;
const description =
  "Account, care profile, professional directory, and hybrid continuity for people seeking mental health support. MotusDAO is not emergency care; matching and outcomes are not guaranteed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: USERS_PATH,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_MX"],
    url: `${SITE_URL}${USERS_PATH}`,
    siteName: SITE_NAME,
    title: `${title} · ${SITE_NAME}`,
    description,
    images: [
      {
        url: "/ecosystem/users-door.jpg",
        width: 1024,
        height: 573,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} · ${SITE_NAME}`,
    description,
    images: ["/ecosystem/users-door.jpg"],
  },
};

export default function UsersPage() {
  return (
    <>
      <PageJsonLd
        path={USERS_PATH}
        name={`${title} · ${SITE_NAME}`}
        description={description}
        faq={[
          { q: messages.en.usersFaq1Q, a: messages.en.usersFaq1A },
          { q: messages.en.usersFaq2Q, a: messages.en.usersFaq2A },
          { q: messages.en.usersFaq3Q, a: messages.en.usersFaq3A },
          { q: messages.en.usersFaq4Q, a: messages.en.usersFaq4A },
        ]}
      />
      <UsersView />
    </>
  );
}
