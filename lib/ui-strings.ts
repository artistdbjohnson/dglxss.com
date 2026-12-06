import type { Locale } from "@/lib/locale";

export type UiDict = Record<Locale, string>;

export function t(dict: UiDict, locale: Locale): string {
  return dict[locale];
}

export const UI = {
  navAria: { en: "Primary", pt: "Principal" },
  aboutAria: { en: "About dglxss", pt: "Sobre dglxss" },
  portfolioAria: { en: "Portfolio", pt: "Portefólio" },
  langGroupAria: { en: "Select language", pt: "Selecionar idioma" },
  tabWork: { en: "Work", pt: "Trabalho" },
  tabInProgress: { en: "In Progress", pt: "Em curso" },
  eyebrowSelected: { en: "Selected", pt: "Selecionado" },
  eyebrowStudio: { en: "Studio", pt: "Estúdio" },
  emptyWork: {
    en: "Selected work coming soon.",
    pt: "Trabalho selecionado em breve.",
  },
  emptyInProgress: {
    en: "Nothing active right now.",
    pt: "Nada ativo de momento.",
  },
  soon: { en: "soon", pt: "em breve" },
  inProgressBadge: { en: "In progress", pt: "Em curso" },
  viewRebuild: { en: "View rebuild", pt: "Ver rebuild" },
  viewOriginal: { en: "View original", pt: "Ver original" },
  openLive: { en: "Open live", pt: "Abrir live" },
  original: { en: "Original", pt: "Original" },
  openBuild: { en: "Open build", pt: "Abrir build" },
  clientMaterials: { en: "Client materials", pt: "Materiais do cliente" },
  clientMaterialsAria: { en: "Client materials", pt: "Materiais do cliente" },
  expandCard: { en: "Expand card", pt: "Abrir cartão" },
  collapseCard: { en: "Collapse card", pt: "Fechar cartão" },
  mosaicAria: { en: "Case surfaces", pt: "Superfícies do caso" },
  nestedDeckAria: { en: "Case notes", pt: "Notas do caso" },
  livePlate: { en: "Live", pt: "Live" },
  scanHint: {
    en: "Tap a plate to read that surface.",
    pt: "Toque numa placa para ler essa superfície.",
  },
  home: { en: "Home", pt: "Início" },
  clients: { en: "clients", pt: "clientes" },
  forClients: { en: "For clients", pt: "Para clientes" },
  loading: { en: "Loading…", pt: "A carregar…" },
  closeMaterials: { en: "Close materials", pt: "Fechar materiais" },
  close: { en: "Close", pt: "Fechar" },
  kindWeb: { en: "Web", pt: "Web" },
  kindSaas: { en: "SaaS", pt: "SaaS" },
  kindHardware: { en: "Hardware", pt: "Hardware" },
  kindProduct: { en: "Product", pt: "Produto" },
  aboutWordBuilder: { en: "builder", pt: "construtor" },
  aboutWordMaker: { en: "maker", pt: "criador" },
  aboutWordDreamer: { en: "dreamer", pt: "sonhador" },
  brandLine: {
    en: "what dreams may come true",
    pt: "que os sonhos se tornem verdade",
  },
  builtBy: {
    en: "built by dglxss",
    pt: "feito por dglxss",
  },
  heroLine: {
    en: "Digital artist and web designer. A few builds so far. Ready to work.",
    pt: "Artista digital e web designer. Alguns sites feitos. Pronto a trabalhar.",
  },
  aboutLine: {
    en: "I'm early in this. I've built a few sites, and I'd like to build yours.",
    pt: "Estou no início. Já fiz alguns sites, e gostava de fazer o teu.",
  },
  contact: { en: "Say hello", pt: "Dizer olá" },
  workNav: { en: "Work", pt: "Trabalho" },
  eyebrowBuilds: { en: "Work", pt: "Trabalho" },
  buildsTitle: { en: "A few builds", pt: "Alguns sites" },
  // PT strings below are first-pass pt-PT drafts — flag for a native pass.
  // The live slim site hides the EN|PT toggle; these ship for when it returns.
  tabSaas: { en: "SaaS", pt: "SaaS" },
  saasIntro: {
    en: "Software products from the studio.",
    pt: "Produtos de software do estúdio.",
  },
  saasIndexAria: {
    en: "Studio software products",
    pt: "Produtos de software do estúdio",
  },
  clipindexLine: {
    en: "A daily price index for creator-clipping campaigns.",
    pt: "Um índice diário de preços para campanhas de clipping de criadores.",
  },
  clipindexTracksLabel: { en: "It tracks", pt: "Acompanha" },
  clipindexTrackPay: {
    en: "Pay per 1,000 views, by platform",
    pt: "Pagamento por mil visualizações, por plataforma",
  },
  clipindexTrackBudget: { en: "Budget left", pt: "Orçamento restante" },
  clipindexTrackDry: {
    en: "When the budget runs dry",
    pt: "Quando o orçamento se esgota",
  },
  ledgerHeadPlatform: { en: "Platform", pt: "Plataforma" },
  ledgerHeadRate: { en: "Per 1,000 views", pt: "Por mil visualizações" },
  ledgerHeadBudget: { en: "Budget left", pt: "Orçamento restante" },
  ledgerHeadDry: { en: "Runs dry", pt: "Esgota em" },
  clipindexBuilt: {
    en: "Built agent-first, with an API and MCP tools.",
    pt: "Feito primeiro para agentes, com uma API e ferramentas MCP.",
  },
  statusPrototype: { en: "Prototype", pt: "Protótipo" },
  linkComingSoon: { en: "Link coming soon", pt: "Ligação em breve" },
  openClipindex: { en: "Open ClipIndex", pt: "Abrir ClipIndex" },
  menu: { en: "Menu", pt: "Menu" },
  menuAria: { en: "Site menu", pt: "Menu do site" },
  closeMenu: { en: "Close menu", pt: "Fechar menu" },
} as const satisfies Record<string, UiDict>;

export const PORTFOLIO_TAB_COPY = {
  work: {
    label: UI.tabWork,
    eyebrow: UI.eyebrowSelected,
    empty: UI.emptyWork,
  },
  "in-progress": {
    label: UI.tabInProgress,
    eyebrow: UI.eyebrowStudio,
    empty: UI.emptyInProgress,
  },
} as const;
