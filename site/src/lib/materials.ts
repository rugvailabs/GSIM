export type Material = {
  slug: string;
  name: string;
  description: string;
  applications: string[];
  image: string;
  status?: 'pending-confirmation';
};

export const MATERIALS: Material[] = [
  {
    slug: 'cement',
    name: 'Cement',
    description: 'Bulk cement supply staged and dispatched for foundation through finishing work.',
    applications: ['Foundations & footings', 'RCC structural work', 'Plastering & masonry'],
    image: '/materials/cement-material.webp',
  },
  {
    slug: 'bricks',
    name: 'Bricks',
    description: 'Structural clay bricks stocked at volume for walling and masonry.',
    applications: ['Load-bearing walls', 'Partition walls', 'Boundary & compound walls'],
    image: '/materials/bricks-material.webp',
  },
  {
    slug: 'blocks',
    name: 'Blocks',
    description: 'Concrete and AAC blocks for fast, consistent wall construction.',
    applications: ['Fast-track wall construction', 'Partition walls', 'Compound walls'],
    image: '/materials/blocks-material.webp',
  },
  {
    slug: 'mixtures',
    name: 'Construction Mixtures',
    description: 'Aggregate, sand and ready mixtures sourced and delivered in bulk.',
    applications: ['Ready-mix concrete', 'Plastering mixes', 'Sub-base & backfill'],
    image: '/materials/mixtures-material.webp',
  },
  {
    slug: 'steel',
    name: 'Steel & TMT Bars',
    description: 'Reinforcement steel and TMT bars for structural integrity at scale.',
    applications: ['RCC reinforcement', 'Columns & beams', 'Slab reinforcement'],
    image: '/materials/steel-material.webp',
  },
  {
    slug: 'tiles',
    name: 'Tiles',
    description: 'Flooring and wall tiles across finishes, sourced for project-scale delivery.',
    applications: ['Flooring finishes', 'Wall cladding', 'Bathroom & kitchen surfaces'],
    image: '/materials/tiles-material.webp',
  },
  {
    slug: 'flooring',
    name: 'Flooring',
    description: 'Flooring material solutions for residential and commercial finishing.',
    applications: ['Residential flooring', 'Commercial flooring', 'Common-area finishes'],
    image: '/images/villa-apartment-community-dusk.webp',
  },
  {
    slug: 'pavers',
    name: 'Parking Pavers',
    description: 'Interlocking pavers for driveways, parking and outdoor hardscape.',
    applications: ['Driveways', 'Parking areas', 'Pathways & podiums'],
    image: '/images/aerial-development-construction-cranes.webp',
  },
  {
    slug: 'gypsum-plaster',
    name: 'Gypsum Plaster',
    description: 'Gypcrete gypsum plaster, 25kg bags, smooth finish — supply availability pending confirmation.',
    applications: ['Interior wall finishing', 'Ceiling finishing'],
    image: '/materials/gypsum-plaster-material.webp',
    status: 'pending-confirmation',
  },
];

export type CementBrand = {
  name: string;
  logo: string;
};

export const CEMENT_BRANDS: CementBrand[] = [
  {name: 'UltraTech Cement', logo: '/brands/ultratech-cement-logo.png'},
  {name: 'Bharathi Cement', logo: '/brands/bharathi-logo.png'},
  {name: 'ACC', logo: '/brands/ACC-Footer-1.webp'},
  {name: 'Ambuja Cement', logo: '/brands/Ambuja.jpg'},
  {name: 'Sagar Cement', logo: '/brands/Sagar.jpg'},
  {name: 'Maha Cement', logo: '/brands/maha-cement-logo-white2021-1.png'},
  {name: 'Chettinad Cement', logo: '/brands/Chettinad-footer-logo-1.png'},
  {name: 'Shree Cement', logo: '/brands/Shree.jpg'},
  {name: 'Nagarjuna Cement', logo: '/brands/Nagarjuna.jpg'},
  {name: 'KCP Cement', logo: '/brands/kcp-logo.png'},
  {name: 'Ramco Cement', logo: '/brands/RAMCO.jpg'},
  {name: 'Parasakti Cement', logo: '/brands/parasakthi-logo-small.jpg'},
];
