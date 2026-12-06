"use client";

import { useLocale } from "@/lib/locale";
import { t, UI } from "@/lib/ui-strings";
import { SUPPORT_EMAIL } from "@/lib/contact";

export function AboutTitle() {
  const { locale } = useLocale();
  const words = [
    t(UI.aboutWordBuilder, locale),
    t(UI.aboutWordMaker, locale),
    t(UI.aboutWordDreamer, locale),
  ] as const;

  return (
    <div className="flex flex-col items-center max-w-md">
      <p
        className="about-title about-stack text-white lowercase tracking-tight"
        style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
        aria-label={words.join(" ")}
      >
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="about-stack-word"
            style={{ animationDelay: `${420 + i * 1200}ms` }}
          >
            {word}
          </span>
        ))}
      </p>
      <p className="mt-8 text-[0.9375rem] sm:text-base text-white/62 leading-relaxed font-medium">
        {t(UI.aboutLine, locale)}
      </p>
      <a
        href={`mailto:${SUPPORT_EMAIL}`}
        className="mt-5 text-sm text-white/70 hover:text-white transition-colors min-h-10 inline-flex items-center tracking-wide"
      >
        {SUPPORT_EMAIL}
      </a>
    </div>
  );
}
