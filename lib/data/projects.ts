import { CASE_STUDIES, CaseStudy } from '@/lib/data';
import { IMAGES, ImageAsset } from '@/lib/images';

export type ProjectCategory = 'Websites' | 'Web Apps' | 'E-commerce' | 'Education' | 'SaaS';

export interface EnrichedProject extends CaseStudy {
  categories: ProjectCategory[];
  role: string;
  duration: string;
  image: ImageAsset;
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export const PROJECTS_DATA: EnrichedProject[] = [
  {
    ...CASE_STUDIES[0],
    categories: ['Websites', 'Education'],
    role: 'Design System & Next.js Engineering',
    duration: '6 Weeks',
    image: IMAGES.workNorthbridge,
    testimonial: {
      quote:
        'Cloud Stack rebuilt our entire college platform in six weeks. Admissions inquiries jumped immediately.',
      author: 'Elena Rostova',
      role: 'VP of Digital Strategy, Northbridge College',
    },
  },
  {
    ...CASE_STUDIES[1],
    categories: ['Web Apps', 'Education'],
    role: 'Product UX & Full-Stack Portal',
    duration: '8 Weeks',
    image: IMAGES.workOakridge,
    testimonial: {
      quote:
        'They stripped away years of portal clutter and gave our students and parents an interface they enjoy opening.',
      author: 'Dr. Julian Vance',
      role: 'Director of Technology, Oakridge Academy',
    },
  },
  {
    ...CASE_STUDIES[2],
    categories: ['E-commerce', 'Websites'],
    role: 'Headless Storefront & Motion',
    duration: '5 Weeks',
    image: IMAGES.workKinetix,
    testimonial: {
      quote:
        'Our new storefront loads in under a second and checkout conversion rose 28% in the first month.',
      author: 'Sora Takahashi',
      role: 'Head of E-commerce, Kinetix Audio',
    },
  },
  {
    ...CASE_STUDIES[3],
    categories: ['Web Apps', 'SaaS'],
    role: 'Dashboard UI & Frontend Architecture',
    duration: '10 Weeks',
    image: IMAGES.workPulseops,
    testimonial: {
      quote:
        'Rarely do you find a team that cares equally about typography, 60fps motion, and clean TypeScript.',
      author: 'Marcus Chen',
      role: 'Founder & CEO, PulseOps Cloud',
    },
  },
  {
    ...CASE_STUDIES[4],
    categories: ['Websites'],
    role: 'Art Direction & Motion Engineering',
    duration: '4 Weeks',
    image: IMAGES.workAtelier,
    testimonial: {
      quote:
        'Our digital presence now matches the precision of our physical architecture without sacrificing speed.',
      author: 'Lukas Voss',
      role: 'Principal, Atelier Voss',
    },
  },
  {
    ...CASE_STUDIES[5],
    categories: ['Websites', 'SaaS'],
    role: 'Launch Site & Interactive Storytelling',
    duration: '3 Weeks',
    image: IMAGES.workLumen,
    testimonial: {
      quote:
        '18,000 waitlist signups in 10 days—and a 100 Lighthouse score out of the box.',
      author: 'Nina Patel',
      role: 'Co-Founder, Lumen Labs',
    },
  },
];
