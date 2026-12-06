"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { LanguageSwitch } from "@/components/language-switch";
import { useLocale } from "@/lib/locale";
import {
  PORTFOLIO_TABS,
  tabLabel,
  type PortfolioTabId,
} from "@/lib/portfolio";
import { t, UI } from "@/lib/ui-strings";

export type SiteSection = PortfolioTabId | "saas";

const NAV_PILL =
  "rounded-full px-3.5 sm:px-4 py-2 text-[0.8125rem] sm:text-sm font-medium min-h-10 inline-flex items-center transition-colors duration-200";

function pillClass(active: boolean) {
  return `${NAV_PILL} ${
    active
      ? "bg-white text-black shadow-[0_1px_0_rgba(255,255,255,0.35)_inset]"
      : "text-white/70 hover:text-white hover:bg-white/[0.06]"
  }`;
}

export function SiteNav({
  tab,
  onTab,
  current,
}: {
  tab?: PortfolioTabId;
  onTab?: (id: PortfolioTabId) => void;
  current?: SiteSection;
}) {
  const { locale } = useLocale();
  const section: SiteSection = current ?? tab ?? "work";
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const titleId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !sheetRef.current) return;
      const focusable = sheetRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);

    const toFocus = sheetRef.current?.querySelector<HTMLElement>(
      "[data-sheet-initial-focus]",
    );
    toFocus?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      menuButtonRef.current?.focus();
    };
  }, [menuOpen]);

  const selectPortfolio = (id: PortfolioTabId) => {
    setMenuOpen(false);
    if (onTab) {
      onTab(id);
    }
  };

  const portfolioHref = (id: PortfolioTabId) => `/#${id}`;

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
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="hidden md:flex items-center gap-0.5 sm:gap-1"
            role={onTab ? "tablist" : "navigation"}
            aria-label={t(UI.portfolioAria, locale)}
          >
            {PORTFOLIO_TABS.map((tabItem) => {
              const active = section === tabItem.id;
              const className = pillClass(active);
              if (onTab) {
                return (
                  <button
                    key={tabItem.id}
                    type="button"
                    role="tab"
                    id={`tab-${tabItem.id}`}
                    aria-selected={active}
                    aria-controls="portfolio-panel"
                    onClick={() => selectPortfolio(tabItem.id)}
                    className={className}
                  >
                    {tabLabel(tabItem, locale)}
                  </button>
                );
              }
              return (
                <Link
                  key={tabItem.id}
                  href={portfolioHref(tabItem.id)}
                  className={className}
                  aria-current={active ? "page" : undefined}
                >
                  {tabLabel(tabItem, locale)}
                </Link>
              );
            })}
          </div>
          <Link
            href="/saas"
            className={`hidden md:inline-flex ${pillClass(section === "saas")}`}
            aria-current={section === "saas" ? "page" : undefined}
          >
            {t(UI.tabSaas, locale)}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className={`md:hidden ${pillClass(menuOpen)}`}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-haspopup="dialog"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {t(UI.menu, locale)}
          </button>
          <LanguageSwitch />
        </div>
      </div>

      {menuOpen ? (
        <div className="site-menu-root md:hidden">
          <button
            type="button"
            className="site-menu-backdrop"
            aria-label={t(UI.closeMenu, locale)}
            onClick={() => setMenuOpen(false)}
          />
          <div
            ref={sheetRef}
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-label={t(UI.menuAria, locale)}
            className="site-menu-sheet liquid-glass"
          >
            <div className="flex items-center justify-between gap-3 mb-3">
              <p
                id={titleId}
                className="site-menu-title text-sm tracking-tight lowercase"
                style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
              >
                {t(UI.menuAria, locale)}
              </p>
              <button
                type="button"
                data-sheet-initial-focus
                onClick={() => setMenuOpen(false)}
                className="rounded-full px-3 py-2 text-[0.8125rem] font-medium min-h-10 text-white/90 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                {t(UI.closeMenu, locale)}
              </button>
            </div>
            <ul className="flex flex-col gap-1">
              {PORTFOLIO_TABS.map((tabItem) => {
                const active = section === tabItem.id;
                const className = `w-full justify-between ${pillClass(active)} rounded-2xl px-4`;
                return (
                  <li key={tabItem.id}>
                    {onTab ? (
                      <button
                        type="button"
                        className={className}
                        aria-current={active ? "page" : undefined}
                        onClick={() => selectPortfolio(tabItem.id)}
                      >
                        {tabLabel(tabItem, locale)}
                      </button>
                    ) : (
                      <Link
                        href={portfolioHref(tabItem.id)}
                        className={className}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                      >
                        {tabLabel(tabItem, locale)}
                      </Link>
                    )}
                  </li>
                );
              })}
              <li>
                <Link
                  href="/saas"
                  className={`w-full justify-between ${pillClass(section === "saas")} rounded-2xl px-4`}
                  aria-current={section === "saas" ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {t(UI.tabSaas, locale)}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
