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
        <div className="saas-card-copy-top">
          <p className="saas-status">{t(UI.statusPrototype, locale)}</p>
          <h2
            className="saas-card-name"
            style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
          >
            ClipIndex
          </h2>
          <p className="saas-card-line">{t(UI.clipindexLine, locale)}</p>
          <div className="saas-card-tracks">
            <p className="saas-mono-label">{t(UI.clipindexTracksLabel, locale)}</p>
            <ul className="saas-track-list">
              <li>{t(UI.clipindexTrackPay, locale)}</li>
              <li>{t(UI.clipindexTrackBudget, locale)}</li>
              <li>{t(UI.clipindexTrackDry, locale)}</li>
            </ul>
          </div>
          <p className="saas-card-built">{t(UI.clipindexBuilt, locale)}</p>
        </div>
        {CLIPINDEX_URL ? (
          <a
            href={CLIPINDEX_URL}
            className="saas-cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t(UI.openClipindex, locale)}
          </a>
        ) : (
          <p className="saas-cta-pending">{t(UI.linkComingSoon, locale)}</p>
        )}
      </div>
      <ClipindexThumb
        heads={[
          t(UI.ledgerHeadPlatform, locale),
          t(UI.ledgerHeadRate, locale),
          t(UI.ledgerHeadBudget, locale),
          t(UI.ledgerHeadDry, locale),
        ]}
      />
    </article>
  );
}
