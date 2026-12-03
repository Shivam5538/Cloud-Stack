import { JOBS_DATA } from '@/lib/data/jobs';

export interface RoleOption {
  value: string;
  label: string;
  department: string;
}

export const ROLE_OPTIONS: RoleOption[] = [
  ...JOBS_DATA.map((j) => ({
    value: j.title,
    label: j.title,
    department: j.department,
  })),
  {
    value: 'General Application',
    label: 'General Application (Open Role)',
    department: 'Engineering & Design',
  },
];

export const COUNTRY_CODES = [
  { value: '+1', label: 'US / CA (+1)' },
  { value: '+44', label: 'UK (+44)' },
  { value: '+91', label: 'IN (+91)' },
  { value: '+49', label: 'DE (+49)' },
  { value: '+61', label: 'AU (+61)' },
  { value: '+65', label: 'SG (+65)' },
] as const;

export const EMPLOYMENT_TYPES = ['Full-time', 'Internship', 'Contract'] as const;
export const WORK_MODES = ['Remote', 'Hybrid', 'On-site'] as const;

export const NOTICE_PERIODS = [
  { value: 'Immediate', label: 'Immediate / Available now' },
  { value: '2 weeks', label: '2 weeks' },
  { value: '1 month', label: '1 month' },
  { value: '2 months', label: '2 months' },
  { value: '3 months', label: '3 months' },
] as const;

export const EDUCATION_OPTIONS = [
  { value: 'Bachelors', label: "Bachelor's Degree" },
  { value: 'Masters', label: "Master's Degree" },
  { value: 'PhD', label: 'PhD / Doctorate' },
  { value: 'Self-taught', label: 'Self-taught / Bootcamp' },
  { value: 'Other', label: 'Other' },
] as const;

export const SKILL_SUGGESTIONS = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'GSAP',
  'Framer Motion',
  'Three.js',
  'WebGL',
  'Figma',
  'Node.js',
  'GraphQL',
  'PostgreSQL',
] as const;

export const STEP_META = [
  { id: 0, number: '01', label: 'BASICS', est: '~3 min left' },
  { id: 1, number: '02', label: 'ROLE', est: '~2 min left' },
  { id: 2, number: '03', label: 'EXPERIENCE', est: '~1.5 min left' },
  { id: 3, number: '04', label: 'PORTFOLIO', est: '~1 min left' },
  { id: 4, number: '05', label: 'REVIEW', est: '~30 sec left' },
] as const;
