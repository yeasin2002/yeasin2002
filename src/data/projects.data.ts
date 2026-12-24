import giftGuru from '@/assets/project-gift-guru.png';
import glowmi from '@/assets/project-glowmi.jpg';
import portavacation from '@/assets/project-portavacation.jpg';
import wiiz from '@/assets/project-wiiz.png';
import type { StaticImageData } from 'next/image';

export interface Project {
  title: string;
  tag: string;
  role: string;
  subtitle: string;
  description: string;
  image: StaticImageData;
  link: string;
  stack: string[];
}

export const PROJECTS: Project[] = [
  {
    title: 'Glowmi.net',
    tag: '01. IN DEVELOPMENT',
    role: '2025–2026 • Full-stack developer',
    subtitle: 'AI-powered skincare e-commerce (English LTR & Arabic RTL)',
    description:
      'Full-featured multi-regional e-commerce platform with English LTR and Arabic RTL i18n support, seamless user-admin workflows, and AI-driven development using structured agent skills, rules, and sub-agent configs.',
    image: glowmi,
    link: 'https://glowmi-net.vercel.app/en',
    stack: [
      'Next.js',
      'TypeScript',
      'Redux',
      'Tailwind CSS',
      'shadcn/ui',
      'i18n',
    ],
  },
  {
    title: 'Port a Vacation',
    tag: '02. PRODUCTION',
    role: '2024 • Full-stack developer',
    subtitle: 'Vacation rental & property management for USA client',
    description:
      'Dynamic user search, real-time filters, and detailed property pages built with modular components, clean scalable architecture, and collaborative backend API integration.',
    image: portavacation,
    link: 'https://www.portavacation.co/',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'],
  },
  {
    title: 'Wiiz AI',
    tag: '03. PRODUCTION',
    role: '2025 • Front-end developer',
    subtitle: 'AI-based job marketplace for German client',
    description:
      'Mobile-first responsive AI job marketplace with strict Biome.js linting, 50+ production bugs resolved, modular TypeScript architecture, and Docker containerization for CI/CD-enabled hosting.',
    image: wiiz,
    link: 'https://wiiz.ai/',
    stack: [
      'Next.js',
      'TypeScript',
      'Biome.js',
      'Docker',
      'Redux',
      'shadcn/ui',
    ],
  },
  {
    title: 'Gift Guru & Mobile App',
    tag: '04. MOBILE & WEB',
    role: '2025 • Mobile developer',
    subtitle: 'Cross-platform gifting & recommendation application',
    description:
      'Mobile first application built with React Native and Expo, featuring AI gift matching, social wishlists, and seamless cross-platform deployment.',
    image: giftGuru,
    link: 'https://github.com/yeasin2002',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
  },
];
