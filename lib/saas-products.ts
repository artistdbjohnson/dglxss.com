import type { PortfolioProject } from "./portfolio";

/**
 * Douglxss's own software products with a public live deployment.
 * Hidden or unfinished apps stay out of this list.
 */
export const SAAS_PRODUCTS: PortfolioProject[] = [
  {
    id: "clipindex",
    name: "ClipIndex",
    line: {
      en: "Clipping campaign rates, budgets and run-dry forecasts.",
      pt: "Taxas, orçamentos e previsões de esgotamento de campanhas de clipping.",
    },
    kind: ["saas"],
    year: "2026",
    status: "shipped",
    featured: true,
    external: "https://clipindex-eight.vercel.app",
    image: "/portfolio/clipindex.jpg",
    sections: [
      {
        id: "brief",
        title: { en: "What it is", pt: "O que é" },
        body: {
          en: "Clipping campaign rates, budgets and run-dry forecasts.",
          pt: "Taxas, orçamentos e previsões de esgotamento de campanhas de clipping.",
        },
      },
    ],
  },
];
