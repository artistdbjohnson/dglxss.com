"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLocale } from "@/lib/locale";
import { t, UI } from "@/lib/ui-strings";
import type { EarlyImage } from "@/lib/early-works";

const SWIPE_PX = 48;

export function EarlyLightbox({
  images,
  title,
  index,
  onIndex,
  onClose,
}: {
  images: EarlyImage[];
  title: string;
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [dragX, setDragX] = useState(0);
  const count = images.length;
  const img = images[index];

  const go = (delta: number) => onIndex((index + delta + count) % count);
  // Latest handlers for the key listener without re-subscribing every render.
  const handlers = useRef({ go, onClose });
  handlers.current = { go, onClose };

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handlers.current.onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        handlers.current.go(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlers.current.go(-1);
      } else if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const neighbors = count > 1 ? [images[(index + 1) % count], images[(index - 1 + count) % count]] : [];

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${t(UI.viewerAria, locale)} — ${title}`}
      className="early-lightbox fixed inset-0 z-[100] flex flex-col bg-black/95 text-white"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between px-4 sm:px-6 pt-[max(0.75rem,env(safe-area-inset-top))] shrink-0">
        <p className="text-[11px] tracking-[0.14em] uppercase text-white/45 tabular-nums" aria-live="polite">
          {title} · {index + 1} / {count}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t(UI.viewerClose, locale)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/70"
        >
          <X size={20} />
        </button>
      </div>

      <div
        className="relative flex-1 min-h-0 select-none"
        style={{ touchAction: "pan-y" }}
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
        onPointerDown={(event) => {
          start.current = { x: event.clientX, y: event.clientY };
          setDragX(0);
        }}
        onPointerMove={(event) => {
          const s = start.current;
          if (!s) return;
          const dx = event.clientX - s.x;
          if (Math.abs(dx) > Math.abs(event.clientY - s.y)) setDragX(dx);
        }}
        onPointerUp={(event) => {
          const s = start.current;
          start.current = null;
          setDragX(0);
          if (!s) return;
          const dx = event.clientX - s.x;
          const dy = event.clientY - s.y;
          if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
            go(dx < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => {
          start.current = null;
          setDragX(0);
        }}
      >
        <div
          className="absolute inset-x-3 sm:inset-x-20 inset-y-2"
          style={{
            transform: dragX ? `translateX(${dragX * 0.35}px)` : undefined,
            transition: dragX ? "none" : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <Image
            key={img.src}
            src={img.src}
            alt={img.title || title}
            fill
            sizes="100vw"
            priority
            draggable={false}
            className="object-contain"
          />
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t(UI.viewerPrev, locale)}
              className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/40 sm:bg-transparent text-white/75 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/70"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t(UI.viewerNext, locale)}
              className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/40 sm:bg-transparent text-white/75 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/70"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}
      </div>

      <div className="shrink-0 px-5 pt-1 pb-[max(1rem,env(safe-area-inset-bottom))] text-center min-h-[3.25rem]">
        {(img.title || img.note) && (
          <p className="text-xs sm:text-[13px] tracking-wide text-white/65">
            {img.title}
            {img.note && <span className="text-white/40"> · {img.note}</span>}
          </p>
        )}
      </div>

      {/* Warm the next/previous images so swiping is instant. */}
      <div className="hidden" aria-hidden>
        {neighbors.map((n) => (
          <Image key={n.src} src={n.src} alt="" width={n.width} height={n.height} sizes="100vw" loading="eager" />
        ))}
      </div>
    </div>,
    document.body,
  );
}
