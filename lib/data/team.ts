import { IMAGES, ImageAsset } from '@/lib/images';

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: ImageAsset;
  socials: { label: string; href: string }[];
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export interface CompanyValue {
  number: string;
  title: string;
  description: string;
}

export const STORY_TIMELINE: TimelineMilestone[] = [
  {
    year: '2020',
    title: 'Founded in San Francisco',
    description: 'Started as a two-person engineering and design practice focused on fast static sites.',
  },
  {
    year: '2022',
    title: 'Motion-First Architecture',
    description: 'Standardized our GSAP, Framer Motion, and Lenis stack for 60fps editorial web experiences.',
  },
  {
    year: '2024',
    title: 'Education & SaaS Expansion',
    description: 'Delivered flagship portals and dashboards for universities, schools, and cloud startups.',
  },
  {
    year: '2026',
    title: '64+ Launches & Counting',
    description: 'Operating globally as a senior studio averaging 99 Lighthouse performance across launches.',
  },
];

export const COMPANY_VALUES: CompanyValue[] = [
  {
    number: '01',
    title: 'Clarity Over Clutter',
    description: 'Every pixel earns its place. We strip away noise so the product speaks.',
  },
  {
    number: '02',
    title: 'Speed as a Baseline',
    description: 'Sub-second loads and zero layout shift are engineered from commit one.',
  },
  {
    number: '03',
    title: 'Tactile Motion',
    description: 'Animation guides attention and rewards interaction without slowing the user.',
  },
  {
    number: '04',
    title: 'Senior Ownership',
    description: 'The designers and engineers you meet on day one build your product.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Elena Rostova',
    role: 'Co-Founder · Creative Director',
    bio: 'Leads design systems, typography, and monochrome-first visual direction.',
    avatar: IMAGES.avatarElena,
    socials: [
      { label: 'X', href: 'https://x.com' },
      { label: 'Dribbble', href: 'https://dribbble.com' },
    ],
  },
  {
    name: 'Marcus Chen',
    role: 'Co-Founder · Principal Engineer',
    bio: 'Architects Next.js 15, TypeScript, and edge-cached full-stack systems.',
    avatar: IMAGES.avatarMarcus,
    socials: [
      { label: 'GitHub', href: 'https://github.com' },
      { label: 'LinkedIn', href: 'https://linkedin.com' },
    ],
  },
  {
    name: 'Sora Takahashi',
    role: 'Lead Motion Designer',
    bio: 'Crafts GSAP choreography, Framer Motion springs, and WebGL accents.',
    avatar: IMAGES.avatarSora,
    socials: [
      { label: 'X', href: 'https://x.com' },
      { label: 'GitHub', href: 'https://github.com' },
    ],
  },
  {
    name: 'Julian Vance',
    role: 'Staff Frontend Engineer',
    bio: 'Specializes in Core Web Vitals, accessibility, and interactive UI primitives.',
    avatar: IMAGES.avatarJulian,
    socials: [
      { label: 'GitHub', href: 'https://github.com' },
      { label: 'LinkedIn', href: 'https://linkedin.com' },
    ],
  },
];
