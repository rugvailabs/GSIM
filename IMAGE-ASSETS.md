# GSIM Image Assets

Central record of every image used on the site: where it's used, what it depicts, and its licensing/status. Update this file whenever an image is added, replaced, or reassigned — never swap an image in a component without updating its row here.

All images live in `public/images/` and are referenced by root-relative path (`/images/<file>`).

## Status legend

- **Temporary** — client-supplied stock/generated photography, used as an honest placeholder. Illustrative only; does not depict a GSIM-owned facility, vehicle, or completed project.
- **Final** — confirmed for production use (none yet; all current photography is Temporary).

## Source & licensing note

These 10 files were supplied directly in the project folder at project start (`C:\GSIM\images`, now `site/public/images/`). Their original source, photographer, and license were **not provided** and have not been independently verified by this build. They are used as temporary illustrative placeholders only, per the client's instruction not to delay development over missing final photography. **Before this site goes to production, each image's licensing must be confirmed (or the image replaced with a confirmed-licensed photo)** — "it was in the project folder" is not proof of usage rights.

## Asset register — by file

With only 10 source images spread across 7 pages (9 material categories, 5 industries, an 8-image project gallery, and 6 page mastheads), every photo is deliberately reused multiple times with different, honest captions. This is expected under the current asset constraints, not an oversight.

| File | Native size | Subject | Used on |
|---|---|---|---|
| `GSIMLOGO.png` | 1535×1024, transparent background | GSIM logo lockup with tagline (alpha-transparent) | Header/nav bar only |
| `logo-gsim.png` | 1536×1024, white card background | GSIM logo lockup with tagline (opaque) | Footer (needs an opaque or light backing — its dark-navy lettering would be unreadable directly on the navy footer without one) |
| `gsim7.png` | 1750×900 | Materials yard at golden hour: trucks, cement, bricks, forklift, crane | Home hero; Materials page CTA band; Projects page CTA band; Material Explorer/detail — "Blocks" |
| `gsim-image4.png` | 1690×950 | Staff reviewing plans at a materials yard | Home + About editorial intro; Material Explorer/detail — "Gypsum Plaster"; Projects gallery — "Villas" |
| `gsim-image3.png` | 1690×950 | Close-up: cement, brick, block, rebar, stone slabs, aggregate | Materials page masthead; Material Explorer/detail — "Cement"; Projects gallery — "Commercial" |
| `gsim-image1.png` | 1750×900 | Yard overview: cement bags, brick, TMT coils, pavers, forklift | Capabilities masthead; Material Explorer/detail — "Bricks"; Projects gallery — "Residential" |
| `gsim6.png` | 1750×900 | Villas and towers at dusk, landscaped street | Home + Industries + About — "Independent Houses"; Material Explorer/detail — "Flooring"; Projects gallery — "Residential" |
| `GSIM-image.png` | 1690×950 | Gated community street, apartments + villas, dusk | Industries page masthead + "Villas"; Material Explorer/detail — "Tiles"; Projects gallery — "Villas" |
| `gsim8.png` | 1690×950 | Aerial dusk view: active cranes beside finished towers/villas/clubhouse | Home + About + Industries CTA bands — "Gated Communities"; Material Explorer/detail — "Parking Pavers"; Projects gallery — "Apartments" |
| `gsim-image5.png` | 1750×900 | Villas + mid-rise construction, crane, trucks | Projects page masthead; Home + Industries + About — "Apartments"; Material Explorer/detail — "Steel & TMT Bars"; Projects gallery — "Apartments" |
| `gsim-image2.png` | 1690×950 | Villas, apartment towers, glass commercial building under construction | About + Capabilities CTA bands; Home + Industries + About — "Commercial Developments"; Material Explorer/detail — "Construction Mixtures"; Projects gallery — "Commercial" |

## Asset register — cement brand logos

Supplied directly by the client (2026-12-18) in `site/public/brands/`, used on the Cement Brands We Supply section (`BrandsShowcase.tsx`, appears on Home and the Materials page). Each sits on its own white card regardless of source background — see DESIGN.md "Cement brands" for why.

| Brand | File | Background |
|---|---|---|
| UltraTech Cement | `ultratech-cement-logo.png` | Transparent |
| Bharathi Cement | `bharathi-logo.png` | Transparent |
| ACC | `ACC-Footer-1.webp` (renamed from `ACC-Footer 1.webp` — spaces in filenames break URL paths) | Transparent |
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
| Home (`/`) | `gsim7.png` | Full-page section-by-section breakdown lives in the table above |
| About (`/about`) | `gsim8.png` | |
| Material Solutions (`/materials`) | `gsim-image3.png` | Each of the 9 materials gets its own detail section with a distinct image (see table above) |
| Industries We Serve (`/industries`) | `GSIM-image.png` | Sticky crossfade reuses each industry's homepage image |
| Our Capabilities (`/capabilities`) | `gsim-image1.png` | No material/industry photography — typographic/editorial only |
| Projects & Applications (`/projects`) | `gsim-image5.png` | 8-image filterable gallery, see `src/lib/projects.ts` |
| Contact (`/contact`) | None — solid navy header | Google Maps embed instead of a photo |

## Known gaps / requests for final photography

Recommended resolution/aspect ratio for all replacements: **16:9 or 4:3, ≥2000px on the long edge**, so the same crops work across hero/masthead bands, 4:3 material panels, and square/portrait industry crops without layout changes.

- [ ] Distinct photography per material category — most categories currently share a crop with another page's use of the same file.
- [x] A transparent-background version of the logo — supplied as `GSIMLOGO.png` (2026-12-18) and now used in the header. Still only a nav-bar-height lockup, not a true overlay-on-photography header (header background stays solid ivory).
- [ ] Gypcrete / Gypsum Plaster specific product photography, once supply is confirmed.
- [x] Cement brand logos — supplied (2026-12-18) and live in `site/public/brands/`; see the dedicated register above. Usage-rights confirmation for these trademarks is still the client's responsibility.
- [ ] Real completed-project photography, once available, to replace the "illustrative imagery" framing on the Projects & Applications page.
- [ ] A dedicated Contact-page photo or office exterior shot, if a photo header is preferred over the current solid-navy one.
- [ ] **Construction Journey 3D visualization** (2026-12-18): currently a parametric Three.js/React Three Fiber scene built from primitive geometry (boxes) with procedurally-generated canvas textures — no external asset was sourced or needed, and none is required for this to work correctly. If higher visual fidelity is wanted later: a professionally modeled **GLB/glTF building** with named mesh groups per construction stage (foundation, structural-frame, floor-slabs, walls, interior-surfaces, finishing) would let the scene swap primitive boxes for real architectural geometry with minimal code change (see DESIGN.md "If real assets become available"). Photographed/rendered **material textures** (brick, concrete, paver, tile — seamless, tileable, ≥512px) could likewise replace the procedural canvas patterns in `site/src/components/sections/journey/textures.ts`. Neither is required; both are optional upgrades.

## Optimization

Images are served via `next/image` (automatic responsive `srcset`, lazy-loading except each page's `priority` masthead image and the Project Applications gallery which uses `loading="eager"` to avoid an empty-panel flash in its horizontally-scrolling track). No manual format conversion was needed — Next's built-in optimizer serves WebP/AVIF where the browser supports it. Swapping any file in `public/images/` for a same-named, same-aspect-ratio final photo requires **no** component/layout changes — only this document needs updating.
