import type { PortfolioProject } from "./portfolio";

export const BART_AND_WILLIE: PortfolioProject = {
  id: "bart-and-willie",
  name: "The Bart & Willie Show",
  line: {
    en: "A site I built for the show, from public sources, as a starting point we can shape together.",
    pt: "Um site que fiz para o programa, a partir de fontes públicas, como ponto de partida para construirmos juntos.",
  },
  kind: ["web"],
  year: "2026",
  status: "shipped",
  featured: true,
  external: "https://bart-and-willie-show.vercel.app",
  sections: [
    {
      id: "brief",
      title: { en: "Brief", pt: "Brief" },
      body: {
        en: "I built this on my own time after listening to the show. It is a spec build, made from public material, not a commissioned redesign. The idea was to show what an official site could feel like, then shape it with Bart, Willie, and the team.",
        pt: "Fiz isto no meu tempo, depois de ouvir o programa. É um build especulativo, feito a partir de material público, não um redesign encomendado. A ideia era mostrar o que um site oficial podia ser, e depois moldá-lo com o Bart, o Willie e a equipa.",
      },
    },
    {
      id: "elevation",
      title: { en: "What I built", pt: "O que construí" },
      body: {
        en: "A home for the show: latest episodes, the hosts, and a clear path for fans. The live site is the proof. Their own photos, video, and copy can replace anything I used from public sources.",
        pt: "Uma casa para o programa: episódios mais recentes, os anfitriões, e um caminho claro para os fãs. O site live é a prova. As fotos, o vídeo e o texto deles podem substituir tudo o que usei de fontes públicas.",
      },
    },
    {
      id: "stack",
      title: { en: "Stack", pt: "Stack" },
      body: {
        en: "Next.js on Vercel. The latest episode comes from the official iHeart feed.",
        pt: "Next.js na Vercel. O episódio mais recente vem do feed oficial da iHeart.",
      },
    },
    {
      id: "outcome",
      title: { en: "Outcome", pt: "Resultado" },
      body: {
        en: "Live at bart-and-willie-show.vercel.app. Built as a starting point, ready to be shaped with the show.",
        pt: "Live em bart-and-willie-show.vercel.app. Feito como ponto de partida, pronto a ser moldado com o programa.",
      },
    },
  ],
};
