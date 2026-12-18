export const SITE = {
  companyLegalName: 'GS Infra and Minerals',
  brand: 'GSIM',
  tagline: 'Premier Cement Supplier Nationwide',
  contactPerson: 'G. Gopi',
  phonePrimary: '+91 8125147799',
  phoneSecondary: '+91 7569038693',
  email: 'gsinfraandminerals@gmail.com',
  address: {
    line1: 'Gaddam Residency, Plot No. 595 & 596',
    line2: 'Road No. 34, Sri Ayyappa Society',
    line3: 'Madhapur, Hyderabad, Telangana, India',
    full: 'Gaddam Residency, Plot No. 595 & 596, Road No. 34, Sri Ayyappa Society, Madhapur, Hyderabad, Telangana, India',
    // Confirmed pin (2026-12-18) — do not derive from the address text instead.
    coordinates: {lat: 17.44652944689335, lng: 78.3911821},
  },
  // Confirmed WhatsApp-enabled number (2026-12-18) — do not swap to the
  // secondary number without re-confirming it also has WhatsApp active.
  whatsappNumber: '+91 8125147799',
} as const;

// Production domain — confirmed by the client (2026-12-18). Overridable via
// NEXT_PUBLIC_SITE_URL so the domain can be dropped in without touching code
// if it ever changes. Every canonical URL, the sitemap, robots.txt and
// structured data derive from this single constant.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://gsim.co.in').replace(/\/$/, '');

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
export const mailHref = (email: string) => `mailto:${email}`;
export const mapsHref = () =>
  `https://www.google.com/maps/search/?api=1&query=${SITE.address.coordinates.lat},${SITE.address.coordinates.lng}`;
export const mapsEmbedSrc = () =>
  `https://www.google.com/maps?q=${SITE.address.coordinates.lat},${SITE.address.coordinates.lng}&output=embed`;
export const whatsappHref = (message: string) =>
  `https://wa.me/${SITE.whatsappNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`;
