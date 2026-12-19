import type {Metadata} from 'next';
import {MATERIALS} from '@/lib/materials';
import {SITE, SITE_URL} from '@/lib/site-config';

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

// Hero image, real site photography (not a dedicated 1200×630 OG asset —
// see IMAGE-ASSETS.md for a request to commission one). 1750×900 is close
// enough to the 1.91:1 OG ratio that platforms render it without awkward
// cropping.
export const DEFAULT_OG_IMAGE = {
  url: absoluteUrl('/images/materials-yard-sunrise.webp'),
  width: 1750,
  height: 900,
  alt: 'GSIM materials yard — loaded trucks, stacked cement and brick, a crane under construction behind',
};

/**
 * Sitewide brand entity: Organization + HomeAndConstructionBusiness (the
 * schema.org subtype for a business in the home/construction sector —
 * verified against schema.org's own type hierarchy, not guessed). Rendered
 * once in the root layout. Only asserts facts already centralized in
 * SITE — no invented hours, price range, or ratings.
 */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${SITE_URL}/#organization`,
    name: SITE.companyLegalName,
    alternateName: SITE.brand,
    url: SITE_URL,
    logo: absoluteUrl('/images/gs-infra-minerals-logo.webp'),
    image: absoluteUrl('/images/materials-yard-sunrise.webp'),
    description:
      'Bulk construction material supplier — cement, bricks, blocks, mixtures, steel & TMT bars, tiles, flooring and parking pavers — for houses, villas, gated communities, apartments and commercial developments.',
    telephone: SITE.phonePrimary,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${SITE.address.line1}, ${SITE.address.line2}`,
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.address.coordinates.lat,
      longitude: SITE.address.coordinates.lng,
    },
    areaServed: [
      {'@type': 'City', name: 'Hyderabad'},
      {'@type': 'State', name: 'Telangana'},
      {'@type': 'Country', name: 'India'},
    ],
    // Modeled as a Service catalog, not Product listings — GSIM has no
    // published pricing or availability per item, and the one material with
    // unconfirmed supply (Gypsum Plaster, status: 'pending-confirmation') is
    // deliberately excluded so this never asserts an offer that isn't real.
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Material Solutions',
      itemListElement: MATERIALS.filter((m) => m.status !== 'pending-confirmation').map((material) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: `${material.name} Supply`,
          description: material.description,
        },
      })),
    },
  };
}

/**
 * Builds a complete per-page Metadata object (title, description, canonical,
 * full openGraph + twitter) rather than relying on partial inheritance from
 * the root layout — Next.js metadata objects are replaced, not deep-merged,
 * between a layout and a page, so a page that only sets `title` would lose
 * the layout's openGraph entirely. One call site per page keeps this
 * consistent without copy-pasting the og/twitter boilerplate seven times.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  image?: typeof DEFAULT_OG_IMAGE;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: {canonical: path},
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.brand,
      type: 'website',
      locale: 'en_IN',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  };
}

export type BreadcrumbItem = {name: string; path: string};

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
