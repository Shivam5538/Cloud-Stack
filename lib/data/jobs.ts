export type JobType = 'Full-time' | 'Intern' | 'Contract';

export interface JobRole {
  slug: string;
  title: string;
  department: 'Engineering' | 'Design' | 'Operations';
  location: string;
  type: JobType;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  benefits: string[];
}

export const CAREERS_PERKS = [
  { number: '01', title: 'Remote-First', desc: 'Work from anywhere with async-friendly rituals.' },
  { number: '02', title: 'Learning Budget', desc: '\$2,000/year for courses, conferences, and books.' },
  { number: '03', title: 'Flexible Hours', desc: 'Output over clock-watching, with deep-work blocks.' },
  { number: '04', title: 'Health & Wellness', desc: 'Comprehensive medical cover and wellness stipend.' },
  { number: '05', title: 'Modern Stack', desc: 'Next.js 15, TypeScript, GSAP, Framer Motion, Three.js.' },
  { number: '06', title: 'Senior Growth', desc: 'Direct mentorship and ownership on flagship launches.' },
];

export const HIRING_PROCESS = [
  { step: '01', title: 'Apply', desc: 'Send your portfolio, GitHub, or resume.' },
  { step: '02', title: 'Screening', desc: '20-minute intro chat with a co-founder.' },
  { step: '03', title: 'Interview', desc: 'Deep dive into your craft and past work.' },
  { step: '04', title: 'Task', desc: 'Short, paid practical exercise—no trick algorithms.' },
  { step: '05', title: 'Offer', desc: 'Clear compensation, start date, and onboarding.' },
];

export const JOBS_DATA: JobRole[] = [
  {
    slug: 'frontend-developer',
    title: 'Frontend Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    summary: 'Build fast, accessible Next.js and TypeScript interfaces with pixel-level craft.',
    responsibilities: [
      'Architect modular React & Next.js 15 App Router pages.',
      'Collaborate closely with designers on responsive grids and tokens.',
      'Optimize Core Web Vitals and maintain 95+ Lighthouse scores.',
    ],
    requirements: [
      '3+ years with React, TypeScript, and modern CSS / Tailwind.',
      'Strong eye for typography, spacing, and UI polish.',
      'Experience with Git workflows and accessible semantic HTML.',
    ],
    niceToHave: ['GSAP or Framer Motion experience', 'Headless CMS integrations'],
    benefits: ['Remote-first flexibility', '\$2,000 learning budget', 'Latest hardware'],
  },
  {
    slug: 'react-nextjs-developer',
    title: 'React / Next.js Developer',
    department: 'Engineering',
    location: 'San Francisco / Remote',
    type: 'Full-time',
    summary: 'Lead full-stack Next.js builds for SaaS dashboards, portals, and storefronts.',
    responsibilities: [
      'Design scalable App Router data-fetching and caching strategies.',
      'Build interactive client components with clean state management.',
      'Mentor junior engineers through thoughtful code reviews.',
    ],
    requirements: [
      '4+ years building production React and Next.js applications.',
      'Deep TypeScript fluency and API integration experience.',
      'Proven track record shipping high-performance web apps.',
    ],
    niceToHave: ['Prisma / PostgreSQL / Supabase', 'Vercel Edge Functions'],
    benefits: ['Competitive salary + bonus', 'Health & dental cover', 'Flexible PTO'],
  },
  {
    slug: 'ui-ux-designer',
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    summary: 'Craft minimalist design systems, editorial layouts, and prototypes in Figma.',
    responsibilities: [
      'Create monochrome-first UI systems and component libraries.',
      'Design responsive user flows from wireframes to final polish.',
      'Partner with motion and frontend engineers during implementation.',
    ],
    requirements: [
      '3+ years designing web products and marketing flagships in Figma.',
      'Strong grasp of typography, grid systems, and WCAG contrast.',
      'Portfolio showcasing clean, modern digital interfaces.',
    ],
    niceToHave: ['Interactive prototyping', 'Basic HTML/CSS understanding'],
    benefits: ['Remote-first', 'Design conference budget', 'Wellness stipend'],
  },
  {
    slug: 'motion-designer',
    title: 'Motion Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Contract',
    summary: 'Choreograph 60fps GSAP scroll experiences, micro-interactions, and 3D accents.',
    responsibilities: [
      'Prototype easing curves, page transitions, and scroll choreography.',
      'Collaborate with engineers using GSAP, Framer Motion, and Lottie.',
      'Ensure all motion respects prefers-reduced-motion gracefully.',
    ],
    requirements: [
      'Strong portfolio of web motion, interaction design, or After Effects.',
      'Understanding of 60fps performance constraints on the web.',
    ],
    niceToHave: ['Three.js / React Three Fiber', 'Rive state machines'],
    benefits: ['Flexible project schedule', 'Long-term retainer option'],
  },
  {
    slug: 'backend-developer',
    title: 'Backend Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    summary: 'Build reliable APIs, auth flows, and PostgreSQL schemas for client web apps.',
    responsibilities: [
      'Architect relational schemas with Prisma and PostgreSQL.',
      'Implement secure authentication, webhooks, and edge APIs.',
      'Maintain high uptime and clean API documentation.',
    ],
    requirements: [
      '3+ years with Node.js, TypeScript, and PostgreSQL.',
      'Experience with Supabase, Prisma, or similar modern tooling.',
    ],
    niceToHave: ['Next.js API routes', 'Edge caching strategies'],
    benefits: ['Remote-first', 'Learning stipend', 'Health coverage'],
  },
  {
    slug: 'qa-engineer',
    title: 'QA Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    summary: 'Ensure every Cloud Stack launch is bug-free, accessible, and fast across devices.',
    responsibilities: [
      'Run cross-browser, mobile, and keyboard accessibility audits.',
      'Verify Lighthouse performance, SEO metadata, and form validation.',
      'Write lightweight automated end-to-end smoke checks.',
    ],
    requirements: [
      '2+ years in web QA with a sharp eye for visual and layout regressions.',
      'Familiarity with browser DevTools and WCAG AA standards.',
    ],
    niceToHave: ['Playwright or Cypress experience'],
    benefits: ['Remote-first', 'Flexible hours', 'Device testing budget'],
  },
  {
    slug: 'project-manager',
    title: 'Project Manager',
    department: 'Operations',
    location: 'San Francisco / Remote',
    type: 'Full-time',
    summary: 'Keep client sprints, timelines, and studio communications effortless.',
    responsibilities: [
      'Coordinate weekly client demos, milestones, and feedback loops.',
      'Manage sprint scope across design and engineering teams.',
    ],
    requirements: [
      '3+ years managing web or digital product agencies.',
      'Clear, calm written and verbal communication.',
    ],
    niceToHave: ['Experience with Linear and Figma'],
    benefits: ['Competitive pay', 'Health cover', 'Flexible PTO'],
  },
  {
    slug: 'frontend-intern',
    title: 'Frontend Engineering Intern',
    department: 'Engineering',
    location: 'Remote',
    type: 'Intern',
    summary: 'Learn modern Next.js, TypeScript, and motion engineering alongside senior mentors.',
    responsibilities: [
      'Build UI components and assist with responsive QA.',
      'Pair with senior engineers on real client launches.',
    ],
    requirements: [
      'Solid fundamentals in HTML, CSS, JavaScript, and React.',
      'Curiosity for clean UI and web performance.',
    ],
    niceToHave: ['Personal projects in Next.js or Tailwind'],
    benefits: ['Paid internship', '1-on-1 mentorship', 'Full-time conversion path'],
  },
];
