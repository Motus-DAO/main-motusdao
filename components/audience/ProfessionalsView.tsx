"use client";

import {
  GraduationCap,
  Lock,
  Scale,
  Server,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import {
  AudienceLanding,
  type AudienceLink,
} from "@/components/audience/AudienceLanding";
import { useSite } from "@/components/providers/SiteProviders";
import { LINKS } from "@/lib/site";

export function ProfessionalsView() {
  const { t } = useSite();

  const heroPrimary: AudienceLink = {
    label: t("prosHeroPrimary"),
    href: LINKS.academia,
    external: true,
    location: "professionals_hero",
  };
  const heroSecondary: AudienceLink = {
    label: t("prosHeroSecondary"),
    href: "/#explora",
    location: "professionals_hero",
  };

  return (
    <AudienceLanding
      label={t("pathProsTitle")}
      hero={{
        title: t("prosHeroTitle"),
        support: t("prosHeroSupport"),
        note: t("prosHeroNote"),
        primary: heroPrimary,
        secondary: heroSecondary,
        image: "/ecosystem/academia.jpg",
        imageAlt: t("pathProsImageAlt"),
        chips: [
          t("pathProsChip1"),
          t("pathProsChip2"),
          t("pathProsChip3"),
        ],
      }}
      pillars={{
        label: t("prosPillarsLabel"),
        title: t("prosPillarsTitle"),
        support: t("prosPillarsSupport"),
        items: [
          {
            icon: UsersRound,
            title: t("prosPillar1Title"),
            body: t("prosPillar1Body"),
            link: {
              label: t("prosPillar1Cta"),
              href: "#ruta",
              location: "professionals_pillars",
            },
          },
          {
            icon: GraduationCap,
            title: t("prosPillar2Title"),
            body: t("prosPillar2Body"),
            link: {
              label: t("prosPillar2Cta"),
              href: LINKS.academia,
              external: true,
              location: "professionals_pillars",
            },
          },
          {
            icon: Server,
            title: t("prosPillar3Title"),
            body: t("prosPillar3Body"),
            link: {
              label: t("prosPillar3Cta"),
              href: LINKS.hub,
              external: true,
              location: "professionals_pillars",
            },
          },
        ],
      }}
      steps={{
        id: "ruta",
        label: t("prosRouteLabel"),
        title: t("prosRouteTitle"),
        support: t("prosRouteSupport"),
        asideLink: {
          label: t("prosHeroSecondary"),
          href: "/#explora",
          location: "professionals_steps",
        },
        note: t("prosRouteNote"),
        items: [
          {
            meta: t("prosRoute1Meta"),
            title: t("prosRoute1Title"),
            body: t("prosRoute1Body"),
          },
          {
            meta: t("prosRoute2Meta"),
            title: t("prosRoute2Title"),
            body: t("prosRoute2Body"),
          },
          {
            meta: t("prosRoute3Meta"),
            title: t("prosRoute3Title"),
            body: t("prosRoute3Body"),
          },
          {
            meta: t("prosRoute4Meta"),
            title: t("prosRoute4Title"),
            body: t("prosRoute4Body"),
          },
          {
            meta: t("prosRoute5Meta"),
            title: t("prosRoute5Title"),
            body: t("prosRoute5Body"),
          },
        ],
      }}
      guardrails={{
        id: "limites",
        label: t("prosGuardrailsLabel"),
        title: t("prosGuardrailsTitle"),
        support: t("prosGuardrailsSupport"),
        note: t("prosGuardrailsNote"),
        items: [
          {
            icon: UsersRound,
            title: t("prosGuardrail1Title"),
            body: t("prosGuardrail1Body"),
          },
          {
            icon: ShieldCheck,
            title: t("prosGuardrail2Title"),
            body: t("prosGuardrail2Body"),
          },
          {
            icon: Sparkles,
            title: t("prosGuardrail3Title"),
            body: t("prosGuardrail3Body"),
          },
          {
            icon: Lock,
            title: t("prosGuardrail4Title"),
            body: t("prosGuardrail4Body"),
          },
        ],
      }}
      faq={{
        label: t("prosFaqLabel"),
        title: t("prosFaqTitle"),
        items: [
          { q: t("prosFaq1Q"), a: t("prosFaq1A") },
          { q: t("prosFaq2Q"), a: t("prosFaq2A") },
          { q: t("prosFaq3Q"), a: t("prosFaq3A") },
          { q: t("prosFaq4Q"), a: t("prosFaq4A") },
        ],
      }}
      final={{
        label: t("prosRouteLabel"),
        title: t("prosFinalTitle"),
        support: t("prosFinalSupport"),
        primary: {
          label: t("prosFinalPrimary"),
          href: LINKS.academia,
          external: true,
          location: "professionals_final",
        },
        secondary: {
          label: t("prosFinalSecondary"),
          href: "/#explora",
          location: "professionals_final",
        },
      }}
    />
  );
}
