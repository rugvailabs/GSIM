export type ProjectCategory = 'Residential' | 'Villas' | 'Apartments' | 'Commercial';

export type ProjectImage = {
  image: string;
  category: ProjectCategory;
  caption: string;
};

export const PROJECT_GALLERY: ProjectImage[] = [
  {
    image: '/images/villa-apartment-community-dusk.webp',
    category: 'Residential',
    caption: 'Independent housing — low-rise residential streets at completion.',
  },
  {
    image: '/images/materials-yard-trucks-loading.webp',
    category: 'Residential',
    caption: 'Bulk materials staged for active residential construction.',
  },
  {
    image: '/images/gated-community-street-apartments-villas.webp',
    category: 'Villas',
    caption: 'Villa development — gated street with landscaped frontage.',
  },
  {
    image: '/images/engineers-reviewing-site-plans.webp',
    category: 'Villas',
    caption: 'Site coordination for a villa-scale development.',
  },
  {
    image: '/images/villa-apartments-construction-site.webp',
    category: 'Apartments',
    caption: 'Mid-rise apartment construction alongside finished villas.',
  },
  {
    image: '/images/aerial-development-construction-cranes.webp',
    category: 'Apartments',
    caption: 'High-rise apartment towers under construction at dusk.',
  },
  {
    image: '/images/villa-street-towers-construction.webp',
    category: 'Commercial',
    caption: 'Commercial and mixed-use development under construction.',
  },
  {
    image: '/images/cement-bricks-blocks-tiles-stacked.webp',
    category: 'Commercial',
    caption: 'Materials staged for commercial-scale project supply.',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = ['Residential', 'Villas', 'Apartments', 'Commercial'];
