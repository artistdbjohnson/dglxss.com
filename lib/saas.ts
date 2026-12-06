/**
 * Studio SaaS index.
 * CLIPINDEX_URL is the single switch for the ClipIndex CTA.
 * Null renders a disabled "Link coming soon" state — never a dead href.
 */
export const CLIPINDEX_URL: string | null = "https://clipindex-eight.vercel.app";

export type SaasStatus = "prototype";

export type SaasProduct = {
  id: string;
  name: string;
  status: SaasStatus;
  href: string | null;
};

export const SAAS_PRODUCTS: SaasProduct[] = [
  {
    id: "clipindex",
    name: "ClipIndex",
    status: "prototype",
    href: CLIPINDEX_URL,
  },
];
