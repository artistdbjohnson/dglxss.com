"use client";

import { useLocale } from "@/lib/locale";
import { t, type UiDict } from "@/lib/ui-strings";

const TILES: { label: UiDict; body: UiDict }[] = [
  {
    label: { en: "Rates", pt: "Taxas" },
    body: {
      en: "Median rate per 1K views on TikTok, Instagram, YouTube Shorts and X.",
      pt: "Taxa mediana por 1K visualizações no TikTok, Instagram, YouTube Shorts e X.",
    },
  },
  {
    label: { en: "Budget left", pt: "Orçamento restante" },
    body: {
      en: "How much of each campaign's budget is still unspent, with campaigns under 15% flagged as low water.",
      pt: "Quanto do orçamento de cada campanha ainda não foi gasto, com campanhas abaixo de 15% assinaladas como low water.",
    },
  },
  {
    label: { en: "Run-dry", pt: "Esgotamento" },
    body: {
      en: "An estimated date each campaign runs out, shown once it has 7+ daily readings plus a 7-day pace.",
      pt: "Uma data estimada para o esgotamento de cada campanha, mostrada quando há 7+ leituras diárias e um ritmo de 7 dias.",
    },
  },
];

/** High-contrast fact tiles for the open ClipIndex card. Not the case mosaic. */
export function ClipIndexTiles() {
  const { locale } = useLocale();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      {TILES.map((tile) => (
        <div
          key={tile.label.en}
          className="rounded-xl px-3.5 py-3 sm:px-4 sm:py-3.5 min-h-0"
          style={{ background: "#F2EFE7", color: "#16181D" }}
        >
          <p className="text-[0.6875rem] font-semibold tracking-[0.12em] uppercase leading-none">
            {t(tile.label, locale)}
          </p>
          <p className="mt-1.5 text-[0.8125rem] sm:text-sm leading-snug">
            {t(tile.body, locale)}
          </p>
        </div>
      ))}
    </div>
  );
}
