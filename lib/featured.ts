import type { PortfolioProject } from "./portfolio";
import { BART_AND_WILLIE } from "./bart-and-willie-case";
import { OAKLAND_SOLDIERS } from "./oakland-soldiers-case";
import { LEGACY_CASES } from "./legacy-cases";
import { SAAS_PRODUCTS } from "./saas-products";

/**
 * Home page Web Builds tab, in this order.
 * Flip `featured` on a case in the data files and add its id here to bring it back.
 */
export const FEATURED_IDS = [
  "bart-and-willie",
  "txdiepflap",
  "seanfalyon",
] as const;

const WEB_THUMBS: Record<(typeof FEATURED_IDS)[number], string> = {
  "bart-and-willie": "/portfolio/bart-and-willie.jpg",
  txdiepflap: "/portfolio/txdiepflap.jpg",
  seanfalyon: "/portfolio/seanfalyon.jpg",
};

const legacyById = new Map(LEGACY_CASES.map((project) => [project.id, project]));

function legacyCase(id: (typeof FEATURED_IDS)[number]): PortfolioProject {
  const found = legacyById.get(id);
  if (!found) {
    throw new Error(`Missing featured case: ${id}`);
  }
  return found;
}

export const WEB_BUILDS: PortfolioProject[] = [
  { ...BART_AND_WILLIE, image: WEB_THUMBS["bart-and-willie"] },
  { ...legacyCase("txdiepflap"), image: WEB_THUMBS.txdiepflap },
  { ...legacyCase("seanfalyon"), image: WEB_THUMBS.seanfalyon },
  OAKLAND_SOLDIERS,
];

export const WEB_BUILD_GROUPS = [
  { id: "media", label: "groupMedia", projectIds: ["bart-and-willie"] },
  { id: "healthcare", label: "groupHealthCare", projectIds: ["txdiepflap"] },
  { id: "creative", label: "groupCreative", projectIds: ["seanfalyon"] },
  { id: "sports", label: "groupSports", projectIds: ["oakland-soldiers"] },
] as const;

/** @deprecated use WEB_BUILDS */
export const FEATURED_PROJECTS = WEB_BUILDS;

export { SAAS_PRODUCTS };
