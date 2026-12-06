import type { PortfolioProject } from "./portfolio";

export const OAKLAND_SOLDIERS: PortfolioProject = {
  id: "oakland-soldiers",
  name: "Oakland Soldiers",
  line: {
    en: "The premier youth basketball program.",
    pt: "O principal programa de basquetebol juvenil.",
  },
  kind: ["web"],
  year: "2026",
  status: "in-progress",
  featured: true,
  external: "https://soldierbasketball.vercel.app",
  original: "https://www.soldierbasketball.com/about-us",
  disclaimer: {
    en: "Site build in vanilla stage. Sauce will be added shortly.",
    pt: "Site build in vanilla stage. Sauce will be added shortly.",
  },
  sections: [
    {
      id: "brief",
      title: { en: "What it is", pt: "O que é" },
      body: {
        en: "The premier youth basketball program. Thirty-six years of turning students into scholar-athletes — and scholar-athletes into legends.",
        pt: "O principal programa de basquetebol juvenil. Trinta e seis anos a transformar alunos em student-athletes — e student-athletes em lendas.",
      },
    },
  ],
};
