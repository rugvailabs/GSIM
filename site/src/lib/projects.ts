export type ProjectCategory = 'Residential' | 'Villas' | 'Apartments' | 'Commercial';

export type ProjectImage = {
  image: string;
  category: ProjectCategory;
  caption: string;
};

export const PROJECT_GALLERY: ProjectImage[] = [
  {
    image: '/images/gsim6.png',
    category: 'Residential',
    caption: 'Independent housing — low-rise residential streets at completion.',
  },
  {
    image: '/images/gsim-image1.png',
    category: 'Residential',
    caption: 'Bulk materials staged for active residential construction.',
  },
  {
    image: '/images/GSIM-image.png',
    category: 'Villas',
    caption: 'Villa development — gated street with landscaped frontage.',
  },
  {
    image: '/images/gsim-image4.png',
    category: 'Villas',
    caption: 'Site coordination for a villa-scale development.',
  },
  {
    image: '/images/gsim-image5.png',
    category: 'Apartments',
    caption: 'Mid-rise apartment construction alongside finished villas.',
  },
  {
    image: '/images/gsim8.png',
    category: 'Apartments',
    caption: 'High-rise apartment towers under construction at dusk.',
  },
  {
    image: '/images/gsim-image2.png',
    category: 'Commercial',
    caption: 'Commercial and mixed-use development under construction.',
  },
  {
    image: '/images/gsim-image3.png',
    category: 'Commercial',
    caption: 'Materials staged for commercial-scale project supply.',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = ['Residential', 'Villas', 'Apartments', 'Commercial'];
