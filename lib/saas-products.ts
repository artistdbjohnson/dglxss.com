import type { PortfolioProject } from "./portfolio";

/**
 * Douglxss's own software products with a public, finished live deployment.
 * Hidden or unfinished apps stay out of this list.
 */
export const SAAS_PRODUCTS: PortfolioProject[] = [
  {
    id: "good-miles",
    name: "Good Miles",
    line: {
      en: "Personal Class A truck nav.",
      pt: "Navegação pessoal para camiões Class A.",
    },
    kind: ["saas"],
    year: "2026",
    status: "shipped",
    featured: true,
    external: "https://goodmiles-nav.vercel.app",
    image: "/portfolio/good-miles.jpg",
    sections: [
      {
        id: "brief",
        title: { en: "What it is", pt: "O que é" },
        body: {
          en: "A Class A truck nav PWA. Enter a route, set the rig, and get a map built for the dimensions you already run.",
          pt: "Uma PWA de navegação para camiões Class A. Entras numa rota, defines o veículo, e o mapa segue as dimensões que já usas.",
        },
      },
    ],
  },
  {
    id: "structr",
    name: "Structr",
    line: {
      en: "Structured training sessions, as a phone PWA.",
      pt: "Sessões de treino estruturadas, numa PWA para o telemóvel.",
    },
    kind: ["saas"],
    year: "2026",
    status: "shipped",
    featured: true,
    external: "https://structr-wine.vercel.app",
    image: "/portfolio/structr.jpg",
    sections: [
      {
        id: "brief",
        title: { en: "What it is", pt: "O que é" },
        body: {
          en: "A structured training session PWA. On a desktop it asks you to open it on your phone and add it to the Home Screen.",
          pt: "Uma PWA de sessões de treino estruturadas. No computador pede para a abrires no telemóvel e a adicionares ao ecrã inicial.",
        },
      },
    ],
  },
  {
    id: "plinth-editor",
    name: "Plinth Editor",
    line: {
      en: "A 3D building editor in the browser.",
      pt: "Um editor 3D de edifícios no browser.",
    },
    kind: ["saas"],
    year: "2026",
    status: "shipped",
    featured: true,
    external: "https://plinth-editor.vercel.app",
    image: "/portfolio/plinth-editor.jpg",
    sections: [
      {
        id: "brief",
        title: { en: "What it is", pt: "O que é" },
        body: {
          en: "A 3D building editor PWA. Draw walls and slabs, stack levels, and work the massing in the browser.",
          pt: "Uma PWA de edição 3D de edifícios. Desenhas paredes e lajes, empilhas pisos, e trabalhas a massa no browser.",
        },
      },
    ],
  },
  {
    id: "loom",
    name: "Loom",
    line: {
      en: "A PWA DAW for looping, chopping, and takes.",
      pt: "Uma DAW em PWA para loops, cortes e takes.",
    },
    kind: ["saas"],
    year: "2026",
    status: "shipped",
    featured: true,
    external: "https://dglxss-daw.vercel.app",
    image: "/portfolio/loom.jpg",
    sections: [
      {
        id: "brief",
        title: { en: "What it is", pt: "O que é" },
        body: {
          en: "A browser DAW. Loop grid, chop a sample into bars, and work takes before you export.",
          pt: "Uma DAW no browser. Grelha de loops, cortar um sample em compassos, e trabalhar takes antes de exportar.",
        },
      },
    ],
  },
];
