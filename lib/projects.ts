import type { PortfolioProject, PortfolioTabId } from "./portfolio";
import { BART_AND_WILLIE } from "./bart-and-willie-case";
import { OAKLAND_SOLDIERS } from "./oakland-soldiers-case";
import { RECENT_CASES } from "./recent-cases";
import { LEGACY_CASES } from "./legacy-cases";
import { SAAS_PRODUCTS } from "./saas-products";

/** Full catalog. Hidden cases stay here so they can be featured again later. */
export const PROJECTS: PortfolioProject[] = [
  BART_AND_WILLIE,
  OAKLAND_SOLDIERS,
  ...RECENT_CASES,
  ...LEGACY_CASES,
  ...SAAS_PRODUCTS,
];

export function projectsForTab(tab: PortfolioTabId): PortfolioProject[] {
  if (tab === "work") {
    return PROJECTS.filter((p) => p.status === "shipped");
  }
  return PROJECTS.filter((p) => p.status === "in-progress");
}
