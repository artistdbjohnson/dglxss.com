"use client";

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

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      {WEB_BUILD_GROUPS.map((group) => {
        const projects = projectsInGroup(group.projectIds);
        return (
          <section key={group.id} aria-labelledby={`group-${group.id}`}>
            <h2
              id={`group-${group.id}`}
              className="text-center text-[0.8125rem] sm:text-sm tracking-wide font-medium text-white/45 mb-3 sm:mb-4"
            >
              {t(UI[group.label], locale)}
            </h2>
            {projects.length > 0 ? (
              <CaseStack projects={projects} mode="nested" />
            ) : (
              <p
                className="text-center text-white/20 text-[0.8125rem] tracking-wide"
                aria-hidden
              >
                —
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}
