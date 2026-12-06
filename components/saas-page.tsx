"use client";

import { useEffect } from "react";
import { HeroParticles } from "@/components/hero-particles";
import { SiteNav } from "@/components/site-nav";
import { ClipindexCard } from "@/components/clipindex-card";
import { useLocale } from "@/lib/locale";
import { SAAS_PRODUCTS } from "@/lib/saas";
import { SUPPORT_EMAIL } from "@/lib/contact";
import { t, UI } from "@/lib/ui-strings";

export function SaasPage() {
  const { locale } = useLocale();

  useEffect(() => {
    document.title = `${t(UI.tabSaas, locale)} — ${t(UI.builtBy, locale)}`;
  }, [locale]);

  return (
    <div className="relative bg-black text-white min-h-dvh">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <HeroParticles />
      </div>

      <SiteNav current="saas" />

      <main className="relative z-10 w-full">
        <div className="max-w-2xl lg:max-w-3xl xl:max-w-4xl w-full mx-auto px-6 sm:px-10 lg:px-16 pt-[calc(var(--deck-top)+1.25rem)] sm:pt-[calc(var(--deck-top)+1.75rem)]">
          <header className="mb-8 sm:mb-10 text-center">
            <h1
              className="text-2xl sm:text-3xl text-white tracking-tight"
              style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
            >
              {t(UI.tabSaas, locale)}
            </h1>
            <p className="saas-intro mt-3 sm:mt-4 text-white/70 text-[0.9375rem] sm:text-base leading-relaxed max-w-md mx-auto">
              {t(UI.saasIntro, locale)}
            </p>
          </header>

          <ul className="saas-grid" aria-label={t(UI.saasIndexAria, locale)}>
            {SAAS_PRODUCTS.map((product) => (
              <li key={product.id} className="min-w-0">
                {product.id === "clipindex" ? <ClipindexCard /> : null}
              </li>
            ))}
          </ul>

          <footer className="shrink-0 pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] mt-10 border-t border-white/[0.06]">
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-2 sm:gap-3">
              <p
                className="text-white/75 lowercase tracking-tight text-sm text-center sm:text-left"
                style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
              >
                {t(UI.brandLine, locale)}
              </p>
              <div className="flex justify-center">
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-white/55 text-sm tracking-wide hover:text-white/80 transition-colors min-h-10 inline-flex items-center"
                >
                  {SUPPORT_EMAIL}
                </a>
              </div>
              <p className="text-white/40 text-sm tracking-wide text-center sm:text-right">
                {t(UI.builtBy, locale)}
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
