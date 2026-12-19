export type Industry = {
  name: string;
  image: string;
  description: string;
  materials: string[];
};

export const INDUSTRIES: Industry[] = [
  {
    name: 'Independent Houses',
    image: '/images/villa-apartment-community-dusk.webp',
    description:
      'Single-plot builds that need the full material range in smaller, precisely-timed quantities. Supply is sequenced to match one site’s own pace, not stocked in bulk ahead of need.',
    materials: ['Cement', 'Bricks', 'Steel & TMT Bars', 'Tiles'],
  },
  {
    name: 'Villas',
    image: '/images/gated-community-street-apartments-villas.webp',
    description:
      'Premium finishes alongside structural supply — flooring and pavers matched to design intent. Specification stays consistent across the plot, from structural work through to the final surface.',
    materials: ['Blocks', 'Tiles', 'Flooring', 'Parking Pavers'],
  },
  {
    name: 'Gated Communities',
    image: '/images/aerial-development-construction-cranes.webp',
    description:
      'Multi-unit phased delivery, coordinated across several buildings on one schedule. Volumes are planned against the community’s overall build sequence, not negotiated block by block.',
    materials: ['Cement', 'Blocks', 'Construction Mixtures', 'Parking Pavers'],
  },
  {
    name: 'Apartments',
    image: '/images/villa-apartments-construction-site.webp',
    description:
      'High-rise volume: structural materials staged floor-by-floor as the build climbs. Steel and cement delivery is paced to the pour schedule, not handed over as one upfront volume.',
    materials: ['Steel & TMT Bars', 'Cement', 'Bricks', 'Flooring'],
  },
  {
    name: 'Commercial Developments',
    image: '/images/villa-street-towers-construction.webp',
    description:
      'Larger-scale specification work, coordinated directly with site and procurement teams. Quantities and timelines are agreed before material moves, not revised after delivery begins.',
    materials: ['Steel & TMT Bars', 'Construction Mixtures', 'Tiles', 'Flooring'],
  },
];
