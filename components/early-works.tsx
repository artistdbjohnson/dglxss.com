"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { useLocale } from "@/lib/locale";
import { t, UI } from "@/lib/ui-strings";
import {
  EARLY_SECTIONS,
  type EarlySection,
} from "@/lib/early-works";
import { EARLY_ARCHIVE } from "@/lib/early-archive";
import { EarlyLightbox } from "@/components/early-lightbox";

/** Per-section grid: portrait-heavy music work runs denser than landscape automotive. */
const LAYOUT: Record<string, { cols: string; gap: string; sizes: string }> = {
  automotive: {
    cols: "columns-1 sm:columns-2",
    gap: "gap-x-5 [&>figure]:mb-6 sm:[&>figure]:mb-7",
    sizes: "(min-width: 640px) 480px, 100vw",
  },
  "cgi-product": {
    cols: "columns-1 sm:columns-2",
    gap: "gap-x-5 [&>figure]:mb-6 sm:[&>figure]:mb-7",
    sizes: "(min-width: 640px) 480px, 100vw",
  },
  "music-entertainment": {
    cols: "columns-2 lg:columns-3",
    gap: "gap-x-3 sm:gap-x-4 [&>figure]:mb-5 sm:[&>figure]:mb-6",
    sizes: "(min-width: 1024px) 320px, 50vw",
  },
};

type Open = { section: EarlySection; index: number; opener: HTMLElement | null };

/** Archive tiles rendered per "Show more" step. */
const ARCHIVE_BATCH = 48;

export function EarlyWorks() {
  const { locale } = useLocale();
  const [open, setOpen] = useState<Open | null>(null);
  const [archiveShown, setArchiveShown] = useState(ARCHIVE_BATCH);
  const openRef = useRef<Open | null>(null);
  const archive: EarlySection = {
    id: "archive",
    title: t(UI.earlyArchive, locale),
    images: EARLY_ARCHIVE,
  };
  openRef.current = open;

  const close = useCallback(() => {
    const current = openRef.current;
    setOpen(null);
    // Restore focus to the tile that opened the viewer.
    requestAnimationFrame(() => current?.opener?.focus());
  }, []);

  return (
    <div className="-mx-5 sm:-mx-8 lg:-mx-16 xl:-mx-24 flex flex-col gap-16 sm:gap-24">
      {EARLY_SECTIONS.map((section) => {
        const layout = LAYOUT[section.id] ?? LAYOUT.automotive;
        const headingId = `early-${section.id}`;
        return (
          <section key={section.id} id={headingId} aria-labelledby={`${headingId}-title`}>
            <header className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-3 mb-6 sm:mb-8">
              <h2
                id={`${headingId}-title`}
                className="text-[1.625rem] sm:text-3xl leading-none tracking-tight text-white"
                style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
              >
                {section.title}
              </h2>
              <span
                className="text-white/40 text-[11px] tabular-nums tracking-[0.14em]"
                aria-label={`${section.images.length}`}
              >
                {String(section.images.length).padStart(2, "0")}
              </span>
            </header>

            <div className={`${layout.cols} ${layout.gap}`}>
              {section.images.map((img, index) => (
                <figure key={img.src} className="break-inside-avoid">
                  <button
                    type="button"
                    onClick={(event) =>
                      setOpen({ section, index, opener: event.currentTarget })
                    }
                    aria-label={`${t(UI.viewerOpen, locale)}${img.title ? ` — ${img.title}` : ""}`}
                    className="group block w-full overflow-hidden rounded-[3px] bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
                  >
                    <Image
                      src={img.src}
                      alt={img.title || section.title}
                      width={img.width}
                      height={img.height}
                      sizes={layout.sizes}
                      placeholder="blur"
                      blurDataURL={img.blur}
                      loading="lazy"
                      className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                    />
                  </button>
                  {(img.title || img.note) && (
                    <figcaption className="mt-2 text-[11px] sm:text-xs leading-snug tracking-wide text-white/50">
                      {img.title}
                      {img.note && (
                        <span className="block text-white/35">{img.note}</span>
                      )}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        );
      })}

      <section id="early-archive" aria-labelledby="early-archive-title">
        <header className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-3 mb-5 sm:mb-6">
          <h2
            id="early-archive-title"
            className="text-[1.625rem] sm:text-3xl leading-none tracking-tight text-white"
            style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
          >
            {archive.title}
          </h2>
          {archive.images.length > 0 && (
            <span
              className="text-white/40 text-[11px] tabular-nums tracking-[0.14em]"
              aria-label={`${archive.images.length}`}
            >
              {String(archive.images.length).padStart(2, "0")}
            </span>
          )}
        </header>
          <div className="columns-3 sm:columns-4 lg:columns-5 gap-1.5 sm:gap-2 [&>figure]:mb-1.5 sm:[&>figure]:mb-2">
            {archive.images.slice(0, archiveShown).map((img, index) => (
              <figure key={img.src} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={(event) =>
                    setOpen({ section: archive, index, opener: event.currentTarget })
                  }
                  aria-label={`${t(UI.viewerOpen, locale)}${img.title ? ` — ${img.title}` : ""}`}
                  className="group block w-full overflow-hidden rounded-[2px] bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
                >
                  <Image
                    src={img.src}
                    alt={img.title || archive.title}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 1024px) 190px, (min-width: 640px) 25vw, 33vw"
                    placeholder="blur"
                    blurDataURL={img.blur}
                    loading="lazy"
                    className="block h-auto w-full opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </button>
              </figure>
            ))}
          </div>
        {archiveShown < archive.images.length && (
          <div className="mt-6 sm:mt-8 flex flex-col items-center gap-2">
            <button
              type="button"
              data-archive-more
              onClick={() => setArchiveShown((n) => n + ARCHIVE_BATCH)}
              className="inline-flex min-h-10 items-center rounded-full border border-white/15 px-5 text-[0.8125rem] tracking-wide text-white/70 transition-colors hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
            >
              {t(UI.earlyShowMore, locale)}
            </button>
            <p
              className="text-[11px] tabular-nums tracking-wide text-white/35"
              aria-live="polite"
              data-archive-shown={`${Math.min(archiveShown, archive.images.length)}/${archive.images.length}`}
            >
              {Math.min(archiveShown, archive.images.length)} / {archive.images.length}
            </p>
          </div>
        )}
      </section>

      {open && (
        <EarlyLightbox
          images={open.section.images}
          title={open.section.title}
          index={open.index}
          onIndex={(index) => setOpen((o) => (o ? { ...o, index } : o))}
          onClose={close}
        />
      )}
    </div>
  );
}
