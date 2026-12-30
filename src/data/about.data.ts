export interface AboutMiniStat {
  value: string;
  label: string;
}

export const ABOUT_DATA = {
  kicker: '05 — About me',
  headline: 'Curious builder, careful shipper.',
  lead: 'Software developer with almost 3 years of industry experience, including freelancing and contract-based projects—building web and mobile apps with TypeScript, React, Next.js, Node/Express, PostgreSQL, MongoDB, and React Native/Expo.',
  bigStat: {
    value: '622+',
    label: 'GitHub stars across open-source work',
  },
  statement:
    'I contribute actively to open source (including shadcn/ui), specialize in AI-driven workflows and agent-based development, and collaborate with international clients and teams to ship reliable software.',
  specialization:
    'Web Applications, API Integration, Technical Troubleshooting & Full-Stack Web/Mobile Development.',
  focusAreas:
    'TypeScript, Next.js App Router, React Native Expo, Node/Express, PostgreSQL, MongoDB, and agent-based AI workflows.',
  education:
    'B.B.A. (Honors), Govt. Bangla College, Dhaka (October 2024 – Present)',
  miniStats: [
    {
      value: '~3',
      label: 'Years Exp',
    },
    {
      value: '10+',
      label: 'Shipped',
    },
    {
      value: '48',
      label: 'Repositories',
    },
  ] as AboutMiniStat[],
};
