export type Industry = {
  name: string;
  image: string;
  description: string;
  materials: string[];
};

export const INDUSTRIES: Industry[] = [
  {
    name: 'Independent Houses',
    image: '/images/gsim6.png',
    description: 'Single-plot builds that need the full material range in smaller, precisely-timed quantities.',
    materials: ['Cement', 'Bricks', 'Steel & TMT Bars', 'Tiles'],
  },
  {
    name: 'Villas',
    image: '/images/GSIM-image.png',
    description: 'Premium finishes alongside structural supply — flooring and pavers matched to design intent.',
    materials: ['Blocks', 'Tiles', 'Flooring', 'Parking Pavers'],
  },
  {
    name: 'Gated Communities',
    image: '/images/gsim8.png',
    description: 'Multi-unit phased delivery, coordinated across several buildings on one schedule.',
    materials: ['Cement', 'Blocks', 'Construction Mixtures', 'Parking Pavers'],
  },
  {
    name: 'Apartments',
    image: '/images/gsim-image5.png',
    description: 'High-rise volume: structural materials staged floor-by-floor as the build climbs.',
    materials: ['Steel & TMT Bars', 'Cement', 'Bricks', 'Flooring'],
  },
  {
    name: 'Commercial Developments',
    image: '/images/gsim-image2.png',
    description: 'Larger-scale specification work, coordinated directly with site and procurement teams.',
    materials: ['Steel & TMT Bars', 'Construction Mixtures', 'Tiles', 'Flooring'],
  },
];
