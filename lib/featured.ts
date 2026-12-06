import type { PortfolioProject } from "./portfolio";
import { BART_AND_WILLIE } from "./bart-and-willie-case";
import { LEGACY_CASES } from "./legacy-cases";

/**
 * Home page shows only these three, in this order.
 * Flip `featured` on a case in the data files and add its id here to bring it back.
 */
export const FEATURED_IDS = [
  "bart-and-willie",
  "txdiepflap",
  "seanfalyon",
] as const;

const legacyById = new Map(LEGACY_CASES.map((project) => [project.id, project]));

function legacyCase(id: (typeof FEATURED_IDS)[number]): PortfolioProject {
  const found = legacyById.get(id);
  if (!found) {
    throw new Error(`Missing featured case: ${id}`);
  }
  return found;
}

export const FEATURED_PROJECTS: PortfolioProject[] = [
  BART_AND_WILLIE,
  legacyCase("txdiepflap"),
  legacyCase("seanfalyon"),
];
