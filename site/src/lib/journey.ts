export type JourneyStage = {
  stage: string;
  title: string;
  materials: string[];
  description: string;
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
