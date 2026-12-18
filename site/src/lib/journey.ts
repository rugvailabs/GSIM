export type JourneyStage = {
  stage: string;
  title: string;
  materials: string[];
  description: string;
  image?: string;
};

export const JOURNEY: JourneyStage[] = [
  {
    stage: '01',
    title: 'Foundation',
    materials: ['Cement', 'Aggregates', 'Steel & TMT Bars'],
    description: 'Sub-structure materials staged first — cement, aggregate and reinforcement for a site that is ready to pour.',
  },
  {
    stage: '02',
    title: 'Structure',
    materials: ['Steel & TMT Bars', 'Cement'],
    description: 'The structural frame rises — reinforced columns and slabs, delivered in sequence as the build climbs.',
  },
  {
    stage: '03',
    title: 'Walls',
    materials: ['Bricks', 'Blocks'],
    description: 'Walling materials enclose the frame — bricks and blocks delivered floor by floor as work progresses.',
  },
  {
    stage: '04',
    title: 'Surfaces',
    materials: ['Tiles', 'Flooring'],
    description: 'Interior and exterior surface materials, specified and supplied to match the project’s finish schedule.',
  },
  {
    stage: '05',
    title: 'Finishing',
    materials: ['Parking Pavers', 'Flooring'],
    description: 'Hardscape and final finishing materials complete the site — driveways, parking and ground-level surfaces.',
  },
];

// Used only by the Construction Journey section's image scrollytelling
// (ConstructionJourney.tsx) — distinct from JOURNEY above, which the
// Projects page's foundation-to-finishing table still uses unchanged.
// `image` is the single source of truth for the per-stage render — swap the
// file at that path and the component picks it up with no code change.
export const CONSTRUCTION_STAGES: JourneyStage[] = [
  {
    stage: '01',
    title: 'Foundation',
    materials: ['Cement', 'Construction Mixtures', 'Steel & TMT Bars'],
    description: 'The sub-structure is staged first — cement, aggregate and reinforcement for a site that is ready to pour.',
    image: '/construction-journey/01-foundation.webp',
  },
  {
    stage: '02',
    title: 'Structural Framework',
    materials: ['Steel & TMT Bars', 'Cement'],
    description: 'Reinforced columns and beams rise to form the building’s frame, delivered in sequence as the build climbs.',
    image: '/construction-journey/02-structural-framework.webp',
  },
  {
    stage: '03',
    title: 'Floor Slabs',
    materials: ['Cement', 'Construction Mixtures'],
    description: 'Concrete floor slabs are cast at each level, staged to match the schedule of the floor below.',
    image: '/construction-journey/03-floor-slabs.webp',
  },
  {
    stage: '04',
    title: 'Walls & Building Envelope',
    materials: ['Bricks', 'Blocks'],
    description: 'Brick and block walls enclose the frame, delivered floor by floor as work progresses upward.',
    image: '/construction-journey/04-walls-envelope.webp',
  },
  {
    stage: '05',
    title: 'Interior Surfaces',
    materials: ['Tiles', 'Flooring'],
    description: 'Interior tiling and flooring materials are supplied to match the project’s finish schedule.',
    image: '/construction-journey/05-interior-surfaces.webp',
  },
  {
    stage: '06',
    title: 'Final Finishing',
    materials: ['Parking Pavers', 'Flooring'],
    description: 'Driveways, parking and ground-level hardscape complete the site with parking pavers and flooring.',
    image: '/construction-journey/06-final-finishing.webp',
  },
];
