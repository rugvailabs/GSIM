export type Material = {
  slug: string;
  name: string;
  description: string;
  image: string;
  status?: 'pending-confirmation';
};

export const MATERIALS: Material[] = [
  {
    slug: 'cement',
    name: 'Cement',
    description: 'Bulk cement supply staged and dispatched for foundation through finishing work.',
    image: '/images/gsim-image3.png',
  },
  {
    slug: 'bricks',
    name: 'Bricks',
    description: 'Structural clay bricks stocked at volume for walling and masonry.',
    image: '/images/gsim-image1.png',
  },
  {
    slug: 'blocks',
    name: 'Blocks',
    description: 'Concrete and AAC blocks for fast, consistent wall construction.',
    image: '/images/gsim-image3.png',
  },
  {
    slug: 'mixtures',
    name: 'Construction Mixtures',
    description: 'Aggregate, sand and ready mixtures sourced and delivered in bulk.',
    image: '/images/gsim-image3.png',
  },
  {
    slug: 'steel',
    name: 'Steel & TMT Bars',
    description: 'Reinforcement steel and TMT bars for structural integrity at scale.',
    image: '/images/gsim-image1.png',
  },
  {
    slug: 'tiles',
    name: 'Tiles',
    description: 'Flooring and wall tiles across finishes, sourced for project-scale delivery.',
    image: '/images/gsim-image3.png',
  },
  {
    slug: 'flooring',
    name: 'Flooring',
    description: 'Flooring material solutions for residential and commercial finishing.',
    image: '/images/gsim-image3.png',
  },
  {
    slug: 'pavers',
    name: 'Parking Pavers',
    description: 'Interlocking pavers for driveways, parking and outdoor hardscape.',
    image: '/images/gsim-image3.png',
  },
  {
    slug: 'gypsum-plaster',
    name: 'Gypsum Plaster',
    description: 'Gypcrete gypsum plaster, 25kg bags, smooth finish — supply availability pending confirmation.',
    image: '/images/gsim-image4.png',
    status: 'pending-confirmation',
  },
];

export const CEMENT_BRANDS = [
  'UltraTech Cement',
  'Bharathi Cement',
  'ACC',
  'Ambuja Cement',
  'Sagar Cement',
  'Maha Cement',
  'Chettinad Cement',
  'Shree Cement',
  'Nagarjuna Cement',
  'KCP Cement',
  'Ramco Cement',
  'Parasakti Cement',
];
