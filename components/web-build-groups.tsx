"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CaseStack } from "@/components/case-stack";
import { useLocale } from "@/lib/locale";
import { WEB_BUILDS, WEB_BUILD_GROUPS } from "@/lib/featured";
import { t, UI } from "@/lib/ui-strings";
import type { PortfolioProject } from "@/lib/portfolio";

const byId = new Map(WEB_BUILDS.map((project) => [project.id, project]));

function projectsInGroup(ids: readonly string[]): PortfolioProject[] {
  return ids.map((id) => {
    const found = byId.get(id);
    if (!found) {
      throw new Error(`Missing web build in group: ${id}`);
    }
    return found;
  });
}

export function WebBuildGroups() {
  const { locale } = useLocale();
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(() => new Set());

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {WEB_BUILD_GROUPS.map((group) => {
        const projects = projectsInGroup(group.projectIds);
        const open = openIds.has(group.id);
        const panelId = `group-panel-${group.id}`;
        const headingId = `group-${group.id}`;
        const label = t(UI[group.label], locale);

        return (
          <section key={group.id} aria-labelledby={headingId}>
            <div
              className={`liquid-glass-card rounded-2xl ${
                open ? "ring-1 ring-white/15" : ""
              }`}
            >
              <h2 id={headingId} className="m-0 text-inherit font-inherit">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => {
                  setOpenIds((current) => {
                    const next = new Set(current);
                    if (next.has(group.id)) next.delete(group.id);
                    else next.add(group.id);
                    return next;
                  });
                }}
                className="w-full flex items-center gap-3 px-5 sm:px-6 py-3.5 sm:py-4 min-h-11 text-left"
              >
                <span className="flex-1 min-w-0 text-base sm:text-lg font-semibold text-white tracking-tight">
                  {label}
                </span>
                <span
                  className="shrink-0 text-white/42 text-[11px] tabular-nums tracking-wide"
                  aria-hidden
                >
                  {projects.length}
                </span>
                <span className="sr-only">
                  {projects.length === 1
                    ? t(UI.buildCountOne, locale)
                    : t(UI.buildCountMany, locale).replace(
                        "{n}",
                        String(projects.length),
                      )}
                </span>
                <ChevronDown
                  size={16}
                  aria-hidden
                  className={`shrink-0 text-white/40 transition-transform duration-200 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>
              </h2>
            </div>

            <div
              id={panelId}
              role="region"
              aria-labelledby={headingId}
              aria-hidden={!open}
              className={`web-group-panel${open ? " is-open" : ""}`}
            >
              <div
                className="web-group-panel-inner"
                ref={(el) => {
                  if (el) el.inert = !open;
                }}
              >
                <div className="pt-3 sm:pt-3.5">
                  {projects.length > 0 ? (
                    <CaseStack projects={projects} mode="nested" />
                  ) : (
                    <p
                      className="text-center text-white/20 text-[0.8125rem] tracking-wide py-2"
                      aria-hidden
                    >
                      —
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
