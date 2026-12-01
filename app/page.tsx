import { HomeView } from "@/components/home/HomeView";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { messages } from "@/lib/messages";
import { SITE_NAME } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <PageJsonLd
        path="/"
        name={`${SITE_NAME} — ${messages.en.heroHeadline}`}
        description={messages.en.answerBody}
        faq={[
          { q: messages.en.faq1Q, a: messages.en.faq1A },
          { q: messages.en.faq2Q, a: messages.en.faq2A },
          { q: messages.en.faq3Q, a: messages.en.faq3A },
          { q: messages.en.faq4Q, a: messages.en.faq4A },
        ]}
      />
      <HomeView />
    </>
  );
}
