# GSIM Image Assets

Central record of every image used on the site: where it's used, what it depicts, and its licensing/status. Update this file whenever an image is added, replaced, or reassigned — never swap an image in a component without updating its row here.

All images live in `public/images/` and are referenced by root-relative path (`/images/<file>`).

## Status legend

- **Temporary** — client-supplied stock/generated photography, used as an honest placeholder. Illustrative only; does not depict a GSIM-owned facility, vehicle, or completed project.
- **Final** — confirmed for production use (none yet; all current images are Temporary).

## Source & licensing note

These 10 files were supplied directly in the project folder at project start (`C:\GSIM\images`, now moved to `public/images/`). Their original source, photographer, and license were **not provided** and have not been independently verified by this build. They are used here as temporary illustrative placeholders only, per the client's explicit instruction not to delay development over missing final photography. **Before this site goes to production, each image's licensing must be confirmed (or the image replaced with a confirmed-licensed photo)** — do not treat "it was in the project folder" as proof of usage rights.

## Asset register

| File | Used on (page — section) | Subject | Native size | Status |
|---|---|---|---|---|
| `logo-gsim.png` | Global — header, footer | GSIM logo lockup with tagline | 1536×1024, white background | Client asset — final |
| `gsim7.png` | Home — Hero | Materials yard at golden hour: trucks, cement, bricks, forklift, crane | 1750×900 | Temporary |
| `gsim-image4.png` | Home — Editorial Intro | Staff reviewing plans at a materials yard | 1690×950 | Temporary |
| `gsim-image3.png` | Home — Material Explorer (all 8 materials + Gypsum Plaster share this crop) | Close-up: cement, brick, block, rebar, stone slabs, aggregate | 1690×950 | Temporary — see note below |
| `gsim-image1.png` | Home — Material Explorer (Bricks, Steel & TMT Bars) | Yard overview: cement bags, brick, TMT coils, pavers, forklift | 1750×900 | Temporary |
| `gsim6.png` | Home — Industries (Independent Houses) | Villas and towers at dusk, landscaped street | 1750×900 | Temporary |
| `GSIM-image.png` | Home — Industries (Villas) | Gated community street, apartments + villas, dusk | 1690×950 | Temporary |
| `gsim8.png` | Home — Industries (Gated Communities) | Aerial dusk view: active cranes beside finished towers/villas/clubhouse | 1690×950 | Temporary |
| `gsim-image5.png` | Home — Industries (Apartments) | Villas + mid-rise construction, crane, trucks | 1750×900 | Temporary |
| `gsim-image2.png` | Home — Industries (Commercial Developments) | Villas, apartment towers, glass commercial building under construction | 1690×950 | Temporary |
| `gsim-image1.png`, `GSIM-image.png`, `gsim6.png`, `gsim8.png`, `gsim-image5.png` | Home — Project Applications (gallery) | Reused application-context crops (see `src/lib/applications.ts`) | — | Temporary — reused, captioned generically |

**Note on reuse:** with only 10 source images and 9 material categories + 5 industries + a 5-image gallery to illustrate, several images are deliberately reused across sections with different, honest captions (e.g. "independent housing developments," never a specific claim). This is expected under the current asset constraints, not an oversight.

## Known gaps / requests for final photography

Recommended resolution/aspect ratio for all replacements: **16:9 or 4:3, ≥2000px on the long edge**, so the same crops work across the Hero (wide), Material Explorer (4:3 panel), and Industries rows (wide banner) without layout changes.

- [ ] Distinct photography per material category (currently cement/bricks/blocks/mixtures/tiles/flooring/pavers share 1–2 crops of `gsim-image3.png` / `gsim-image1.png`).
- [ ] A transparent-background or white-knockout version of `logo-gsim.png`, to allow a header that overlays photography (current logo has a solid white card background, which prevents a true transparent nav treatment).
- [ ] Gypcrete / Gypsum Plaster specific product photography, once supply is confirmed.
- [ ] Licensed cement brand logos (UltraTech, ACC, Ambuja, etc.) if a logo-based brand showcase is wanted later — current build intentionally uses a typographic list instead, to avoid using unlicensed brand marks.
- [ ] Real completed-project photography, once available, to eventually replace the "illustrative imagery" framing in Project Applications.

## Optimization

Images are served via `next/image` (automatic responsive `srcset`, lazy-loading except hero's `priority` image, served as WebP/AVIF by Next's built-in image optimizer where the browser supports it). No manual format conversion was needed. Swapping any file in `public/images/` for a same-named, same-aspect-ratio final photo requires **no** component/layout changes — only this table needs updating.
