"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { useLocale } from "@/lib/locale";
import {
  KIND_LABEL,
  projectLine,
  sectionBody,
  sectionTitle,
  type PortfolioProject,
} from "@/lib/portfolio";
import {
  excerpt,
  hostLabel,
  mosaicSlots,
  surfaceFor,
  type MosaicSlot,
} from "@/lib/case-surfaces";
import { t, UI } from "@/lib/ui-strings";
import { ClipIndexTiles } from "@/components/clipindex-tiles";

function liveLabel(project: PortfolioProject, locale: ReturnType<typeof useLocale>["locale"]) {
  return t(project.original ? UI.viewRebuild : UI.openLive, locale);
}

export type CaseStackMode = "nested" | "open";

export function CaseStack({
  projects,
  mode = "nested",
}: {
  projects: PortfolioProject[];
  mode?: CaseStackMode;
}) {
  const { locale } = useLocale();
  const [openId, setOpenId] = useState<string | null>(
    mode === "open" ? (projects[0]?.id ?? null) : null,
  );

  if (projects.length === 0) return null;

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {projects.map((project) => (
        <CaseCard
          key={project.id}
          project={project}
          open={mode === "open" ? true : openId === project.id}
          showImage={mode === "open"}
          allowCollapse={mode !== "open"}
          onToggle={() => {
            if (mode === "open") return;
            setOpenId((id) => (id === project.id ? null : project.id));
          }}
        />
      ))}
      <p className="sr-only">{t(UI.scanHint, locale)}</p>
    </div>
  );
}

function CollapsedQuickLink({
  href,
  label,
  projectName,
  quiet = false,
}: {
  href: string;
  label: string;
  projectName: string;
  quiet?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} — ${projectName}`}
      onClick={(event) => event.stopPropagation()}
      className={`inline-flex items-center justify-end gap-1 whitespace-nowrap text-[12px] sm:text-[13px] font-medium tracking-wide min-h-10 transition-colors hover:text-white ${
        quiet ? "text-white/68" : "text-white/90"
      }`}
    >
      {label}
      <ArrowUpRight size={13} strokeWidth={2} className="shrink-0" />
    </a>
  );
}

function CaseCard({
  project,
  open,
  onToggle,
  showImage = false,
  allowCollapse = true,
}: {
  project: PortfolioProject;
  open: boolean;
  onToggle: () => void;
  showImage?: boolean;
  allowCollapse?: boolean;
}) {
  const { locale } = useLocale();
  const slots = useMemo(() => mosaicSlots(project), [project]);
  const defaultSlot =
    slots.find((s) => s.placement === "hero") ?? slots[0];
  const [activeId, setActiveId] = useState(defaultSlot.sectionId);
  const surface = surfaceFor(project.id);
  const active =
    project.sections.find((s) => s.id === activeId) ?? project.sections[0];
  const live = hostLabel(project.external);
  const showQuickLinks = !open && Boolean(project.external || project.original);
  const showCaseDetails =
    allowCollapse && new Set(slots.map((slot) => slot.sectionId)).size > 1;

  const toggleFromControl = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
    onToggle();
  };

  useEffect(() => {
    if (!open) return;
    const el = document.getElementById(project.id);
    if (!el) return;
    const nav = document.querySelector(".site-nav-fixed");
    const navH = nav instanceof HTMLElement ? nav.offsetHeight : 80;
    const rect = el.getBoundingClientRect();
    if (rect.top < navH + 8 || rect.bottom > window.innerHeight) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [open, project.id]);

  return (
    <article
      id={project.id}
      className={`case-card liquid-glass-card rounded-2xl flex flex-col ${
        open ? "ring-1 ring-white/15" : ""
      }`}
      style={
        {
          "--case-ink": surface.ink,
          "--case-paper": surface.paper,
          "--case-mist": surface.mist,
        } as CSSProperties
      }
    >
      {showImage && project.image && (
        <a
          href={project.external || project.image}
          target={project.external ? "_blank" : undefined}
          rel={project.external ? "noopener noreferrer" : undefined}
          onClick={(event) => event.stopPropagation()}
          className="block overflow-hidden rounded-t-2xl aspect-[16/10] bg-white/[0.03]"
          aria-label={`${liveLabel(project, locale)} — ${project.name}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt=""
            className="h-full w-full object-cover object-top"
          />
        </a>
      )}
      <div
        className={`w-full px-5 sm:px-6 py-4 sm:py-5 shrink-0 ${allowCollapse ? "cursor-pointer" : ""}`}
        onClick={allowCollapse ? onToggle : undefined}
      >
        <div className="flex items-start gap-2">
          {allowCollapse ? (
            <button
              type="button"
              onClick={toggleFromControl}
              aria-expanded={open}
              className="flex-1 min-w-0 text-left min-h-11"
            >
              <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
                  {project.name}
                </h3>
                <span className="text-white/42 text-[11px] tabular-nums tracking-wide">
                  {project.year}
                </span>
                {project.status === "in-progress" && (
                  <span className="liquid-glass rounded-full px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold text-white/80">
                    {t(UI.inProgressBadge, locale)}
                  </span>
                )}
              </span>
            </button>
          ) : (
            <div className="flex-1 min-w-0 text-left min-h-11">
              <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
                  {project.name}
                </h3>
                <span className="text-white/42 text-[11px] tabular-nums tracking-wide">
                  {project.year}
                </span>
                {project.status === "in-progress" && (
                  <span className="liquid-glass rounded-full px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold text-white/80">
                    {t(UI.inProgressBadge, locale)}
                  </span>
                )}
              </span>
            </div>
          )}
          {allowCollapse && (
            <button
              type="button"
              onClick={toggleFromControl}
              aria-expanded={open}
              aria-label={`${t(open ? UI.collapseCard : UI.expandCard, locale)} — ${project.name}`}
              className="shrink-0 mt-0.5 -mr-1.5 inline-flex items-center justify-center min-h-8 min-w-8 text-white/40 hover:text-white/70 transition-colors"
            >
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
          )}
        </div>

        <div className="mt-1 flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-[13px] sm:text-sm text-white/55 leading-relaxed">
              {projectLine(project, locale)}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {project.kind.map((k) => (
                <span
                  key={k}
                  className="liquid-glass rounded-full px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-white/65"
                >
                  {t(KIND_LABEL[k], locale)}
                </span>
              ))}
            </div>
          </div>
          {showQuickLinks && (
            <div className="flex flex-col items-end shrink-0 self-center">
              {project.external && (
                <CollapsedQuickLink
                  href={project.external}
                  label={liveLabel(project, locale)}
                  projectName={project.name}
                />
              )}
              {project.original && (
                <CollapsedQuickLink
                  href={project.original}
                  label={t(UI.viewOriginal, locale)}
                  projectName={project.name}
                  quiet
                />
              )}
            </div>
          )}
        </div>
        {project.disclaimer && (
          <p className="mt-2.5 text-[11px] sm:text-[12px] italic leading-snug text-white/40 max-w-[40ch]">
            {t(project.disclaimer, locale)}
          </p>
        )}
      </div>

      {open && (
        <>
          <div className="px-5 sm:px-6 pt-1 pb-4">
            {project.id === "clipindex" ? (
              <div className="mb-4">
                <ClipIndexTiles />
              </div>
            ) : null}
            {showCaseDetails ? (
              <>
                <CaseMosaic
                  project={project}
                  slots={slots}
                  activeId={activeId}
                  onSelect={setActiveId}
                />

                <div className="case-read mt-4" aria-live="polite">
                  <p className="text-[13px] sm:text-sm text-white/68 leading-relaxed">
                    {sectionBody(active, locale)}
                  </p>
                </div>

                <NestedNoteDeck
                  project={project}
                  activeId={activeId}
                  onSelect={setActiveId}
                />
              </>
            ) : null}

            {(project.buildId || project.external || project.original) && (
              <div className={`flex flex-wrap items-center gap-2 ${showCaseDetails ? "mt-5" : "mt-3"}`}>
                {project.buildId ? (
                  <>
                    <Link
                      href={`/builds/${project.buildId}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-4 py-2.5 text-[13px] font-medium min-h-10 hover:bg-white/90 transition-colors"
                    >
                      {t(UI.openBuild, locale)}
                      <ArrowUpRight size={14} />
                    </Link>
                    <Link
                      href={`/access#${project.buildId}`}
                      className="inline-flex items-center gap-1.5 rounded-full liquid-glass px-4 py-2.5 text-[13px] font-medium min-h-10 text-white/75 hover:text-white hover:bg-white/[0.06] transition-colors"
                      aria-label={t(UI.clientMaterialsAria, locale)}
                    >
                      {t(UI.clientMaterials, locale)}
                      <ArrowUpRight size={14} />
                    </Link>
                  </>
                ) : (
                  <>
                    {project.external && (
                      <a
                        href={project.external}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-4 py-2.5 text-[13px] font-medium min-h-10 hover:bg-white/90 transition-colors"
                      >
                        {liveLabel(project, locale)}
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.original && (
                      <a
                        href={project.original}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full liquid-glass px-4 py-2.5 text-[13px] font-medium min-h-10 text-white/75 hover:text-white hover:bg-white/[0.06] transition-colors"
                      >
                        {t(UI.viewOriginal, locale)}
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {live && (
                      <span className="text-white/32 text-[11px] tracking-wide ml-1">
                        {live}
                      </span>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          {allowCollapse && (
            <button
              type="button"
              onClick={onToggle}
              aria-label={t(UI.collapseCard, locale)}
              className="w-full flex items-center justify-center pb-3.5 pt-1 min-h-10 text-white/40 hover:text-white/70 transition-colors"
            >
              <ChevronUp size={16} strokeWidth={2} />
            </button>
          )}
        </>
      )}
    </article>
  );
}

function CaseMosaic({
  project,
  slots,
  activeId,
  onSelect,
}: {
  project: PortfolioProject;
  slots: MosaicSlot[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const { locale } = useLocale();
  const leftTop = slots.find((s) => s.placement === "left-top");
  const leftBottom = slots.find((s) => s.placement === "left-bottom");
  const hero = slots.find((s) => s.placement === "hero");

  return (
    <div
      className="case-mosaic"
      role="group"
      aria-label={t(UI.mosaicAria, locale)}
    >
      <div className="case-mosaic-col">
        {leftTop && (
          <MosaicTile
            project={project}
            slot={leftTop}
            active={activeId === leftTop.sectionId}
            onSelect={onSelect}
          />
        )}
        {leftBottom && (
          <MosaicTile
            project={project}
            slot={leftBottom}
            active={activeId === leftBottom.sectionId}
            onSelect={onSelect}
          />
        )}
      </div>
      {hero && (
        <MosaicTile
          project={project}
          slot={hero}
          active={activeId === hero.sectionId}
          onSelect={onSelect}
          tall
        />
      )}
    </div>
  );
}

function MosaicTile({
  project,
  slot,
  active,
  onSelect,
  tall = false,
}: {
  project: PortfolioProject;
  slot: MosaicSlot;
  active: boolean;
  onSelect: (id: string) => void;
  tall?: boolean;
}) {
  const { locale } = useLocale();
  const section = project.sections.find((s) => s.id === slot.sectionId);
  if (!section) return null;
  const surface = surfaceFor(project.id);
  const live = slot.sectionId === "outcome" || slot.sectionId === "open";

  return (
    <button
      type="button"
      onClick={() => onSelect(slot.sectionId)}
      aria-pressed={active}
      className={`mosaic-tile mosaic-${surface.motif} ${tall ? "mosaic-tile-tall" : ""} ${
        active ? "is-active" : ""
      }`}
    >
      <span className="mosaic-tile-label">
        {live && project.external
          ? t(UI.livePlate, locale)
          : sectionTitle(section, locale)}
      </span>
      <span className="mosaic-tile-excerpt">
        {excerpt(sectionBody(section, locale), tall ? 160 : 72)}
      </span>
    </button>
  );
}

function NestedNoteDeck({
  project,
  activeId,
  onSelect,
}: {
  project: PortfolioProject;
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const { locale } = useLocale();
  const notes = project.sections;

  return (
    <div
      className="note-deck"
      role="listbox"
      aria-label={t(UI.nestedDeckAria, locale)}
      aria-activedescendant={`${project.id}-note-${activeId}`}
    >
      {notes.map((section, i) => {
        const active = section.id === activeId;
        return (
          <button
            key={section.id}
            id={`${project.id}-note-${section.id}`}
            type="button"
            role="option"
            aria-selected={active}
            onClick={() => onSelect(section.id)}
            className={`note-slat ${active ? "is-active" : ""}`}
            style={
              {
                "--slat-i": i,
                "--slat-z": notes.length - i,
                "--slat-scale": active ? 1 : 1 - (notes.length - 1 - i) * 0.012,
              } as CSSProperties
            }
          >
            <span className="note-slat-title">
              {sectionTitle(section, locale)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
