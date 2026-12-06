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
      en: "Clipping campaign rates and budgets with proof, from the DGLXSS Clipping Campaign Index.",
      pt: "Taxas e orçamentos de campanhas de clipping com prova, a partir do DGLXSS Clipping Campaign Index.",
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
          en: "Clipping campaign rates and budgets with proof, from the DGLXSS Clipping Campaign Index.",
          pt: "Taxas e orçamentos de campanhas de clipping com prova, a partir do DGLXSS Clipping Campaign Index.",
        },
      },
    ],
  },
];
