"use client";

import Link from "next/link";
import { useSite } from "@/components/providers/SiteProviders";
import { LINKS } from "@/lib/site";

export function SiteFooter() {
  const { t } = useSite();

  return (
    <footer className="chrome-dark relative z-10 border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-white/60 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-heading text-base font-semibold">
            <span className="text-gradient">{t("footerRights")}</span>
          </p>
          <p className="mt-1">{t("footerTagline")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href="/#explora"
            className="transition-colors hover:text-white/90"
          >
            {t("heroCta")}
          </Link>
          <a
            href={LINKS.mcp}
            className="text-[#EC4899] hover:underline"
            rel="noopener noreferrer"
          >
            {t("footerMcp")}
          </a>
        </div>
      </div>
    </footer>
  );
}
