"use client";

import {
  HeartHandshake,
  LifeBuoy,
  Lock,
  Scale,
  Sparkles,
  UserRound,
} from "lucide-react";
import {
  AudienceLanding,
  type AudienceLink,
} from "@/components/audience/AudienceLanding";
import { useSite } from "@/components/providers/SiteProviders";
import { LINKS } from "@/lib/site";

export function UsersView() {
  const { t } = useSite();

  const heroPrimary: AudienceLink = {
    label: t("usersHeroPrimary"),
    href: LINKS.hub,
    external: true,
    location: "users_hero",
  };
  const heroSecondary: AudienceLink = {
    label: t("usersHeroSecondary"),
    href: "/#explora",
    location: "users_hero",
  };

  return (
    <AudienceLanding
      label={t("pathUsersTitle")}
      hero={{
        title: t("usersHeroTitle"),
        support: t("usersHeroSupport"),
        note: t("usersHeroNote"),
        primary: heroPrimary,
        secondary: heroSecondary,
        image: "/ecosystem/users-door.jpg",
        imageAlt: t("pathUsersImageAlt"),
        chips: [
          t("pathUsersChip1"),
          t("pathUsersChip2"),
          t("pathUsersChip3"),
        ],
      }}
      pillars={{
        label: t("usersPillarsLabel"),
        title: t("usersPillarsTitle"),
        support: t("usersPillarsSupport"),
        items: [
          {
            icon: UserRound,
            title: t("usersPillar1Title"),
            body: t("usersPillar1Body"),
            link: {
              label: t("usersPillar1Cta"),
              href: LINKS.hub,
              external: true,
              location: "users_pillars",
            },
          },
          {
            icon: HeartHandshake,
            title: t("usersPillar2Title"),
            body: t("usersPillar2Body"),
            link: {
              label: t("usersPillar2Cta"),
              href: LINKS.hub,
              external: true,
              location: "users_pillars",
            },
          },
          {
            icon: Sparkles,
            title: t("usersPillar3Title"),
            body: t("usersPillar3Body"),
            link: {
              label: t("usersPillar3Cta"),
              href: LINKS.psychat,
              external: true,
              location: "users_pillars",
            },
          },
        ],
      }}
      steps={{
        id: "empieza",
        label: t("usersStepsLabel"),
        title: t("usersStepsTitle"),
        support: t("usersStepsSupport"),
        asideLink: {
          label: t("usersHeroSecondary"),
          href: "/#explora",
          location: "users_steps",
        },
        note: t("usersStepsNote"),
        items: [
          {
            meta: t("usersStep1Meta"),
            title: t("usersStep1Title"),
            body: t("usersStep1Body"),
          },
          {
            meta: t("usersStep2Meta"),
            title: t("usersStep2Title"),
            body: t("usersStep2Body"),
          },
          {
            meta: t("usersStep3Meta"),
            title: t("usersStep3Title"),
            body: t("usersStep3Body"),
          },
        ],
      }}
      guardrails={{
        id: "limites",
        label: t("usersGuardrailsLabel"),
        title: t("usersGuardrailsTitle"),
        support: t("usersGuardrailsSupport"),
        note: t("usersGuardrailsNote"),
        items: [
          {
            icon: LifeBuoy,
            title: t("usersGuardrail1Title"),
            body: t("usersGuardrail1Body"),
          },
          {
            icon: Sparkles,
            title: t("usersGuardrail2Title"),
            body: t("usersGuardrail2Body"),
          },
          {
            icon: Lock,
            title: t("usersGuardrail3Title"),
            body: t("usersGuardrail3Body"),
          },
          {
            icon: Scale,
            title: t("usersGuardrail4Title"),
            body: t("usersGuardrail4Body"),
          },
        ],
      }}
      faq={{
        label: t("usersFaqLabel"),
        title: t("usersFaqTitle"),
        items: [
          { q: t("usersFaq1Q"), a: t("usersFaq1A") },
          { q: t("usersFaq2Q"), a: t("usersFaq2A") },
          { q: t("usersFaq3Q"), a: t("usersFaq3A") },
          { q: t("usersFaq4Q"), a: t("usersFaq4A") },
        ],
      }}
      final={{
        label: t("usersStepsLabel"),
        title: t("usersFinalTitle"),
        support: t("usersFinalSupport"),
        primary: {
          label: t("usersFinalPrimary"),
          href: LINKS.hub,
          external: true,
          location: "users_final",
        },
        secondary: {
          label: t("usersFinalSecondary"),
          href: "/#explora",
          location: "users_final",
        },
      }}
    />
  );
}
