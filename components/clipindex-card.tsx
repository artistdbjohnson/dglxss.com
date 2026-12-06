"use client";

import { ClipindexThumb } from "@/components/clipindex-thumb";
import { useLocale } from "@/lib/locale";
import { CLIPINDEX_URL } from "@/lib/saas";
import { t, UI } from "@/lib/ui-strings";

export function ClipindexCard() {
  const { locale } = useLocale();

  return (
    <article className="saas-card liquid-glass-card rounded-2xl">
      <div className="saas-card-copy">
        <p className="saas-status">{t(UI.statusPrototype, locale)}</p>
        <h2
          className="saas-card-name"
          style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
        >
          ClipIndex
        </h2>
        <p className="saas-card-line">{t(UI.clipindexLine, locale)}</p>
        <p className="saas-card-tracks">
          <span className="saas-mono-label">
            {t(UI.clipindexTracksLabel, locale)}
          </span>
          {t(UI.clipindexTracks, locale)}
        </p>
        <p className="saas-card-built">{t(UI.clipindexBuilt, locale)}</p>
        {CLIPINDEX_URL ? (
          <a
            href={CLIPINDEX_URL}
            className="saas-cta"
            rel="noopener noreferrer"
          >
            ClipIndex
          </a>
        ) : (
          <p className="saas-cta is-disabled" aria-disabled="true">
            {t(UI.linkComingSoon, locale)}
          </p>
        )}
      </div>
      <ClipindexThumb />
    </article>
  );
}
