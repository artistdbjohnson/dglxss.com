/**
 * Studio portfolio - web / SaaS / hardware product design.
 *
 * Copy is bilingual: Localized { en, pt }. Default locale PT.
 */

import type { Localized, Locale } from "@/lib/locale";
import { pick } from "@/lib/locale";
import { PORTFOLIO_TAB_COPY, UI, t, type UiDict } from "@/lib/ui-strings";

export type ProjectKind = "web" | "saas" | "hardware" | "product";

export type PortfolioProject = {
  id: string;
  name: string;
  line: Localized;
  kind: ProjectKind[];
  year: string;
  status: "shipped" | "in-progress";
  /** When true, the case can appear on the slim home page. Missing or false keeps the data but hides it. */
  featured?: boolean;
  buildId?: string;
  external?: string;
  original?: string;
  /** Local path under /public for a live screenshot thumbnail. */
  image?: string;
  /** Optional muted note on the collapsed card, under the one-line. */
  disclaimer?: Localized;
  sections: {
    id: string;
    title: Localized;
    body: Localized;
  }[];
};

export const KIND_LABEL: Record<ProjectKind, UiDict> = {
  web: UI.kindWeb,
  saas: UI.kindSaas,
  hardware: UI.kindHardware,
  product: UI.kindProduct,
};

export const PORTFOLIO_TABS = [
  { id: "work" as const, ...PORTFOLIO_TAB_COPY.work },
  { id: "in-progress" as const, ...PORTFOLIO_TAB_COPY["in-progress"] },
] as const;

export type PortfolioTabId = (typeof PORTFOLIO_TABS)[number]["id"];

export function tabLabel(tab: (typeof PORTFOLIO_TABS)[number], locale: Locale) {
  return t(tab.label, locale);
}
export function tabEyebrow(tab: (typeof PORTFOLIO_TABS)[number], locale: Locale) {
  return t(tab.eyebrow, locale);
}
export function tabEmpty(tab: (typeof PORTFOLIO_TABS)[number], locale: Locale) {
  return t(tab.empty, locale);
}
export function projectLine(project: PortfolioProject, locale: Locale) {
  return pick(project.line, locale);
}
export function sectionTitle(section: PortfolioProject["sections"][number], locale: Locale) {
  return pick(section.title, locale);
}
export function sectionBody(section: PortfolioProject["sections"][number], locale: Locale) {
  return pick(section.body, locale);
}
export function projectSections(
  p: PortfolioProject,
  locale: Locale,
): { id: string; title: string; body: string }[] {
  return p.sections.map((s) => ({
    id: s.id,
    title: sectionTitle(s, locale),
    body: sectionBody(s, locale),
  }));
}
