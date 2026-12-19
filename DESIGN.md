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
- **A mount effect that both reads and writes the same persistent flag (sessionStorage/localStorage) is not safe to gate on a fresh read inside that same effect.** React Strict Mode's dev-only mount→cleanup→remount cycle will run the effect twice; if the first pass writes the flag, the second pass's own read sees its *own* first pass's write and skips — in production this never shows up (Strict Mode's double-invoke is dev-only), but in dev the real, final run simply never does anything. Fix: capture the decision once via `useState(() => readTheFlag())` (a lazy initializer — a plain read, safe to call twice) *before* the effect ever runs, and gate on that captured value instead of re-reading inside the effect. This bit both halves of the intro-overlay/Hero handshake below until fixed.

## Cinematic opening sequence (2026-12-18)

A one-time, 2.5-second branded intro (`site/src/components/IntroOverlay.tsx`) plays before the homepage Hero on a visitor's first load in a browser tab, then hands off into the Hero's own entrance animation.

**Sequence:** full-screen navy (`#01295B`) → seven SVG `<line>` elements (a minimal crane + two-storey building frame, stroke-dashoffset "draw-on") → the real GSIM mark (`gsim-app-icon-mark.webp`, not the navy-on-transparent header logo — that would be invisible on a navy background) reveals via a `clip-path` wipe → `SITE.companyLegalName` / `SITE.tagline` fade up → a brief hold → two 50%-width navy panels slide apart (`xPercent: ∓100`) like gates opening, revealing the Hero underneath. Total GSAP timeline: lines 0–0.65s, logo wipe 0.45–0.95s, text 1.0–1.5s, hold to 1.85s, curtain 1.9–2.5s.

**Plays once per tab, never on internal navigation:** gated by a `sessionStorage` flag (`site/src/lib/introSignal.ts`), set the moment a real play-through starts. Since `IntroOverlay` only renders on `/` (mounted in `app/page.tsx`, not the root layout — the brief ties it specifically to "the homepage hero"), revisiting Home later via client-side nav sees the flag already set and renders nothing.

**Hero hand-off, decoupled via sessionStorage + a window event, not props:** `page.tsx` is a server component, so `IntroOverlay` and `Hero` coordinate through `introSignal.ts`'s `dispatchIntroDone()`/`onIntroDone()` instead of lifted state. The intro dispatches at **t=1.9s — when the curtain starts opening, not when it finishes** — so Hero's own entrance tween plays *during* the curtain rather than after a dead gap, which is what makes the hand-off read as one continuous motion instead of two sequential ones. Hero's own safety-net timer is armed when its timeline actually starts (not at Hero's mount), via `contextSafe()` (`useGSAP`'s mechanism for animations created outside the effect's synchronous pass, e.g. in an event callback — without it they're invisible to `useGSAP`'s auto-cleanup on unmount/route change).

**Fail-safe by construction, not by convention:** the overlay's root is `opacity-0 pointer-events-none` in its static JSX — nothing in the markup itself is ever hidden. Only a running effect makes it visible at all, so if GSAP fails to load or throws, the overlay simply never appears and the Hero (which defaults to fully visible, per the existing hard rule above) is immediately usable. Hero also has its own defensive fallback: if `onIntroDone` never fires (e.g. `IntroOverlay` failed to mount), a 2.5s timer starts Hero's entrance anyway.

**Reduced motion:** `IntroOverlay` checks `usePrefersReducedMotion()` and skips entirely (dispatches the done-event immediately, renders nothing) rather than showing a motion-free static version of the splash — a logo/line-art sequence is inherently decorative motion, so the correct reduced-motion behavior is skipping straight to content, matching how `ConstructionJourney` and the cinematic image system treat reduced motion elsewhere in this file.

## Cinematic image motion system (2026-12-18)

Two reusable components in `site/src/components/motion/` drive every photographic image on the site — built once, configured per use-site via props, never copy-pasted:

- **`BannerMedia`** — every page masthead (the 6 standard `relative isolate ... overflow-hidden` banners on About/Materials/Industries/Capabilities/Projects/Contact, plus a bespoke addition to Home's `Hero.tsx`). A slow one-shot Ken Burns zoom (`scale: 1 → zoomScale`, 14–16s, `power1.out`, holds at its final scale — never loops) plus a scroll-scrubbed parallax (`yPercent`, tied to `ScrollTrigger scrub`). Each instance gets its own `zoomOrigin` (transform-origin, varies the zoom's apparent direction), `focalPoint` (object-position) and `zoomScale` (kept to the 1.00–1.12 range) chosen for that specific photo's subject — see each page's `page.tsx` for the exact values. A permanent `-inset-[3%]` bleed on the zoom layer guarantees no edge ever shows regardless of animation timing.
- **`RevealImage`** — wraps a single section image in one of three variants: `zoom-reveal` (scale+fade in once, on scroll entrance), `mask-reveal` (directional `clip-path` wipe, `maskDirection` configurable), or `parallax` (continuous scroll-scrubbed drift, for muted/background imagery). An optional `hoverZoom` flag adds a pure-CSS `group-hover:scale-110` (no GSAP) that only engages once any entrance tween has cleared its own inline transform.

Both components follow the same safety pattern the Hero's existing intro animation established: `gsap.matchMedia('(prefers-reduced-motion: no-preference)')` gates every tween (reduced motion renders the final static state immediately, no hidden-then-revealed flash), and everything is scoped to `useGSAP({scope})` so GSAP's own context revert handles cleanup on unmount/route navigation — no manual teardown code needed anywhere. No image's default markup starts hidden (`opacity:0` etc.) outside of a running tween, so every image is visible even if GSAP never executes.

**`RevealImage`'s one-shot variants (`zoom-reveal`/`mask-reveal`) need `immediateRender: false`.** GSAP's `fromTo()` defaults to rendering its "from" state immediately on creation — not when a `scrollTrigger` actually fires. Without `immediateRender: false`, every reveal below the fold would go invisible/clipped the instant the component mounts, long before the visitor scrolls anywhere near it. Combined with a stalled-tween safety net on a *fixed* timer from mount, this produced a real bug during review: content a user takes longer than ~2.5s to scroll to would get force-revealed by the safety net, then snap back to its hidden "from" state and replay the instant the real ScrollTrigger later fired — a visible flash on effectively every section lower than one screen height. The fix: `immediateRender: false` on both one-shot tweens (so nothing changes visually until the trigger legitimately fires) plus a safety net armed per-play via `onStart`/cleared via `onComplete`/`onInterrupt`, not a single mount-relative timer. `BannerMedia`'s Ken Burns zoom doesn't need this — it isn't ScrollTrigger-gated, it plays immediately on mount by design, so its "from" state (`scale: 1`) is already correct render-immediately.

**Where each variant landed:** EditorialIntro (Home) and `IndustryStory`'s sticky panel use `zoom-reveal`; About's `gsim-image4` section and `IndustryStory`'s mobile per-item images use `mask-reveal`; `MaterialDetail` (9 alternating sections) uses `zoom-reveal` with the entry scale varied by its existing `reverse` prop; the new `IndustriesGrid.tsx` (extracted from About's inline industries grid so it could be a client component) and `ProjectGallery` both use `zoom-reveal` + `hoverZoom`; `QuoteCtaBand` (shared across About/Materials/Industries/Capabilities/Projects) uses `parallax`.

**Deliberately left untouched:** `ConstructionJourney` (explicit instruction — its crossfade/ScrollTrigger interaction is unrelated and proven), and every other image whose transition is driven by user interaction state rather than scroll position — `MaterialExplorer`'s active-material crossfade, `IndustriesNav`'s (Home) hover-expand image reveal, `IndustryStory`'s own active-index crossfade logic, and `ProjectApplications`'s carousel. These already have bespoke, tested transitions tied to their own state; layering a second, independent GSAP effect on top would risk fighting the existing one for no visual gain. Logos (header/footer/brand marks) and the WhatsApp button are untouched per the brief.

## Imagery

See [IMAGE-ASSETS.md](./IMAGE-ASSETS.md) for the full register, licensing status, and known gaps. All current photography is **temporary/illustrative** — never represented as GSIM-owned facilities, vehicles or completed projects.

## Cement brands

Shown as real logo marks (`site/src/lib/materials.ts` → `CEMENT_BRANDS`, each with a `logo` path into `site/public/brands/`), supplied directly by the client (2026-12-18) — replacing the earlier typographic-only placeholder. Each logo sits on its own white card (`BrandsShowcase.tsx`) regardless of the source file's own background, since the 12 supplied files are a mix of transparent, opaque-white and opaque-brand-colour backgrounds — a uniform white backing is the only treatment that reads cleanly for all of them on the section's navy background. Explicit disclaimer stays on-page: display does not imply exclusive dealership, authorized distribution or partnership. Usage-rights confirmation for third-party trademarks is the client's own responsibility, not something this build independently verified.

## Gypsum Plaster

Included in the Material Explorer (`materials.ts`, slug `gypsum-plaster`) with `status: 'pending-confirmation'` still set on the data. The client asked (2026-12-18) for the visible "Pending confirmation" tag removed from Home's Material Solutions section (`MaterialExplorer.tsx`) — it no longer renders there, though `MaterialDetail.tsx` on the `/materials` page still shows it, since that wasn't part of the request. Only the facts provided are used (Gypcrete brand, 25kg bags, smooth finish) — no invented specs, certifications or pricing.

## Construction Journey — image scrollytelling (v3, 2026-12-18)

The 3D exploded-axonometric scene (v2, R3F/drei/Three.js) was **rejected by the client**: "looks like a collection of rectangular boxes rather than a realistic architectural building." It's replaced with an image-based crossfade driven by six photorealistic renders of the same villa at increasing stages of completion. All R3F/Three.js code, the procedural canvas textures, the WebGL-fallback SVG, and the `three`/`@react-three/fiber`/`@react-three/drei` dependencies were deleted outright (not kept as a toggleable alternative) — see git history if v2 is ever needed for reference.

**Architecture:** `ConstructionJourney.tsx` renders six stacked `next/image` elements (`fill`, `object-contain` inside a fixed `aspect-[6/5]` ivory-backed frame — keeps the whole building in view at every stage, never cropped) and crossfades between them keyed off the same `activeStage` state the stage list already drove. See "Preload and crossfade pass (2026-12-19)" below for the current loading/transition behavior — the original all-eager version described here in earlier revisions was replaced for performance reasons.

**Centralized image config:** `CONSTRUCTION_STAGES` in `src/lib/journey.ts` gained an `image` field per stage, pointing at `public/construction-journey/0N-slug.webp`. That file is the single place the image set is declared — swapping in final renders at the same six paths requires zero component changes.

**Interaction model — unchanged from v2, only the renderer changed:** `ConstructionJourney.tsx` still owns a single `activeStage` number (0–5). A `ScrollTrigger` per stage (`onEnter`/`onEnterBack`, both calling `setActiveStage(index)`) drives it from scroll in either direction; clicking a stage calls the same setter plus `scrollIntoView`. The visual panel stays `lg:sticky lg:top-28` while the stage list scrolls past it — this is CSS sticky, not a GSAP `pin: true` lock; it reads and behaves as "pinned" for this use case without pin-spacer/resize/Lenis edge cases, and the client's rejection was specifically about visual fidelity, not this interaction, which tested correctly in v2 and was left alone.

**New: refined six-stage progress indicator.** A row of six clickable segments sits directly under the image panel (amber underline + stage number, syncing with `activeStage`/`aria-current`) — a second, more compact way to jump to any stage besides the existing stage-list rail on the right. On short viewports the indicator can sit just below the fold while a stage transition is mid-scroll (the sticky panel is taller than the viewport at common laptop heights); it's always reachable by continuing to scroll and is fully visible in each stage's settled state — not a defect, just a note for anyone tuning panel height later.

**Accessibility/robustness, in order of precedence:**
1. **`prefers-reduced-motion: reduce`** → `usePrefersReducedMotion()` disables the ScrollTrigger entirely and forces `effectiveStage` to the last index, so the completed villa renders immediately and statically. Manual stage clicks still work; the crossfade still runs (a plain opacity fade reads as acceptable "motion" even under reduced-motion, unlike the old 3D tween) but there's no scroll-driven surprise motion.
2. **Mobile/tablet** — below `lg` the image/crossfade panel and its six-dot progress indicator are hidden entirely (`hidden lg:block`, client request 2026-12-18 — the animated villa read as unnecessary scroll weight on a phone), and each stage list item drops its `lg:min-h-[66vh]` dwell height, so the whole section is just the compact text stage list rather than forcing six screen-heights of scroll on a phone. Clicking a stage still updates `activeStage` and scrolls to it (harmless, just has no visible panel to update on mobile). The grid itself was already `grid-cols-1` below `lg`, so hiding the panel leaves no empty gap — the stage list simply becomes the whole section.
3. **No WebGL fallback needed** — this section no longer uses WebGL at all, so `useWebglSupport.ts` and the no-WebGL SVG fallback were deleted along with the 3D scene.

**`JOURNEY` vs `CONSTRUCTION_STAGES`:** unchanged from v2 — `src/lib/journey.ts` still exports both the original 5-stage `JOURNEY` (Projects page's foundation-to-finishing table, untouched) and the 6-stage `CONSTRUCTION_STAGES` (this section only), kept separate so this redesign couldn't touch Projects page content. Verified via the Projects page loading cleanly with no console errors after this change.

**Current asset status — supplied, licensing unconfirmed (2026-12-19, second replacement):** the client's brief calls for six photorealistic architectural renders of the same two-storey villa (identical camera/dimensions/lighting/background across all six). The files originally referenced here were corrupted placeholder icons; an interim AI-generated set (Higgsfield `nano_banana_3`, chained image-to-image edits) stood in until this second, higher-fidelity set was supplied directly and dropped into `public/construction-journey/` — see IMAGE-ASSETS.md for the full status note (provenance/license not provided, same standing caveat as all other client-supplied photography on this site) and the preload/crossfade pass below for how they're rendered. **If genuine confirmed-license renders or real project photography become available, drop them in at these same six paths with no code or `journey.ts` changes required.**

**Preload and crossfade pass (2026-12-19):** three problems surfaced once real photography (vs. the original tiny schematic placeholders) lived at these paths. (1) All six images previously carried `priority`/`loading="eager"`, forcing ~2MB onto the homepage's initial load for a section that's 5 of 9 and below the fold — fixed in the image-weight pass (see that section below) by dropping to plain lazy loading, which then reintroduced (2) a real risk of the crossfade fading into a not-yet-decoded frame on a slow connection or fast scroll. Fixed with three additions, all scoped to this component: an `IntersectionObserver` on the section root (`rootMargin: '800px 0px'`, gated behind `window.matchMedia('(min-width: 1024px)')` so it never fires on mobile where the whole panel is `hidden` — no point force-fetching six images nothing will render) flips `shouldPreload` true about a viewport before the section is actually visible, switching all six `<Image loading>` from `lazy` to `eager` so the network fetch is well ahead of the user scrolling through the sequence; a `loadedStages` boolean array (set via each `<Image onLoad>`) gates a separate `displayStage` value that only ever advances to a stage once its bytes have actually decoded, so `effectiveStage` (driven live by scroll, used for the text/dots) can run ahead of what the image panel shows for a moment without ever crossfading into a blank frame; (3) the crossfade itself gained a subtle `scale-[1.03] → scale-100` paired with the opacity fade (down from 700ms to 600ms) so the incoming frame visibly "settles into place" rather than reading as a flat double-exposure overlap with the outgoing one — gated behind `usePrefersReducedMotion()` same as the rest of this component, since a scale transform is more motion than the plain-opacity exception DESIGN.md's motion rules otherwise allow.

## Enquiry delivery mechanism

Neither enquiry form (`EnquirySection` on Home, `ContactForm` on `/contact`) claims server-side delivery it doesn't have. On submit each (a) best-effort POSTs to `/api/enquiry` (validates + logs server-side only — no email provider wired), and (b) opens a `mailto:` link pre-filled to `SITE.email` with the enquiry as the body via `buildEnquiryMailto()` (`site/src/lib/enquiry.ts`, shared by both forms), which is the actual delivery path today (routes through the visitor's own mail client). Both the submit button's helper text ("Submitting opens your email app with this enquiry pre-filled — it does not send automatically") and the post-submit state ("your email app should have opened... hit send to complete") say this explicitly — never change this copy to imply automatic delivery until a real transactional-email integration (Resend/SMTP) is wired in `/api/enquiry`.

The Contact page's form is the richer of the two (adds Project Type, Quantity Required and Delivery Location, built from `INDUSTRIES`/`MATERIALS` data) and supports a `?material=<slug>` query param (read via `useSearchParams`, wrapped in `<Suspense>` per Next's requirement) to preselect a material — every "Enquire About {material}" link from the Material Solutions page uses this. The Home page's form stays simpler by design (name/phone/email/material/message) as a low-friction same-page option.

The Contact page's Google Maps embed (`mapsEmbedSrc()` in `site-config.ts`, a key-less `google.com/maps?...&output=embed` iframe) and the footer/enquiry "Get Directions" links (`mapsHref()`) all resolve from `SITE.address.coordinates` (client-confirmed lat/lng, 2026-12-18), not an address-text search — so the pin is exact rather than geocoding-dependent. Both functions take no arguments; there is only one business address, so there is nothing to pass.

## WhatsApp integration

Site-wide floating button (`site/src/components/WhatsAppButton.tsx`, mounted once in the root layout) — a pill in WhatsApp's own brand green (`#25D366`), bottom-right, fixed, that expands on hover to reveal a "Chat on WhatsApp" label and collapses back to an icon-only circle. This is a **deliberate, documented exception** to the navy/amber-only palette rule and the sharp-corner `Button` theme: WhatsApp's green + rounded-pill shape is the universally recognized affordance for this specific action, and fighting that recognizability for brand purity would hurt usability more than it helps the brand. It is hand-built (not Astryx's `Button`) because it needs the hover-expand width animation and fixed positioning Astryx's `Button` doesn't support. Entrance animation follows the same safety rules as the Hero (gated behind `prefers-reduced-motion`, with a hard timeout fallback that force-clears any stalled GSAP state) — confirmed visible immediately under reduced motion.

`whatsappHref(message)` (`site-config.ts`) builds a `wa.me` deep link with a pre-filled message; `buildEnquiryWhatsapp(data)` (`site/src/lib/enquiry.ts`, sharing line-building logic with `buildEnquiryMailto`) builds one from a full enquiry payload. Both enquiry forms (Home's `EnquirySection`, `/contact`'s `ContactForm`) offer WhatsApp as an explicit alternative on their post-submit screen — "Or send it on WhatsApp instead →" — pre-filled with everything the visitor just typed, alongside the existing mailto handoff. WhatsApp links also appear in the footer and on the Contact page's contact-details list, consistent with phone/email.

## SEO infrastructure (2026-12-18)

**Domain:** `SITE_URL` in `site-config.ts` — confirmed by the client (2026-12-18) as `https://gsim.co.in`. Overridable via `NEXT_PUBLIC_SITE_URL` so the domain drops in without a code change if it ever changes; every canonical URL, the sitemap, robots.txt and JSON-LD derive from this one constant.

**Per-page metadata** goes through `pageMetadata()` (`site/src/lib/seo.ts`), not raw `Metadata` objects — Next.js replaces (doesn't deep-merge) same-named metadata fields between a layout and a page, so a page that only set `title`/`description` would silently lose the layout's `openGraph`/`twitter` defaults. `pageMetadata({title, description, path})` builds the complete object (title, description, canonical, full openGraph + twitter) in one call; all 6 non-Home pages use it, Home itself still sets metadata directly in the root layout (unchanged structurally, now with `metadataBase` + full OG/Twitter added).

**Structured data:** `organizationJsonLd()` (`HomeAndConstructionBusiness` — the schema.org subtype for a home/construction-sector business, confirmed against schema.org's own type hierarchy, not guessed) renders once in the root layout with NAP + geo coordinates, all pulled from `SITE` — no invented hours, price range or ratings. `breadcrumbJsonLd()` renders per non-Home page via a shared `<JsonLd data={...}>` component (`site/src/components/JsonLd.tsx`, a one-line `dangerouslySetInnerHTML` wrapper — the payload is always our own computed object, never user input).

**`robots.ts` / `sitemap.ts`** (Next.js file conventions, `site/src/app/`): robots allows everything except `/api/` and points at `${SITE_URL}/sitemap.xml`; sitemap lists all 7 routes with hand-set priority/changeFrequency (no dynamic routes exist on this site, so no pagination needed).

**GA4 and Search Console are infrastructure-only, deliberately inert:** `GoogleAnalytics.tsx` renders nothing unless `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set; the layout's `verification.google` is `undefined` unless `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` is set. Per the client's explicit instruction, no real property ID or verification token was fabricated — drop real values into those two env vars to activate.

**Hreflang/international SEO: deliberately not implemented.** Single language (English), single market (India), no i18n routing — forcing hreflang tags on a one-locale site is incorrect, not a missing feature. Revisit only if a genuine second-locale version of the site is built.

**`public/llms.txt`** — a short factual summary (company facts, page list) for AI crawlers/answer engines, sourced only from `SITE` and the real page list. Explicitly tells AI systems the material/industry photography is illustrative stock, not GSIM's own facilities, echoing the disclaimer already on-page.

**Already compliant before this pass, verified rather than assumed:** every page already had exactly one `<h1>` and logical `h2`/`h3` nesting; every `<img>` already had non-empty, descriptive alt text (42/42 checked on Home); no broken internal links (every `href` resolves to a real route or in-page anchor); mobile viewport meta tag present (Next.js default). Nothing here needed fixing — see the SEO audit report for the full verification evidence.

**On-page completion pass (2026-12-18, second pass):** the audit above flagged three over-length meta descriptions; checking again during this pass found two more it had missed (Industries, Capabilities) — all five are now ≤160 characters. The bigger finding was genuine thin content on Industries (102 words), Capabilities (173) and Projects (114) — real B2B commercial pages that thin tend to under-rank. Fixed with content that was either already written and simply unused, or a natural, non-duplicative extension of what was already there — nothing invented:
- Each of the 5 `INDUSTRIES` entries (`lib/industries.ts`) gained one more sentence describing how supply actually works for that project type (e.g. villas: "Specification stays consistent across the plot, from structural work through to the final surface.") — same two render sites (`IndustryStory.tsx`, `IndustriesNav.tsx`) pick it up with no component change, and the `grid-rows-[1fr]` expand animation in `IndustriesNav` already accommodates variable content height.
- The Projects page's "Foundation to Finishing" table was rendering `stage.title` and `stage.materials` but never `stage.description` — a field that already existed, fully written, in `JOURNEY` (`lib/journey.ts`). Surfacing it added ~95 words of real content for zero new copywriting.
- Industries, Capabilities and Projects each gained one new lead paragraph directly under their `<h1>`, matching the exact pattern Contact's masthead already used (`<p className="mt-5 max-w-lg text-white/80">`) — no new section or layout, just filling an empty slot the pattern already implied.
- Contact's existing lead paragraph gained one more sentence (call/WhatsApp vs. the form); its NAP `<dl>` is now wrapped in a semantic `<address>` (with `not-italic` to neutralize the browser default) — correct HTML5 usage, not a visual change.
- `organizationJsonLd()` gained a `hasOfferCatalog` listing each material category as an `Offer`/`Service` (schema.org's documented pattern for exactly this) — built from the real `MATERIALS` list, explicitly filtering out Gypsum Plaster since its `status: 'pending-confirmation'` means asserting it as a confirmed offering would be inaccurate.

Result: Industries 102→212 words, Capabilities 173→205, Projects 114→223 — all from real, already-true content, none of it padding for padding's sake.

## Image weight and eager-loading pass (2026-12-19)

**Root cause of slow page loads:** every photographic source in `public/images/` and `public/materials/` was an uncompressed PNG at 1672×941–2272×1817, 1.9–3.1MB each (~45MB across 17 files), despite none of them needing PNG's lossless/alpha capability — they're photographs. Next.js's built-in image optimizer re-encodes these to AVIF/WebP at request time, which masks the problem in a warmed production cache but still means every cold request (dev server, a fresh deploy, a cache miss) decodes a multi-megabyte source before resizing. Re-encoded all 17 to WebP (quality 82) at their native dimensions: ~45MB → ~4.5MB on disk, a ~90% reduction, with no visible quality loss. The favicon source (`gsim-favicon.png`, 1254×1254/1.3MB, rendered nowhere larger than 112px in `IntroOverlay.tsx`) was additionally resized to 512×512 before a lossless WebP re-encode (→ ~140KB); the header/footer logo (`gs-infra-minerals-logo.png`, has transparency) was re-encoded lossless WebP at its original 2170×725 (742KB → ~500KB — lossless can't shrink a gradient-heavy PNG as much as the lossy photos, but it's still a clean format swap with zero visual change).

**Two real eager-loading bugs, not just file weight:** `ConstructionJourney.tsx` (Home, section 5 of 9) and `ProjectApplications.tsx` (Home, section 8 of 9) both forced every stacked/carousel image to load immediately via `loading="eager"` (plus `priority` on the first Construction Journey frame), regardless of scroll position. That was a reasonable call when Construction Journey's six images were tiny schematic placeholders (see the AI-render pass above) but turned into ~1.9MB of forced-immediate network weight once real photography replaced them, on a section nobody sees without scrolling most of the way down the homepage. Fixed by removing both overrides — Next's default lazy, viewport-based loading now governs all of it; neither section's images compete with the Hero image (the page's real LCP element, correctly still `priority`) for initial bandwidth.

**Image renaming:** the nine generic illustrative photos (`gsim-image1.png` … `gsim8.png`, `GSIM-image.png`) were reused across multiple pages/contexts under meaningless sequential names. Renamed to describe what's actually in the frame (e.g. `materials-yard-sunrise.webp`, `villa-street-towers-construction.webp`) rather than any one page's caption, since the same file serves different captions in different places — see IMAGE-ASSETS.md's "general photography" register for the full file → subject → usage mapping. Material-category photos already had descriptive names (`cement-material.png` etc.) and only needed the format swap. Alt text was already descriptive per-image (not filename-derived) from the original SEO pass and needed no changes.

**Left alone, flagged not fixed:** `GSIM-hero.jpg`, `GSIM-apt.jpg`, `GSIM-reg.jpg` (unused, pre-existing, already logged in IMAGE-ASSETS.md as "awaiting direction") and `GSIMLOGO.png`/`logo-gsim.png` (superseded, already logged as unused/kept-for-rollback) were not touched — they add disk weight but are never fetched by a page load, so they're not a performance cause; deleting them is a content decision for the client, not a perf fix.
