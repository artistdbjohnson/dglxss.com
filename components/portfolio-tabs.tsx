"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLocale } from "@/lib/locale";
import { t, UI } from "@/lib/ui-strings";
import { WEB_BUILDS, SAAS_PRODUCTS } from "@/lib/featured";
import type { PortfolioProject } from "@/lib/portfolio";

export type WorkTab = "web" | "saas" | "early";

const TABS: { id: WorkTab; label: keyof typeof UI }[] = [
  { id: "web", label: "tabWebBuilds" },
  { id: "saas", label: "tabSaas" },
  { id: "early", label: "tabEarly" },
];

export function projectsForWorkTab(tab: WorkTab): PortfolioProject[] {
  if (tab === "early") return [];
  return tab === "saas" ? SAAS_PRODUCTS : WEB_BUILDS;
}

function parseTab(search: string, hash: string): WorkTab {
  const query = new URLSearchParams(search).get("tab");
  if (query === "saas" || query === "web" || query === "early") return query;
  const raw = hash.replace(/^#/, "").toLowerCase();
  if (raw === "saas" || raw === "web" || raw === "early") return raw;
  return "web";
}

function writeTab(tab: WorkTab) {
  const url = new URL(window.location.href);
  url.searchParams.set("tab", tab);
  url.hash = tab;
  const next = `${url.pathname}?tab=${tab}#${tab}`;
  if (window.location.pathname + window.location.search + window.location.hash !== next) {
    history.replaceState(null, "", next);
  }
}

export function useWorkTab(): [WorkTab, (tab: WorkTab) => void] {
  const [tab, setTabState] = useState<WorkTab>("web");

  useEffect(() => {
    setTabState(parseTab(window.location.search, window.location.hash));
  }, []);

  useEffect(() => {
    const sync = () => {
      setTabState(parseTab(window.location.search, window.location.hash));
    };
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const setTab = useCallback((next: WorkTab) => {
    setTabState(next);
    writeTab(next);
  }, []);

  return [tab, setTab];
}

export function PortfolioTabs({
  tab,
  onTab,
}: {
  tab: WorkTab;
  onTab: (tab: WorkTab) => void;
}) {
  const { locale } = useLocale();
  const refs = useRef<Record<WorkTab, HTMLButtonElement | null>>({
    web: null,
    saas: null,
    early: null,
  });

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const ids = TABS.map((item) => item.id);
    const index = ids.indexOf(tab);
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % ids.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + ids.length) % ids.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = ids.length - 1;
    }
    if (next < 0) return;
    event.preventDefault();
    const id = ids[next];
    onTab(id);
    refs.current[id]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={t(UI.workTabsAria, locale)}
      onKeyDown={onKeyDown}
      className="flex items-center justify-center gap-2 sm:gap-2.5 shrink-0 mb-6 sm:mb-8 -mx-4 sm:mx-0"
    >
      {TABS.map((item, i) => {
        const active = tab === item.id;
        return (
          <span key={item.id} className="inline-flex items-center gap-2 sm:gap-2.5">
            {item.id === "early" ? (
              <span
                className="mx-1.5 sm:mx-4 h-4 w-px bg-white/20 select-none"
                aria-hidden
              />
            ) : (
              i > 0 && (
                <span className="text-white/25 text-[0.75rem] select-none" aria-hidden>
                  |
                </span>
              )
            )}
            <button
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={active}
              aria-controls="portfolio-panel"
              tabIndex={active ? 0 : -1}
              ref={(node) => {
                refs.current[item.id] = node;
              }}
              onClick={() => onTab(item.id)}
              className={`px-0.5 py-1 text-[0.8125rem] sm:text-sm tracking-wide min-h-10 inline-flex items-center transition-colors duration-200 focus-visible:outline-none focus-visible:text-white group/tab ${
                active
                  ? "text-white font-medium"
                  : "text-white/45 font-medium hover:text-white/80"
              }`}
            >
              <span
                className={`underline-offset-4 ${
                  active
                    ? "underline decoration-white/70"
                    : "group-focus-visible/tab:underline"
                }`}
              >
                {t(UI[item.label], locale)}
              </span>
              {item.id === "early" && (
                <span className="ml-1.5 text-[0.6875rem] tabular-nums tracking-wide font-normal opacity-60">
                  {t(UI.tabEarlyYears, locale)}
                </span>
              )}
            </button>
          </span>
        );
      })}
    </div>
  );
}
