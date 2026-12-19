# GSIM Image Assets

Central record of every image used on the site: where it's used, what it depicts, and its licensing/status. Update this file whenever an image is added, replaced, or reassigned — never swap an image in a component without updating its row here.

Images live in `public/images/` (general photography), `public/materials/` (per-material photography), and `public/brands/` (cement brand logos), each referenced by its root-relative path.

## Status legend

- **Temporary** — client-supplied stock/generated photography, used as an honest placeholder. Illustrative only; does not depict a GSIM-owned facility, vehicle, or completed project.
- **Final** — confirmed for production use (none yet; all current photography is Temporary).

## Source & licensing note

Photography in `public/images/` was supplied directly in the project folder at project start and in later batches; `public/materials/` and `public/brands/` were supplied by the client on 2026-12-18. Original source, photographer, and license were **not provided** for any of these and have not been independently verified by this build. They are used as temporary illustrative placeholders only, per the client's instruction not to delay development over missing final assets. **Before this site goes to production, each image's licensing must be confirmed (or the image replaced with a confirmed-licensed asset)** — "it was supplied by the client" is not proof of usage rights for third-party stock or trademarks.

## Asset register — material-specific photography (`public/materials/`)

Supplied by the client (2026-12-18), replacing the general-purpose photos previously reused for these materials. Used on both the Home page's Material Explorer and each material's detail section on `/materials` (`src/lib/materials.ts` → `image` field drives both).

| Material | File | Subject |
|---|---|---|
| Cement | `cement-material.png` | Cement mixer pouring at an active site, bagged cement stacked in foreground |
| Bricks | `bricks-material.png` | Worker laying a brick wall, stacked brick pallets |
| Blocks | `blocks-material.png` | Workers laying concrete block wall, block pallets in foreground |
| Construction Mixtures | `mixtures-material.png` | Aggregate/sand/cement buckets, mixer, worker plastering a wall |
| Steel & TMT Bars | `steel-material.png` | Bundled rebar at a site, worker cutting rebar, structural frame behind |
| Tiles | `tiles-material.png` | Worker tiling a wall, tile samples and tools in foreground |
| Gypsum Plaster | `gypsum-plaster-material.png` | Plastered interior room, gypsum bags and trowel |

**Not yet covered** — Flooring and Parking Pavers have no dedicated photo supplied; they continue to use general-purpose images (`gsim6.png` and `gsim8.png` respectively — see table below). Supply dedicated photography for these two to complete the set.

**Note:** the supplied folder was named `Material Solutions/` with per-word-capitalized filenames (e.g. `Gypsum Plaster.png`) — renamed to `public/materials/<slug>-material.png` (lowercase, no spaces) since spaces in a path break as a URL; same issue and fix as the earlier `ACC-Footer 1.webp` rename.

## Asset register — cement brand logos (`public/brands/`)

Supplied directly by the client (2026-12-18), used on the Cement Brands We Supply section (`BrandsShowcase.tsx`, appears on Home and the Materials page). Each sits on its own white card regardless of source background — see DESIGN.md "Cement brands" for why.

| Brand | File | Background |
|---|---|---|
| UltraTech Cement | `ultratech-cement-logo.png` | Transparent |
| Bharathi Cement | `bharathi-logo.png` | Transparent |
| ACC | `ACC-Footer-1.webp` (renamed from `ACC-Footer 1.webp`) | Transparent |
| Ambuja Cement | `Ambuja.jpg` | Opaque white |
| Sagar Cement | `Sagar.jpg` | Opaque white |
| Maha Cement | `maha-cement-logo-white2021-1.png` | Transparent (red/black ink, despite the filename) |
| Chettinad Cement | `Chettinad-footer-logo-1.png` | Transparent |
| Shree Cement | `Shree.jpg` | Opaque white |
| Nagarjuna Cement | `Nagarjuna.jpg` | Opaque white |
| KCP Cement | `kcp-logo.png` | Transparent |
| Ramco Cement | `RAMCO.jpg` | Opaque brand-orange (shows as a small colour patch on its white card — a property of the source file, not fixable without re-exporting the asset) |
| Parasakti Cement | `parasakthi-logo-small.jpg` | Opaque brand-orange (same caveat as Ramco) |

**Licensing note:** these are real third-party trademarks. Usage-rights confirmation is the client's responsibility; this build has not independently verified permission to display them.

## Asset register — Construction Journey renders (`public/construction-journey/`)

Used only by the Construction Journey section on Home (`ConstructionJourney.tsx`), driven by the `image` field on each `CONSTRUCTION_STAGES` entry in `src/lib/journey.ts`.

| Stage | File | Status |
|---|---|---|
| 01 Foundation | `01-foundation.webp` | **AI-generated illustrative render** |
| 02 Structural Framework | `02-structural-framework.webp` | **AI-generated illustrative render** |
| 03 Floor Slabs | `03-floor-slabs.webp` | **AI-generated illustrative render** |
| 04 Walls & Building Envelope | `04-walls-envelope.webp` | **AI-generated illustrative render** |
| 05 Interior Surfaces | `05-interior-surfaces.webp` | **AI-generated illustrative render** |
| 06 Final Finishing | `06-final-finishing.webp` | **AI-generated illustrative render** |

**Status note (2026-12-19):** the client intended to supply six photorealistic architectural renders at these exact filenames, but the files actually present at that path were corrupted — each was a generic "image unavailable" placeholder icon (SVG content) saved with a `.webp` extension, not real image data. Six flat schematic placeholders were used temporarily so the component could be built and tested honestly, then replaced with six AI-generated photorealistic renders of a modern two-storey villa (Higgsfield `nano_banana_3`, one text-to-image generation for stage 1, then five sequential image-to-image edits each chained from the previous stage's output to hold camera angle, plot, lighting and background fixed while progressing foundation → columns/beams → floor slabs → brick walls & openings → plastered/glazed shell → finished villa with driveway and landscaping). These are illustrative AI renders, not photography of an actual GSIM project — do not caption or describe them as real project photos anywhere on the site. If the client later supplies genuine architectural renders or real project photography of the same build, drop the files in at these same paths; no code changes required.

## Asset register — general photography (`public/images/`)

| File | Native size | Subject | Used on |
|---|---|---|---|
| `gs-infra-minerals-logo.png` | 2170×725, transparent background | Current "GS Infra and Minerals" logo lockup (navy wordmark + amber icons, full "Premier Cement Supplier Nationwide" tagline) | Header (direct, ivory bg) and Footer (wrapped in a `bg-white p-3` card in `SiteFooter.tsx` — navy lettering needs a light backing on the navy footer, same reasoning `logo-gsim.png` used to document). Supplied (2026-12-18) as `GS-Infra&Minerals.png`; renamed to drop the `&`, same reasoning as the earlier `ACC-Footer 1.webp` rename. |
| `GSIMLOGO.png` | 1535×1024, transparent background | Superseded logo lockup, no longer referenced in code | Unused — kept in case of rollback |
| `logo-gsim.png` | 1536×1024, white card background | Superseded logo lockup, no longer referenced in code | Unused — kept in case of rollback |
| `gsim7.png` | 1750×900 | Materials yard at golden hour: trucks, cement, bricks, forklift, crane | Home hero; Materials page CTA band; Projects page CTA band |
| `gsim-image4.png` | 1690×950 | Staff reviewing plans at a materials yard | Home + About editorial intro; Projects gallery — "Villas" |
| `gsim-image3.png` | 1690×950 | Close-up: cement, brick, block, rebar, stone slabs, aggregate | Materials page masthead; Projects gallery — "Commercial" |
| `gsim-image1.png` | 1750×900 | Yard overview: cement bags, brick, TMT coils, pavers, forklift | Capabilities masthead; Projects gallery — "Residential" |
| `gsim6.png` | 1750×900 | Villas and towers at dusk, landscaped street | Home + Industries + About — "Independent Houses"; Material Explorer/detail — "Flooring"; Projects gallery — "Residential" |
| `GSIM-image.png` | 1690×950 | Gated community street, apartments + villas, dusk | Industries page masthead + "Villas"; Projects gallery — "Villas" |
| `gsim8.png` | 1690×950 | Aerial dusk view: active cranes beside finished towers/villas/clubhouse | Home + About + Industries CTA bands — "Gated Communities"; Material Explorer/detail — "Parking Pavers"; Projects gallery — "Apartments" |
| `gsim-image5.png` | 1750×900 | Villas + mid-rise construction, crane, trucks | Projects page masthead; Home + Industries + About — "Apartments"; Projects gallery — "Apartments" |
| `gsim-image2.png` | 1690×950 | Villas, apartment towers, glass commercial building under construction | About + Capabilities CTA bands; Home + Industries + About — "Commercial Developments"; Projects gallery — "Commercial" |

## Asset register — favicon (`public/images/gsim-favicon.png` → `site/src/app/`)

Supplied (2026-12-18) as `public/images/gsim-favicon.png` (1254×1254, navy rounded-square app-icon with white "GSIM" wordmark). Wired via Next.js's file-convention icons (no `metadata.icons` code needed):

| File | Derived from | Purpose |
|---|---|---|
| `site/src/app/icon.png` | `gsim-favicon.png`, resized to 512×512 | Modern `<link rel="icon">` (PNG) |
| `site/src/app/favicon.ico` | `gsim-favicon.png`, multi-res (16/32/48/64px) | Legacy `/favicon.ico` request, browser tab icon |

Both replace Next.js's default placeholder icon that shipped with the project scaffold.

## Asset register — unused, awaiting direction

Supplied (2026-12-18) in `site/public/images/` but not wired into any page yet:

| File | Subject |
|---|---|
| `GSIM-hero.jpg` | Construction site at golden hour — steel-frame building, truck loaded with beams and bricks |
| `GSIM-apt.jpg` | Luxury apartment complex with pool and landscaped gardens |
| `GSIM-reg.jpg` | Modern luxury villa, dusk |

## Asset register — by page

| Page | Masthead/hero image | Notes |
|---|---|---|
| Home (`/`) | `gsim7.png` | Material Explorer uses per-material photos from `public/materials/` where supplied |
| About (`/about`) | `gsim8.png` | |
| Material Solutions (`/materials`) | `gsim-image3.png` | Each material's detail section uses its dedicated photo from `public/materials/` (7 of 9 covered — see that register) |
| Industries We Serve (`/industries`) | `GSIM-image.png` | Sticky crossfade reuses each industry's homepage image |
| Our Capabilities (`/capabilities`) | `gsim-image1.png` | No material/industry photography — typographic/editorial only |
| Projects & Applications (`/projects`) | `gsim-image5.png` | 8-image filterable gallery, see `src/lib/projects.ts` |
| Contact (`/contact`) | `contact-banner.png` | Hard hat, blueprints and bricks at a site; Google Maps embed further down the page for the actual location |

## Known gaps / requests for final photography

Recommended resolution/aspect ratio for all replacements: **16:9 or 4:3, ≥2000px on the long edge**, so the same crops work across hero/masthead bands, 4:3 material panels, and square/portrait industry crops without layout changes.

- [ ] Dedicated photography for **Flooring** and **Parking Pavers** — the only two material categories still on general-purpose images (see the material-specific register above).
- [x] A transparent-background version of the logo — supplied as `GSIMLOGO.png` (2026-12-18), then superseded by `gs-infra-minerals-logo.png` (2026-12-18), now used in header and footer. Still only a nav-bar-height lockup, not a true overlay-on-photography header (header background stays solid ivory).
- [x] A favicon — supplied as `gsim-favicon.png` (2026-12-18), wired as `site/src/app/icon.png` + `favicon.ico`, replacing Next.js's default placeholder.
- [ ] Gypcrete / Gypsum Plaster specific *product* photography (bag/finish close-up) — the current `gypsum-plaster-material.png` is a general plastering/interior shot, not a Gypcrete-branded product photo.
- [x] Cement brand logos — supplied (2026-12-18) and live in `site/public/brands/`; see the dedicated register above. Usage-rights confirmation for these trademarks is still the client's responsibility.
- [x] Distinct photography per material category — 7 of 9 now covered via `public/materials/` (2026-12-18); Flooring and Parking Pavers remain outstanding (see above).
- [ ] Real completed-project photography, once available, to replace the "illustrative imagery" framing on the Projects & Applications page.
- [x] A dedicated Contact-page masthead photo — supplied as `contact-banner.png` (2026-12-18), replacing the solid-navy header.
- [ ] **Construction Journey photorealistic villa renders** (2026-12-18, supersedes the earlier 3D-visualization entry): the 3D scene was rejected and replaced with an image-crossfade section (see DESIGN.md "Construction Journey — image scrollytelling (v3)"). Six photorealistic renders of one modern two-storey villa are needed at `public/construction-journey/01-foundation.webp` through `06-final-finishing.webp` — same camera, dimensions, lighting, composition and background across all six, showing foundation → structural frame → floor slabs → walls/openings → interior surfaces → a fully finished villa. Currently filled with clearly-labeled temporary schematic placeholders (see the dedicated register above); this is a blocking gap, not optional.

## Optimization

Images are served via `next/image` (automatic responsive `srcset`, lazy-loading except each page's `priority` masthead image and the Project Applications gallery which uses `loading="eager"` to avoid an empty-panel flash in its horizontally-scrolling track). No manual format conversion was needed — Next's built-in optimizer serves WebP/AVIF where the browser supports it. Swapping any file in `public/images/`, `public/materials/` or `public/brands/` for a same-named, same-aspect-ratio final asset requires **no** component/layout changes — only this document needs updating.
