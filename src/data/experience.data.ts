export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  current: boolean;
  description: string;
  highlights: string[];
  stack: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'July 2025 - August 2026',
    role: 'Software Developer',
    company: 'Join Venture AI',
    location: 'Full-time, Dhaka',
    current: false,
    description:
      'Integrated AI-related API endpoints, built and maintained full-stack applications, and delivered 5+ client projects with a focus on caching, performance, and W3C standards.',
    highlights: [
      'Integrated an AI-related API endpoint and collaborated with backend developers to ensure seamless API integration.',
      'Built and maintained applications and API endpoints. Improved query caching and revalidation. Implemented quality of service and performance.',
      'Completed 5+ client projects, optimized performance, and fixed bugs.',
      'Maintained W3C standards and addressed browser compatibility issues.',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'MongoDB',
    ],
  },
  {
    period: 'November 2024 – July 2025',
    role: 'Project Coordinator',
    company: 'Teachfosys',
    location: 'Part-time, Remote',
    current: false,
    description:
      'Managed international client communications, gathered project requirements, authored technical and non-technical documentation, and coordinated delivery between clients and developers.',
    highlights: [
      'Managed communications with international clients, conducted meetings, and gathered project requirements.',
      'Created technical and non-technical documentation for both users and developers.',
      'Acted as a liaison between clients and developers, gathering feedback and communicating requirements to the development team.',
      'Coordinated with developers to communicate project updates and support task progress.',
    ],
    stack: [
      'ClickUp',
      'Notion',
      'Google Workspace',
      'Documentation',
      'Client Management',
    ],
  },
  {
    period: 'December 2023 - September 2024',
    role: 'Frontend Developer',
    company: 'Neonency',
    location: 'Full-time, Remote',
    current: false,
    description:
      'Optimized frontend performance, reduced loading times, and ensured responsive cross-device experiences—consistently achieving 90+ Lighthouse scores.',
    highlights: [
      'Optimized frontend performance, reduced loading times, and improved the overall user experience.',
      'Ensured websites were responsive and compatible with various devices and screen sizes.',
      'Fixed unnecessary re-renders and improved client-side error handling; removed unnecessary packages with custom logic or more stable alternatives; and improved Lighthouse scores by 10-20%.',
      'Optimized client projects to consistently achieve a Lighthouse score of 90+ whenever feasible',
    ],
    stack: [
      'React',
      'JavaScript',
      'TypeScript',
      'Tailwind CSS',
      'Redux',
      'Vercel',
    ],
  },
];
