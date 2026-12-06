# SaaS tab — ClipIndex (preview)

Domain: Motionsites seed: `dot-hero` (typographic quiet, hairline rules, decorative dots as punctuation). Craft is remapped onto the existing dglxss dark liquid-glass system — not the seed’s light paper landing, video, or blue CTA.

## Page psychology

- Audience: visitors to the studio site who want to see what software the studio builds.
- Job: understand what ClipIndex is, factually. No live product URL yet.
- Behavior: read the card; the CTA stays held until `CLIPINDEX_URL` is set.
- Principles used: specificity (named platforms and what is tracked), honesty (status is Prototype; CTA is “Link coming soon”), Hick’s law (one product, one action).
- Not used: social proof, urgency, loss aversion, invented metrics.

| Surface | Text | Principle |
| --- | --- | --- |
| Intro | “Software products from the studio.” | Honesty, no hype |
| Line | “A daily price index for creator-clipping campaigns.” | Specificity |
| Tracks | Median pay / 1,000 views by platform, budget left, run-dry forecasts | Specificity, facts only |
| Built | “Built agent-first, with an API and MCP tools.” | Specificity |
| Status | “Prototype” | Honesty |
| CTA | “Link coming soon” (disabled; `CLIPINDEX_URL = null`) | Honesty, activation energy held |

Portuguese strings are first-pass pt-PT drafts and are flagged in `lib/ui-strings.ts` for a native pass.

The site is dark-only (`color-scheme: dark`). There is no light or theme toggle on this site, so contrast is checked against the black ground only.

`origin/main` has no mobile menu. A liquid-glass bottom sheet was added below the `md` breakpoint so Work, In Progress, and SaaS stay reachable at 390px without crowding the pill.
