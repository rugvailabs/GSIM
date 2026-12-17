# GSIM Design System

Locked after the full 7-page site build (2026-12-18). Source of truth for theme tokens, business facts, site architecture and motion rules. See also [IMAGE-ASSETS.md](./IMAGE-ASSETS.md) (photography register) and `site/src/lib/site-config.ts` (business info, consumed in code).

## Site architecture

7 routes, all under `site/src/app/`: `/` (Home), `/about`, `/materials`, `/industries`, `/capabilities`, `/projects`, `/contact`. Every page shares the root layout's `SiteHeader`/`SiteFooter`/theme/`SmoothScrollProvider` (`site/src/app/layout.tsx`) and sets its own `export const metadata` (title via the root layout's `%s | GSIM Construction Materials` template, plus a page-specific description) — never hardcode the site name suffix per page.

Each page has a **distinct composition** — reusing data and a few small shared primitives is fine, reusing a whole page layout is not:

| Page | Signature composition | Shared pieces reused |
|---|---|---|
| Home | Cinematic masked hero, interactive material explorer, building-illustration journey, click-to-expand industries, horizontal project gallery | — |
| About | Stat-row editorial intro, bordered 2×2 philosophy grid, compact industries thumbnail grid | `QuoteCtaBand` |
| Materials | Sticky IntersectionObserver jump-nav, 9 full alternating-image detail sections, brand slots | `BrandsShowcase`, `QuoteCtaBand` |
| Industries | Sticky crossfade image (desktop) driven by scroll position, scrolling text column | `QuoteCtaBand` |
| Capabilities | Alternating full-width text rows (6 capabilities), then a 4-step process grid | `QuoteCtaBand` |
| Projects | Filterable interactive gallery (client-side category filter), foundation-to-finishing data table | — |
| Contact | Contact details + live Google Maps embed beside the full enquiry form | — |

`QuoteCtaBand` (`site/src/components/sections/QuoteCtaBand.tsx`) is the one intentionally-shared closing section — a simple heading/body/image/CTA band, used on About, Materials, Industries, Capabilities and Projects with different copy and images each time. It is not a "page template," just a common footer-of-page element (same category of reuse as the site footer itself).

`QUOTE_HREF` (`site/src/lib/nav.ts`) now points to `/contact` (previously `/#enquiry` before the Contact page existed) — every "Request a Quote" button site-wide lands on the dedicated form. The Home page additionally keeps its own inline `EnquirySection` as a lower-friction, same-page conversion point; it is not required reading before someone can submit a quote request.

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

WhatsApp: **confirmed** (2026-12-18) on the primary number, `+91 8125147799` — stored as `SITE.whatsappNumber` in `site-config.ts`. Do not point WhatsApp links at the secondary number without re-confirming it also has WhatsApp active.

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

Shown as real logo marks (`site/src/lib/materials.ts` → `CEMENT_BRANDS`, each with a `logo` path into `site/public/brands/`), supplied directly by the client (2026-12-18) — replacing the earlier typographic-only placeholder. Each logo sits on its own white card (`BrandsShowcase.tsx`) regardless of the source file's own background, since the 12 supplied files are a mix of transparent, opaque-white and opaque-brand-colour backgrounds — a uniform white backing is the only treatment that reads cleanly for all of them on the section's navy background. Explicit disclaimer stays on-page: display does not imply exclusive dealership, authorized distribution or partnership. Usage-rights confirmation for third-party trademarks is the client's own responsibility, not something this build independently verified.

## Gypsum Plaster

Included in the Material Explorer (`materials.ts`, slug `gypsum-plaster`) flagged `status: 'pending-confirmation'`, rendered with a visible "Pending confirmation" tag. Only the facts provided are used (Gypcrete brand, 25kg bags, smooth finish) — no invented specs, certifications or pricing.

## Construction Journey — exploded axonometric 3D building (v2, 2026-12-18)

The signature interactive section (`ConstructionJourney.tsx` + `components/sections/journey/`) is a real, custom-built 3D scene — React Three Fiber + drei + Three.js, not an image, GLB, or SVG. **Why not a 3D model:** no asset-sourcing tool was available in this build to find or commission a licensed GLB with individually-controllable construction layers matching GSIM's exact 6 stages, and generating photoreal texture images wasn't possible either (no image-generation tool). Parametric R3F geometry was the only path to a genuine 3D exploded-axonometric visualization without external assets — see "If real assets become available" below for what would upgrade this further.

**Architecture** (`src/components/sections/journey/`):
- `BuildingScene.tsx` — a parametric two-story rectangular building built entirely from primitive geometry (boxes), grouped into 6 independently-animatable `<Layer>` groups matching the 6 stages: Foundation (footing slab + corner piers), Structural Framework (columns + ring beams), Floor Slabs, Walls & Building Envelope, Interior Surfaces (tile planes), Final Finishing (roof deck + driveway/parking-paver plane — explicitly **not** a pitched/tiled roof, since roofing material isn't a confirmed GSIM product; the flat roof deck uses the same concrete texture as the slabs, i.e. it's "more concrete," not an implied new material line).
- `textures.ts` — procedural `CanvasTexture` generators (brick coursing, paver joints, tile grid, concrete speckle) for real material distinction without sourced images.
- `BuildingFallbackSVG.tsx` — the original flat line-art elevation from v1, kept (not deleted) as the **no-WebGL fallback**, now accepting the same `activeStage` prop contract as the 3D scene so both renderers are interchangeable from the parent's point of view.

**Interaction model:** `ConstructionJourney.tsx` owns a single `activeStage` number (0–5) as the one source of truth. A `ScrollTrigger` per stage (`onEnter`/`onEnterBack`, both calling `setActiveStage(index)`) drives it from scroll in **either direction** natively — no separate forward/reverse logic needed. Clicking a stage calls the same `setActiveStage` plus `scrollIntoView`, so scroll and manual selection can never disagree. `BuildingScene` only reacts to whatever `activeStage` it's given: each `Layer`'s `useEffect` tweens its group between an "exploded" position (floating above its resting height — later layers float higher, echoing the reference image's increasing separation toward the top) and `y: 0` (assembled), plus opacity (0.1 ghosted → 1 built) and an amber `emissiveIntensity` pulse on whichever layer is currently active ("highlight the active stage" requirement). Already-built layers stay fully visible as later stages activate.

**Accessibility/robustness, in order of precedence:**
1. **No WebGL support** → `useWebglSupport()` (a `useSyncExternalStore`-based detector, SSR-safe) renders `BuildingFallbackSVG` instead of ever mounting a `<Canvas>`.
2. **`prefers-reduced-motion: reduce`** → `usePrefersReducedMotion()` disables the ScrollTrigger entirely and forces `effectiveStage` to the last index, so the **completed building renders immediately and statically** — same hook now shared with `SmoothScrollProvider`. Manual stage clicks still work (useful, not motion-heavy) but transitions snap instantly (`duration: reducedMotion ? 0 : 0.9` in the layer tween) instead of animating.
3. **Mobile/tablet** — the same single `<Canvas>` instance renders at a smaller size above the stage list (no duplicate Canvas; sticky positioning is `lg:`-only via `lg:sticky lg:top-28 lg:self-start`, so below `lg` it's a normal block element). Running two simultaneous WebGL contexts for "desktop" and "mobile" versions was deliberately avoided — browsers cap live contexts, and a duplicate was caught and removed during review.

**Performance:** `dpr={[1, 1.5]}` caps pixel ratio, `frameloop` switches to `'demand'` under reduced motion (no continuous render loop needed for a static scene), and shadow map size is capped at 1024px. Each stage's list item gets `lg:min-h-[66vh]` so the scroll-driven transition has proper dwell time per stage — without this, stages were close enough together that `ScrollTrigger` zones overlapped and stage changes felt rushed/ambiguous (caught during Playwright verification, not by inspection alone).

**`JOURNEY` vs `CONSTRUCTION_STAGES`:** `src/lib/journey.ts` exports both — the original 5-stage `JOURNEY` (unchanged, still used by the Projects page's foundation-to-finishing table) and the new 6-stage `CONSTRUCTION_STAGES` (Foundation / Structural Framework / Floor Slabs / Walls & Building Envelope / Interior Surfaces / Final Finishing, used only by this section). They were kept separate deliberately so redesigning this section didn't change Projects page content.

**If real assets become available:** a professionally modeled GLB (glTF) with named layer nodes matching the 6 stages would let `BuildingScene.tsx` swap its primitive-geometry `<Layer>` contents for `useGLTF()`-loaded meshes with minimal change to the animation/interaction logic above, which is asset-agnostic. Photographed/rendered material textures (brick, concrete, paver, tile) could likewise replace the procedural canvas textures in `textures.ts` directly. Document any such assets here when supplied.

## Enquiry delivery mechanism

Neither enquiry form (`EnquirySection` on Home, `ContactForm` on `/contact`) claims server-side delivery it doesn't have. On submit each (a) best-effort POSTs to `/api/enquiry` (validates + logs server-side only — no email provider wired), and (b) opens a `mailto:` link pre-filled to `SITE.email` with the enquiry as the body via `buildEnquiryMailto()` (`site/src/lib/enquiry.ts`, shared by both forms), which is the actual delivery path today (routes through the visitor's own mail client). Both the submit button's helper text ("Submitting opens your email app with this enquiry pre-filled — it does not send automatically") and the post-submit state ("your email app should have opened... hit send to complete") say this explicitly — never change this copy to imply automatic delivery until a real transactional-email integration (Resend/SMTP) is wired in `/api/enquiry`.

The Contact page's form is the richer of the two (adds Project Type, Quantity Required and Delivery Location, built from `INDUSTRIES`/`MATERIALS` data) and supports a `?material=<slug>` query param (read via `useSearchParams`, wrapped in `<Suspense>` per Next's requirement) to preselect a material — every "Enquire About {material}" link from the Material Solutions page uses this. The Home page's form stays simpler by design (name/phone/email/material/message) as a low-friction same-page option.

The Contact page's Google Maps embed (`mapsEmbedSrc()` in `site-config.ts`, a key-less `google.com/maps?...&output=embed` iframe) resolves the pin from the address **text**, not a verified coordinate — it is explicitly captioned as not independently pin-verified. Confirm the exact pin (or switch to a verified lat/lng) before relying on it for real directions.

## WhatsApp integration

Site-wide floating button (`site/src/components/WhatsAppButton.tsx`, mounted once in the root layout) — a pill in WhatsApp's own brand green (`#25D366`), bottom-right, fixed, that expands on hover to reveal a "Chat on WhatsApp" label and collapses back to an icon-only circle. This is a **deliberate, documented exception** to the navy/amber-only palette rule and the sharp-corner `Button` theme: WhatsApp's green + rounded-pill shape is the universally recognized affordance for this specific action, and fighting that recognizability for brand purity would hurt usability more than it helps the brand. It is hand-built (not Astryx's `Button`) because it needs the hover-expand width animation and fixed positioning Astryx's `Button` doesn't support. Entrance animation follows the same safety rules as the Hero (gated behind `prefers-reduced-motion`, with a hard timeout fallback that force-clears any stalled GSAP state) — confirmed visible immediately under reduced motion.

`whatsappHref(message)` (`site-config.ts`) builds a `wa.me` deep link with a pre-filled message; `buildEnquiryWhatsapp(data)` (`site/src/lib/enquiry.ts`, sharing line-building logic with `buildEnquiryMailto`) builds one from a full enquiry payload. Both enquiry forms (Home's `EnquirySection`, `/contact`'s `ContactForm`) offer WhatsApp as an explicit alternative on their post-submit screen — "Or send it on WhatsApp instead →" — pre-filled with everything the visitor just typed, alongside the existing mailto handoff. WhatsApp links also appear in the footer and on the Contact page's contact-details list, consistent with phone/email.
