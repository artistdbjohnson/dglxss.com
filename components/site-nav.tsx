"use client";

import Link from "next/link";
import { useLocale } from "@/lib/locale";
import { t, UI } from "@/lib/ui-strings";
import { SUPPORT_EMAIL } from "@/lib/contact";

const NAV_PILL =
  "rounded-full px-3 sm:px-3.5 lg:px-4 py-2 text-[0.8125rem] sm:text-sm font-medium min-h-10 inline-flex items-center transition-colors duration-200";

function pillClass(active: boolean) {
  return `${NAV_PILL} ${
    active
      ? "bg-white text-black shadow-[0_1px_0_rgba(255,255,255,0.35)_inset]"
      : "text-white/70 hover:text-white hover:bg-white/[0.06]"
  }`;
}

export function SiteNav({ current }: { current?: "work" | "saas" } = {}) {
  const { locale } = useLocale();
  const workHref = current === "saas" ? "/#portfolio" : "#portfolio";

  return (
    <nav
      className="site-nav-fixed px-4 sm:px-6 lg:px-10 pt-[max(0.7rem,env(safe-area-inset-top))] pb-2"
      aria-label={t(UI.navAria, locale)}
    >
      <div className="liquid-glass-nav rounded-full px-3.5 sm:px-5 lg:px-6 py-2 sm:py-2.5 flex items-center justify-between max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto gap-3">
        <Link
          href="/about"
          className="flex items-center text-white shrink-0 min-h-11 pl-2.5 sm:pl-3 pr-1"
          aria-label={t(UI.aboutAria, locale)}
        >
          <span
            className="text-[0.95rem] sm:text-base tracking-tight lowercase text-white/95"
            style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
          >
            dglxss
          </span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <a href={workHref} className={pillClass(false)}>
            {t(UI.workNav, locale)}
          </a>
          <Link
            href="/saas"
            className={pillClass(current === "saas")}
            aria-current={current === "saas" ? "page" : undefined}
          >
            {t(UI.tabSaas, locale)}
          </Link>
          <a href={`mailto:${SUPPORT_EMAIL}`} className={pillClass(false)}>
            {t(UI.contact, locale)}
          </a>
        </div>
      </div>
    </nav>
  );
}
