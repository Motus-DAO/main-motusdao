"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Network,
  Scale,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useSite } from "@/components/providers/SiteProviders";
import { LINKS } from "@/lib/site";
import { trackCta } from "@/lib/track-cta";

export function CommunityInvestorsView() {
  const { t } = useSite();

  const pillars = [
    {
      icon: Network,
      title: t("communityAgentsTitle"),
      body: t("communityAgentsBody"),
      href: LINKS.agents,
      cta: t("communityAgentsCta"),
      external: true,
    },
    {
      icon: Server,
      title: t("communityInfraTitle"),
      body: t("communityInfraBody"),
      href: LINKS.hub,
      cta: t("communityInfraCta"),
      external: true,
    },
    {
      icon: Scale,
      title: t("communityGovTitle"),
      body: t("communityGovBody"),
      href: "#salvaguardas",
      cta: t("communityGovCta"),
      external: false,
    },
  ] as const;

  const ways = [
    {
      title: t("communityWay1Title"),
      meta: t("communityWay1Meta"),
      body: t("communityWay1Body"),
    },
    {
      title: t("communityWay2Title"),
      meta: t("communityWay2Meta"),
      body: t("communityWay2Body"),
    },
    {
      title: t("communityWay3Title"),
      meta: t("communityWay3Meta"),
      body: t("communityWay3Body"),
    },
  ] as const;

  const guardrails = [
    {
      icon: ShieldCheck,
      title: t("communityGuardrail1Title"),
      body: t("communityGuardrail1Body"),
    },
    {
      icon: Sparkles,
      title: t("communityGuardrail4Title"),
      body: t("communityGuardrail4Body"),
    },
    {
      icon: Server,
      title: t("communityGuardrail2Title"),
      body: t("communityGuardrail2Body"),
    },
    {
      icon: Scale,
      title: t("communityGuardrail3Title"),
      body: t("communityGuardrail3Body"),
    },
  ] as const;

  const faqs = [
    { q: t("communityFaq1Q"), a: t("communityFaq1A") },
    { q: t("communityFaq2Q"), a: t("communityFaq2A") },
    { q: t("communityFaq3Q"), a: t("communityFaq3A") },
    { q: t("communityFaq4Q"), a: t("communityFaq4A") },
  ] as const;

  const chips = [
    t("pathCommunityChip1"),
    t("pathCommunityChip2"),
    t("pathCommunityChip3"),
  ];

  return (
    <div id="top" className="relative z-10">
      <div className="network-atmosphere" aria-hidden />

      <SiteHeader />

      <main>
        {/* Hero — who sustains the network, plus the door back to the tri-path */}
        <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.1fr_0.9fr] md:gap-14 md:px-8">
            <div className="animate-fade-up">
              <p className="section-label">{t("pathCommunityTitle")}</p>
              <h1
                className="max-w-2xl font-heading font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: "var(--text-display)", lineHeight: 1.05 }}
              >
                {t("communityHeroTitle")}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">
                {t("communityHeroSupport")}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={LINKS.agents}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary gap-2"
                  onClick={() =>
                    trackCta(t("communityHeroPrimary"), {
                      href: LINKS.agents,
                      location: "community_hero",
                    })
                  }
                >
                  {t("communityHeroPrimary")}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
                <Link
                  href="/#explora"
                  className="btn-ghost"
                  onClick={() =>
                    trackCta(t("communityHeroSecondary"), {
                      href: "/#explora",
                      location: "community_hero",
                    })
                  }
                >
                  {t("communityHeroSecondary")}
                </Link>
              </div>
              <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]">
                <ShieldCheck
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-pink)]"
                  aria-hidden
                />
                {t("communityHeroNote")}
              </p>
            </div>

            <div className="animate-fade-up-delay relative">
              <div
                className="absolute -inset-6 rounded-[2.5rem] opacity-60 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(147,51,234,0.35), transparent 65%), radial-gradient(circle at 80% 90%, rgba(236,72,153,0.25), transparent 60%)",
                }}
                aria-hidden
              />
              <div className="glass-panel relative overflow-hidden rounded-[1.75rem] p-2">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.4rem]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/ecosystem/community-door.jpg"
                    alt={t("pathCommunityImageAlt")}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
                      MotusDAO
                    </p>
                    <p className="mt-1 font-heading text-lg font-semibold text-white md:text-xl">
                      {t("pathCommunityTitle")}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {chips.map((chip) => (
                        <li
                          key={chip}
                          className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/85 backdrop-blur-sm"
                        >
                          {chip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three layers of support */}
        <section
          id="sostener"
          className="scroll-mt-24 border-y border-[var(--border-default)] bg-[var(--bg-elevated)]"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <div className="max-w-2xl">
              <p className="section-label">{t("communityPillarsLabel")}</p>
              <h2
                className="font-heading font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: "var(--text-h2)" }}
              >
                {t("communityPillarsTitle")}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">
                {t("communityPillarsSupport")}
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className="glass-panel flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]">
                        <Icon
                          className="h-5 w-5 text-[var(--brand-pink)]"
                          aria-hidden
                        />
                      </span>
                      <span className="font-heading text-[11px] font-semibold tracking-[0.18em] text-[var(--text-muted)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-semibold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pillar.body}
                    </p>
                    <a
                      href={pillar.href}
                      {...(pillar.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#EC4899] transition-opacity hover:opacity-80"
                      onClick={() =>
                        trackCta(pillar.cta, {
                          href: pillar.href,
                          location: "community_pillars",
                        })
                      }
                    >
                      {pillar.cta}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Participation paths */}
        <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
            <div className="md:sticky md:top-28 md:self-start">
              <p className="section-label">{t("communityWaysLabel")}</p>
              <h2
                className="font-heading font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: "var(--text-h2)" }}
              >
                {t("communityWaysTitle")}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">
                {t("communityWaysSupport")}
              </p>
              <Link
                href="/#explora"
                className="mt-6 hidden items-center gap-1.5 text-sm font-semibold text-[#EC4899] transition-opacity hover:opacity-80 md:inline-flex"
              >
                {t("communityHeroSecondary")}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            <ol className="space-y-4">
              {ways.map((way, index) => (
                <li
                  key={way.title}
                  className="glass-panel group relative overflow-hidden p-6 md:p-7"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 font-heading text-sm font-bold text-gradient">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        {way.meta}
                      </p>
                      <h3 className="mt-1 font-heading text-lg font-semibold text-[var(--text-primary)]">
                        {way.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {way.body}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Claims-safe guardrails */}
        <section
          id="salvaguardas"
          className="scroll-mt-24 border-y border-[var(--border-default)] bg-[var(--bg-elevated)]"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <div className="max-w-2xl">
              <p className="section-label">{t("communityGuardrailsLabel")}</p>
              <h2
                className="font-heading font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: "var(--text-h2)" }}
              >
                {t("communityGuardrailsTitle")}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">
                {t("communityGuardrailsSupport")}
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {guardrails.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="glass-panel flex gap-4 p-5 md:p-6"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)]">
                      <Icon
                        className="h-4 w-4 text-[var(--brand-pink)]"
                        aria-hidden
                      />
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.body}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-6 rounded-xl border border-[#EC4899]/30 bg-[#EC4899]/5 p-4 text-xs leading-relaxed text-[var(--text-secondary)] md:text-sm">
              <strong className="font-semibold text-[var(--text-primary)]">
                {t("pathCommunityTitle")}:
              </strong>{" "}
              {t("communityHeroNote")}
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="mx-auto max-w-3xl scroll-mt-24 px-5 py-16 md:px-8 md:py-24"
        >
          <p className="section-label">{t("communityFaqLabel")}</p>
          <h2
            className="font-heading font-bold tracking-tight text-[var(--text-primary)]"
            style={{ fontSize: "var(--text-h2)" }}
          >
            {t("communityFaqTitle")}
          </h2>

          <div className="mt-10">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group border-t border-[var(--border-default)] py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md font-heading text-base font-semibold text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-pink)]/50 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-default)] text-lg leading-none text-[var(--brand-pink)] transition-transform duration-200 group-open:rotate-45"
                    aria-hidden
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-5xl px-5 pb-20 md:px-8 md:pb-24">
          <div className="glass-panel relative overflow-hidden rounded-[2rem] px-6 py-14 text-center md:px-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{ backgroundImage: "var(--grad-bg-ambient)" }}
              aria-hidden
            />
            <div className="relative">
              <p className="section-label">{t("communityWaysLabel")}</p>
              <h2
                className="mx-auto max-w-2xl font-heading font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: "var(--text-h2)" }}
              >
                {t("communityFinalTitle")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
                {t("communityFinalSupport")}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={LINKS.agents}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary gap-2"
                  onClick={() =>
                    trackCta(t("communityFinalPrimary"), {
                      href: LINKS.agents,
                      location: "community_final",
                    })
                  }
                >
                  {t("communityFinalPrimary")}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
                <Link
                  href="/"
                  className="btn-ghost"
                  onClick={() =>
                    trackCta(t("communityFinalSecondary"), {
                      href: "/",
                      location: "community_final",
                    })
                  }
                >
                  {t("communityFinalSecondary")}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
