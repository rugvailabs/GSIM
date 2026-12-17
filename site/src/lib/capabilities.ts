export type Capability = {
  title: string;
  description: string;
};

export const CAPABILITIES: Capability[] = [
  {
    title: 'Bulk Procurement',
    description: 'Volume sourcing across every core material category, coordinated through one point of contact.',
  },
  {
    title: 'Staged Delivery',
    description: 'Materials sequenced and delivered to match your build schedule — staged, not dumped all at once.',
  },
  {
    title: 'Multi-Site Coordination',
    description: 'Supply coordinated in parallel across gated communities, apartments and commercial developments.',
  },
  {
    title: 'Direct Site Liaison',
    description: 'Your site team coordinates directly with ours — fewer layers between the order and the delivery.',
  },
  {
    title: 'Material Sourcing & Coordination',
    description: 'Sourcing handled across every category on your behalf, coordinated against one project timeline.',
  },
  {
    title: 'Multi-Material Procurement',
    description: 'Mix categories in a single order — cement, steel, tiles and pavers coordinated as one supply plan.',
  },
];

export type ProcessStep = {
  title: string;
  description: string;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Share your requirement',
    description: 'Tell us the project type, materials, quantities and delivery location.',
  },
  {
    title: 'We source & coordinate',
    description: 'We plan procurement across the materials you need and confirm a schedule.',
  },
  {
    title: 'Staged delivery',
    description: 'Materials arrive in sequence, matched to how your site is actually progressing.',
  },
  {
    title: 'Ongoing coordination',
    description: 'Your site team stays in direct contact with ours for the rest of the project.',
  },
];
