"use client";

import Link from "next/link";
import { ArrowUpRight, ShieldCheck, type LucideIcon } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { trackCta } from "@/lib/track-cta";

export type AudienceLink = {
  label: string;
  href: string;
  external?: boolean;
  location: string;
};

export type AudiencePillar = {
  icon: LucideIcon;
  title: string;
  body: string;
  link: AudienceLink;
};

export type AudienceStep = {
  meta: string;
  title: string;
  body: string;
};

export type AudienceGuardrail = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export type AudienceFaqItem = {
  q: string;
  a: string;
};

export type AudienceLandingProps = {
  label: string;
  hero: {
    title: string;
    support: string;
    note: string;
    primary: AudienceLink;
    secondary: AudienceLink;
    image: string;
    imageAlt: string;
    chips: readonly string[];
  };
  pillars: {
    label: string;
    title: string;
    support: string;
    items: readonly AudiencePillar[];
  };
  steps: {
    label: string;
    title: string;
    support: string;
    id: string;
    items: readonly AudienceStep[];
    note?: string;
    asideLink?: AudienceLink;
  };
  guardrails: {
    label: string;
    title: string;
    support: string;
    id: string;
    items: readonly AudienceGuardrail[];
    note?: string;
  };
  faq: {
    label: string;
    title: string;
    items: readonly AudienceFaqItem[];
  };
  final: {
    label: string;
    title: string;
    support: string;
    primary: AudienceLink;
    secondary: AudienceLink;
  };
};

function ActionLink({
  link,
  variant,
  icon = variant !== "ghost",
}: {
  link: AudienceLink;
  variant: "primary" | "ghost" | "text";
  icon?: boolean;
}) {
  const className =
    variant === "primary"
      ? "btn-primary gap-2"
      : variant === "ghost"
        ? "btn-ghost"
        : "inline-flex items-center gap-1.5 text-sm font-semibold text-[#EC4899] transition-opacity hover:opacity-80";

  const onClick = () =>
    trackCta(link.label, { href: link.href, location: link.location });

  const content = (
    <>
      {link.label}
      {icon ? (
        <ArrowUpRight
          className={variant === "text" ? "h-3.5 w-3.5" : "h-4 w-4"}
          aria-hidden
        />
      ) : null}
    </>
  );

  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  if (link.href.startsWith("#")) {
    return (
      <a href={link.href} className={className} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <Link href={link.href} className={className} onClick={onClick}>
      {content}
    </Link>
  );
}

/**
 * Shared audience landing pattern for the tri-path doors.
 * Visual source of truth: CommunityInvestorsView.
 */
export function AudienceLanding({
  label,
  hero,
  pillars,
  steps,
  guardrails,
  faq,
  final,
}: AudienceLandingProps) {
  return (
    <div id="top" className="relative z-10">
      <div className="network-atmosphere" aria-hidden />

      <SiteHeader />

      <main>
        {/* Hero — audience label, one promise, one visual plane */}
        <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.1fr_0.9fr] md:gap-14 md:px-8">
            <div className="animate-fade-up">
              <p className="section-label">{label}</p>
              <h1
                className="max-w-2xl font-heading font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: "var(--text-display)", lineHeight: 1.05 }}
              >
                {hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">
                {hero.support}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ActionLink link={hero.primary} variant="primary" />
                <ActionLink link={hero.secondary} variant="ghost" />
              </div>
              <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]">
                <ShieldCheck
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-pink)]"
                  aria-hidden
                />
                {hero.note}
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
                    src={hero.image}
                    alt={hero.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
                      MotusDAO
                    </p>
                    <p className="mt-1 font-heading text-lg font-semibold text-white md:text-xl">
                      {label}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {hero.chips.map((chip) => (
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

        {/* Three layers of the audience path */}
        <section className="border-y border-[var(--border-default)] bg-[var(--bg-elevated)]">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <div className="max-w-2xl">
              <p className="section-label">{pillars.label}</p>
              <h2
                className="font-heading font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: "var(--text-h2)" }}
              >
                {pillars.title}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">
                {pillars.support}
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {pillars.items.map((pillar, index) => {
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
                    <div className="mt-5">
                      <ActionLink link={pillar.link} variant="text" />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Ordered path */}
        <section
          id={steps.id}
          className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 md:px-8 md:py-24"
        >
          <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
            <div className="md:sticky md:top-28 md:self-start">
              <p className="section-label">{steps.label}</p>
              <h2
                className="font-heading font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: "var(--text-h2)" }}
              >
                {steps.title}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">
                {steps.support}
              </p>
              {steps.asideLink ? (
                <div className="mt-6 hidden md:block">
                  <ActionLink link={steps.asideLink} variant="text" />
                </div>
              ) : null}
            </div>

            <div>
              <ol className="space-y-4">
                {steps.items.map((step, index) => (
                  <li
                    key={step.title}
                    className="glass-panel group relative overflow-hidden p-6 md:p-7"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 font-heading text-sm font-bold text-gradient">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                          {step.meta}
                        </p>
                        <h3 className="mt-1 font-heading text-lg font-semibold text-[var(--text-primary)]">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              {steps.note ? (
                <p className="mt-5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {steps.note}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        {/* Claims-safe boundaries */}
        <section
          id={guardrails.id}
          className="scroll-mt-24 border-y border-[var(--border-default)] bg-[var(--bg-elevated)]"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <div className="max-w-2xl">
              <p className="section-label">{guardrails.label}</p>
              <h2
                className="font-heading font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: "var(--text-h2)" }}
              >
                {guardrails.title}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">
                {guardrails.support}
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {guardrails.items.map((item) => {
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

            {guardrails.note ? (
              <p className="mt-6 rounded-xl border border-[#EC4899]/30 bg-[#EC4899]/5 p-4 text-xs leading-relaxed text-[var(--text-secondary)] md:text-sm">
                {guardrails.note}
              </p>
            ) : null}
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="mx-auto max-w-3xl scroll-mt-24 px-5 py-16 md:px-8 md:py-24"
        >
          <p className="section-label">{faq.label}</p>
          <h2
            className="font-heading font-bold tracking-tight text-[var(--text-primary)]"
            style={{ fontSize: "var(--text-h2)" }}
          >
            {faq.title}
          </h2>

          <div className="mt-10">
            {faq.items.map((item) => (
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
              <p className="section-label">{final.label}</p>
              <h2
                className="mx-auto max-w-2xl font-heading font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: "var(--text-h2)" }}
              >
                {final.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
                {final.support}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <ActionLink link={final.primary} variant="primary" />
                <ActionLink link={final.secondary} variant="ghost" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
