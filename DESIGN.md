# GSIM Design System

Locked after the v2 homepage redesign (2026-12-18). Source of truth for theme tokens, business facts and motion rules. See also [IMAGE-ASSETS.md](./IMAGE-ASSETS.md) (photography register) and `site/src/lib/site-config.ts` (business info, consumed in code).

## Brand

**GS Infra and Minerals**, trading as **GSIM** — tagline "Premier Cement Supplier Nationwide." B2B bulk construction material supplier (cement, bricks, blocks, mixtures, steel/TMT bars, tiles, flooring, parking pavers) for houses, villas, gated communities, apartments and commercial developments. Lead-generation site, not e-commerce — no carts, pricing or checkout.

## Business facts (confirmed, 2026-12-18)

| Field | Value |
|---|---|
| Contact person | G. Gopi |
| Phone (primary) | +91 8125147799 |
| Phone (secondary) | +91 7569038693 |
| Email | gsinfraandminerals@gmail.com |
| Address | Gaddam Residency, Plot No. 595 & 596, Road No. 34, Sri Ayyappa Society, Madhapur, Hyderabad, Telangana, India |

WhatsApp enquiry button: **not implemented** — availability on the business number was not confirmed. Add it (and wire `wa.me` links) once confirmed.

These values are centralized in `site/src/lib/site-config.ts` (`SITE` object) — update there, not per-page, and every reference (header, footer, enquiry section) updates automatically.

## Colour — extracted from `logo-gsim.png` (exact pixel sample, not estimated)

| Token | Hex | Role |
|---|---|---|
| `--color-navy` (`#01295B`) | Dominant brand colour — headers, nav, dark sections, footer |
| `--color-amber` (`#F9AB10`) | Sparing accent only — CTA fills, active states, hover, dividers. Never a background fill |
| `--color-ivory` (`#F6F3EC`) | Primary light background |
| `--color-stone` (`#E7E1D4`) | Secondary light surface / alternation against ivory |
| `--color-graphite` (`#23272B`) | Body copy on light backgrounds |

Implemented as the `gsim` Astryx theme (`site/src/themes/gsim/gsimTheme.ts`, extends `@astryxdesign/theme-neutral`). Rules: navy-dominant, amber at <5% of any viewport, no gradients except legibility scrims over photography, no glassmorphism.

**Theme-level component overrides** (not page-level hacks — this is why the first build read as a generic template): `Button` is sharp-cornered (0 radius), uppercase, tracked, no shadow, with a `primary` and `secondary` variant plus a custom **`inverted`** variant (white border/text) reserved for buttons placed over dark photography (shortcut: hardcoded white, only safe on dark backgrounds — see the variant's comment in `gsimTheme.ts`). `TopNavItem` is uppercase/tracked with an amber underline on the selected state instead of Astryx's default pill fill; a hover underline is added via `globals.css` targeting `.astryx-top-nav-item[data-selected="false"]:hover` — Astryx's theme system has no `hover` state key for this component, so this uses its documented data-attribute CSS escape hatch (`astryx docs styling/styling-advanced`) instead. Any further "this part of the UI should look different everywhere" change belongs in `gsimTheme.ts` first; reach for the CSS escape hatch only when the theme genuinely has no key for it.

## Typography

- Display/headings: **Archivo** (`var(--font-archivo)`, loaded via `next/font/google`), oversized (`clamp()` scales up to ~7rem in the hero), tight tracking, asymmetric placement.
- Body: **IBM Plex Sans** (`var(--font-plex-sans)`).
- Both wired into the theme via `typography.heading`/`typography.body` referencing the font CSS variables (see Astryx's font-setup docs — themes never load fonts themselves).

## Layout

Asymmetrical editorial grid, generous whitespace, full-bleed photography alternating with dense text/numbered-list sections. No centered card grids, no rounded-corner cards, no emoji icons. Section headers follow a consistent "Heading + `NN — Label` eyebrow" pattern (eyebrow hidden below `sm` to avoid mobile wrap).

## Motion — architecture and safety rules

GSAP + `@gsap/react`'s `useGSAP` + ScrollTrigger + Lenis (`autoRaf:false`, driven by `gsap.ticker`, wired in `SmoothScrollProvider`).

**Hard rule, learned from a real bug:** critical above-the-fold content (Hero headline/CTA) must never depend on a GSAP tween completing to become visible.
- Target individual elements via **named `useRef`s**, never an array built by a shared callback ref (`ref={(el) => arr.push(el)}`) — React can re-invoke callback refs (notably under React 19 Strict Mode's dev-only double-invoke checks), silently duplicating/corrupting a push-based array and leaving tweens targeting stale/duplicate nodes stuck at their `from()` state forever.
- Every entrance animation gets a hard `setTimeout` safety net (~2.5s) that force-clears GSAP-applied inline styles (`gsap.set(targets, {clearProps:'all'})`) regardless of whether the tween fired, errored, or stalled.
- All entrance/scroll animation is gated behind `gsap.matchMedia('(prefers-reduced-motion: no-preference)')` — under reduced motion, content renders at its final state with no animation, not hidden-then-revealed.
- Prefer scroll-synced effects that only touch *decorative* elements (the Construction Journey's line-draw, node activation) over pin+hijack patterns on primary content. The one pinned horizontal-scroll attempt (Project Applications gallery) was found to render broken in a flattened full-page capture and was replaced with a native `overflow-x-auto` + `scroll-snap` gallery — same visual effect, zero JS-dependency for visibility, and it still gets a subtle non-pinned fade-in per card.

## Imagery

See [IMAGE-ASSETS.md](./IMAGE-ASSETS.md) for the full register, licensing status, and known gaps. All current photography is **temporary/illustrative** — never represented as GSIM-owned facilities, vehicles or completed projects.

## Cement brands

Shown as a typographic list (`site/src/lib/materials.ts` → `CEMENT_BRANDS`), not logo images — avoids using unlicensed brand marks before permissions are confirmed. Explicit disclaimer on-page: listing does not imply exclusive dealership or partnership. Revisit as a logo-based showcase only once brand usage permissions are confirmed (tracked in IMAGE-ASSETS.md).

## Gypsum Plaster

Included in the Material Explorer (`materials.ts`, slug `gypsum-plaster`) flagged `status: 'pending-confirmation'`, rendered with a visible "Pending confirmation" tag. Only the facts provided are used (Gypcrete brand, 25kg bags, smooth finish) — no invented specs, certifications or pricing.

## Construction Journey illustration

The signature interactive section (`ConstructionJourney.tsx`) is a custom line-art building elevation (plain SVG, no external illustration library), drawn as five stacked groups — foundation, structure, walls, surfaces/openings, finishing/roof — matching the five journey stages. Each group starts in a muted stone stroke and switches to amber via a `toggleClass` ScrollTrigger as its stage scrolls into view, and **stays** amber through the rest of the journey (`endTrigger` set to the *last* stage, not its own) so the illustration reads as the building progressively completing, not flickering per-section. Hidden below `lg` (no empty reserved column on mobile/tablet — the text list stands alone there). Under reduced motion, every group simply renders in its default muted state, fully legible with no interaction required.

## Enquiry delivery mechanism

The Request a Quote form does **not** claim server-side delivery it doesn't have. On submit it (a) best-effort POSTs to `/api/enquiry` (validates + logs server-side only — no email provider wired), and (b) opens a `mailto:` link pre-filled to `SITE.email` with the enquiry as the body, which is the actual delivery path today (routes through the visitor's own mail client). The success state is phrased accordingly ("your email app should have opened... hit send to complete") rather than claiming the enquiry was received. Replace step (b) with a real transactional-email integration (Resend/SMTP) once credentials are available, and only then change the copy to claim delivery.
