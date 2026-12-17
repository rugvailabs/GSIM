# GSIM Design System

Locked after Phase 1 asset analysis + Phase 2 direction approval. Source of truth for theme tokens.

## Brand

GSIM Construction Materials — "Build Better. Stronger Together." B2B bulk construction material supplier (cement, bricks, blocks, mixtures, steel/TMT bars, tiles, flooring, parking pavers) for houses, villas, gated communities, apartments and commercial developments. Lead-generation site, not e-commerce.

## Colour — extracted from `images/logo-gsim.png` (exact pixel sample, not estimated)

| Token | Hex | Role |
|---|---|---|
| `--color-navy` | `#01295B` | Dominant brand colour — headers, nav, footer, dark sections, primary text on light |
| `--color-navy-ink` | `#081C33` | Near-black navy for body copy / darkest section backgrounds |
| `--color-amber` | `#F9AB10` | Sparing accent only — CTA fills, active states, dividers, hover underline. Never a background fill, never decorative gradients |
| `--color-ivory` | `#F6F3EC` | Primary light background (warm, not pure white — avoids generic SaaS white) |
| `--color-stone` | `#E7E1D4` | Secondary light surface, card/section alternation against ivory |
| `--color-concrete` | `#9C9384` | Muted text on light, borders, dividers |
| `--color-graphite` | `#23272B` | Body copy on light backgrounds |
| `--color-white` | `#FFFFFF` | Reserved for logo clear-space and rare high-contrast accents only |

Rules: navy-dominant, amber used at <5% of any viewport, no gradients, no glassmorphism, no saturated secondary colours. Alternate ivory/stone light sections with navy-ink dark sections for editorial rhythm.

## Typography (direction — exact families confirmed when Astryx theme is wired)

- Display/headings: Swiss editorial grotesque, tight tracking, large scale, asymmetric placement (not centered).
- Body: humanist sans, generous line-height, restrained size range.
- No decorative/script fonts, no more than 2 families.

## Layout

Asymmetrical editorial grid, generous whitespace, full-bleed photography sections alternating with dense text/data sections. No generic centered card grids, no excessive rounded corners, no emoji icons.

## Imagery

See asset map in conversation history / Phase 1 notes — 9 photographs from `images/`, each assigned to a specific page/section. Treated as illustrative imagery (not evidence of specific GSIM-owned facilities or completed projects) per client restriction.

## Motion

GSAP + ScrollTrigger + Lenis. Cinematic hero entrances, scroll-triggered reveals, clip-path/mask image reveals, layered parallax, staggered entrances, sticky storytelling, selective horizontal scroll, magnetic CTAs, animated SVG, cursor-responsive micro-interactions. All motion respects `prefers-reduced-motion`. Motion/Three.js only where a specific moment justifies it.

## Content facts — placeholders pending client input

Contact details, service area/cities, years in operation, and any real certifications are not yet provided. These render as clearly marked `[TBD]` placeholders in copy until supplied — never invented.
