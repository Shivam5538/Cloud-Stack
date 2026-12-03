export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  span?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  type: string;
  year: string;
  tech: string[];
  result: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  accentGradient: string;
  mockupLayout: 'college' | 'portal' | 'ecommerce' | 'saas' | 'portfolio' | 'startup';
}

export interface TechItem {
  name: string;
  category: string;
  color: string;
  abbr: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface PricingTier {
  name: string;
  tagline: string;
  timeline: string;
  scope: string[];
  recommended?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: 'Cloud Stack',
  tagline: 'We build the web, layer by layer.',
  subtext:
    'We design and engineer fast, modern, animated websites and web applications built to scale.',
  email: 'hello@cloudstack.studio',
  location: 'San Francisco & Remote',
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
  ],
};

export const TRUSTED_LOGOS = [
  'Northbridge College',
  'Oakridge Academy',
  'Kinetix Commerce',
  'PulseOps',
  'Atelier Voss',
  'Lumen AI',
  'Vercel Partner',
  'Stripe Verified',
];

export const MANIFESTO_TEXT =
  'Most websites feel heavy, slow, and forgettable. We engineer digital products from the ground up—pairing clean architecture with fluid motion so every interaction feels effortless and built to last.';

export const ABOUT_FACTS = [
  { label: 'Projects Shipped', value: '64+' },
  { label: 'Happy Clients', value: '42' },
  { label: 'Years Crafting', value: '6+' },
  { label: 'Avg Lighthouse', value: '99' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-web',
    number: '01',
    title: 'Custom Website Development',
    description: 'Bespoke marketing sites engineered with Next.js for instant loads and clean structure.',
    deliverables: ['Next.js App Router', 'Responsive Grid', 'Semantic Markup'],
    span: 'md:col-span-2',
  },
  {
    id: 'web-apps',
    number: '02',
    title: 'Web App Development',
    description: 'Full-featured interactive applications with reliable state, auth, and real-time sync.',
    deliverables: ['React & TypeScript', 'Supabase / Prisma', 'Role Permissions'],
    span: 'md:col-span-1',
  },
  {
    id: 'ui-ux',
    number: '03',
    title: 'UI/UX Design',
    description: 'Minimalist interfaces, clear typography, and scalable design systems crafted in Figma.',
    deliverables: ['Design Tokens', 'Component Library', 'Prototyping'],
    span: 'md:col-span-1',
  },
  {
    id: 'motion',
    number: '04',
    title: 'Motion & Interaction Design',
    description: '60fps GSAP scroll choreography, Framer Motion transitions, and tactile micro-interactions.',
    deliverables: ['GSAP ScrollTrigger', 'Lenis Smooth Scroll', 'Three.js Accents'],
    span: 'md:col-span-2',
  },
  {
    id: 'ecommerce',
    number: '05',
    title: 'E-commerce Development',
    description: 'High-converting storefronts with instant filtering, fluid cart drawers, and clean checkout.',
    deliverables: ['Headless Storefronts', 'Fast Search', 'Checkout Flows'],
    span: 'md:col-span-1',
  },
  {
    id: 'cms',
    number: '06',
    title: 'CMS & Headless Solutions',
    description: 'Structured content workflows that let your team publish updates without touching code.',
    deliverables: ['Visual Previews', 'Modular Blocks', 'Instant Revalidation'],
    span: 'md:col-span-1',
  },
  {
    id: 'performance',
    number: '07',
    title: 'Performance & SEO Optimization',
    description: 'Core Web Vitals tuning, zero layout shift, structured metadata, and edge caching.',
    deliverables: ['Lighthouse 95+', 'Technical SEO', 'Bundle Auditing'],
    span: 'md:col-span-1',
  },
  {
    id: 'support',
    number: '08',
    title: 'Maintenance & Support',
    description: 'Ongoing monitoring, dependency updates, and rapid feature iterations post-launch.',
    deliverables: ['Uptime Checks', 'Security Patches', 'Priority Iterations'],
    span: 'md:col-span-1',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'northbridge-college',
    title: 'Northbridge College',
    client: 'Northbridge University System',
    type: 'College Website',
    year: '2026',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    result: '42% faster admissions inquiries and 99 Lighthouse performance score.',
    summary:
      'A complete digital flagship for a 14,000-student college, unifying academic programs, campus tours, and admissions into one fast interface.',
    challenge:
      'Prospective students struggled to navigate 120+ degree pages across five legacy subdomains with slow mobile load times.',
    solution:
      'We consolidated every department into a unified Next.js App Router architecture with instant program filtering, editorial typography, and accessible keyboard navigation.',
    metrics: [
      { label: 'Inquiry Conversion', value: '+42%' },
      { label: 'Page Load (LCP)', value: '0.8s' },
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'Mobile Bounce', value: '-31%' },
    ],
    accentGradient: 'linear-gradient(135deg, #4f8cff 0%, #22d3ee 100%)',
    mockupLayout: 'college',
  },
  {
    slug: 'oakridge-school-portal',
    title: 'Oakridge Portal',
    client: 'Oakridge Preparatory Academy',
    type: 'School Portal',
    year: '2026',
    tech: ['React', 'TypeScript', 'Supabase', 'Prisma'],
    result: 'Adopted by 2,400+ students, parents, and faculty in week one.',
    summary:
      'A calm, clutter-free academic portal for attendance, assignments, timetables, and parent-teacher messaging.',
    challenge:
      'Existing school software felt dated and overwhelming, leading to missed announcements and low parent engagement.',
    solution:
      'Designed a monochrome-first dashboard with role-aware views, instant schedule search, and clear visual hierarchy for daily academic tasks.',
    metrics: [
      { label: 'Weekly Active Users', value: '2,400+' },
      { label: 'Task Completion', value: '96%' },
      { label: 'Support Tickets', value: '-54%' },
      { label: 'Accessibility', value: 'WCAG AA' },
    ],
    accentGradient: 'linear-gradient(135deg, #8b5cf6 0%, #4f8cff 100%)',
    mockupLayout: 'portal',
  },
  {
    slug: 'kinetix-store',
    title: 'Kinetix Store',
    client: 'Kinetix Audio & Gear',
    type: 'E-commerce Store',
    year: '2025',
    tech: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    result: '28% lift in checkout completion with sub-second product filtering.',
    summary:
      'A tactile, high-speed storefront for minimalist hardware and studio accessories with fluid motion feedback.',
    challenge:
      'Heavy product galleries and full-page reloads caused friction between browsing variants and completing checkout.',
    solution:
      'Built optimistic cart interactions, smooth layout transitions between product angles, and edge-cached catalog pages.',
    metrics: [
      { label: 'Checkout Lift', value: '+28%' },
      { label: 'Filter Latency', value: '18ms' },
      { label: 'Avg Order Value', value: '+19%' },
      { label: 'Lighthouse Score', value: '98/100' },
    ],
    accentGradient: 'linear-gradient(135deg, #22d3ee 0%, #ec4899 100%)',
    mockupLayout: 'ecommerce',
  },
  {
    slug: 'pulseops-dashboard',
    title: 'PulseOps Cloud',
    client: 'PulseOps Inc.',
    type: 'SaaS Dashboard',
    year: '2025',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Framer Motion'],
    result: 'Cut onboarding time from 14 minutes to under 3 minutes.',
    summary:
      'Real-time infrastructure observability and incident workflow interface designed for engineering teams.',
    challenge:
      'Dense telemetry tables and nested modals slowed down engineers during critical production incidents.',
    solution:
      'Crafted a keyboard-first command interface, clean monochrome data surfaces, and subtle color-on-alert indicators.',
    metrics: [
      { label: 'Onboarding Time', value: '2m 40s' },
      { label: 'Daily Active Teams', value: '380+' },
      { label: 'Frame Rate', value: '60fps' },
      { label: 'NPS Score', value: '74' },
    ],
    accentGradient: 'linear-gradient(135deg, #4f8cff 0%, #8b5cf6 100%)',
    mockupLayout: 'saas',
  },
  {
    slug: 'atelier-voss',
    title: 'Atelier Voss',
    client: 'Voss Architecture Studio',
    type: 'Creative Portfolio',
    year: '2025',
    tech: ['Next.js', 'GSAP', 'Lenis', 'Three.js'],
    result: 'Featured in design showcases and tripled inbound studio briefs.',
    summary:
      'An editorial portfolio with smooth Lenis scroll, masked typography reveals, and spatial project galleries.',
    challenge:
      'The studio needed a digital presence that matched the precision of their physical architecture without sacrificing speed.',
    solution:
      'Paired restrained monochrome spacing with GPU-accelerated clip-path transitions and a lightweight WebGL hero accent.',
    metrics: [
      { label: 'Inbound Briefs', value: '3.1x' },
      { label: 'Avg Session Time', value: '3m 12s' },
      { label: 'Bundle Size', value: '94 KB' },
      { label: 'CLS Score', value: '0.00' },
    ],
    accentGradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    mockupLayout: 'portfolio',
  },
  {
    slug: 'lumen-ai-launch',
    title: 'Lumen AI',
    client: 'Lumen Labs',
    type: 'Startup Landing Page',
    year: '2026',
    tech: ['Next.js', 'TypeScript', 'GSAP', 'Tailwind CSS'],
    result: '18,000 waitlist signups in 10 days post-launch.',
    summary:
      'A sharp, high-contrast launch site for an AI developer tool with interactive product layers and instant waitlist validation.',
    challenge:
      'Needed to explain a complex developer workflow clearly in under 30 seconds while standing out in a crowded market.',
    solution:
      'Structured a narrative scroll sequence with live interactive code layers and crisp, zero-fluff copy.',
    metrics: [
      { label: 'Waitlist Signups', value: '18,400' },
      { label: 'Signup Rate', value: '14.6%' },
      { label: 'Lighthouse Score', value: '100/100' },
      { label: 'Time to Interactive', value: '0.6s' },
    ],
    accentGradient: 'linear-gradient(135deg, #22d3ee 0%, #4f8cff 100%)',
    mockupLayout: 'startup',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: 'We align on goals, audience, and technical constraints before writing a single line.',
    detail: 'Audit, architecture map & scope definition.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Clean monochrome wireframes evolve into high-craft UI systems and motion prototypes.',
    detail: 'Figma design system, type scale & interaction specs.',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Type-safe Next.js engineering with 60fps GSAP and Framer Motion choreography.',
    detail: 'Component architecture, animations & accessibility.',
  },
  {
    step: '04',
    title: 'Deploy',
    description: 'Edge deployment, Lighthouse auditing, SEO verification, and zero-downtime launch.',
    detail: 'Core Web Vitals tuning & production rollout.',
  },
  {
    step: '05',
    title: 'Support',
    description: 'Continuous monitoring, refinements, and new feature layers as your business grows.',
    detail: 'Updates, analytics review & ongoing care.',
  },
];

export const TECH_STACK: TechItem[] = [
  { name: 'Next.js', category: 'Framework', color: '#ffffff', abbr: 'NX' },
  { name: 'React', category: 'UI Library', color: '#22d3ee', abbr: 'RC' },
  { name: 'TypeScript', category: 'Language', color: '#4f8cff', abbr: 'TS' },
  { name: 'Tailwind CSS', category: 'Styling', color: '#22d3ee', abbr: 'TW' },
  { name: 'Node.js', category: 'Runtime', color: '#4f8cff', abbr: 'ND' },
  { name: 'Supabase', category: 'Backend', color: '#22d3ee', abbr: 'SB' },
  { name: 'Prisma', category: 'ORM', color: '#8b5cf6', abbr: 'PR' },
  { name: 'PostgreSQL', category: 'Database', color: '#4f8cff', abbr: 'PG' },
  { name: 'GSAP', category: 'Animation', color: '#22d3ee', abbr: 'GS' },
  { name: 'Framer Motion', category: 'Motion', color: '#ec4899', abbr: 'FM' },
  { name: 'Three.js', category: '3D WebGL', color: '#8b5cf6', abbr: '3J' },
  { name: 'Figma', category: 'Design', color: '#ec4899', abbr: 'FG' },
  { name: 'Vercel', category: 'Deployment', color: '#ffffff', abbr: 'VC' },
];

export const PERFORMANCE_STATS = [
  { label: 'Projects Delivered', value: 64, suffix: '+' },
  { label: 'Happy Clients', value: 42, suffix: '' },
  { label: 'Years Experience', value: 6, suffix: '+' },
  { label: 'Avg Lighthouse', value: 99, suffix: '' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Cloud Stack rebuilt our entire college platform in six weeks. Admissions inquiries jumped immediately, and the site feels effortless on every device.',
    author: 'Elena Rostova',
    role: 'VP of Digital Strategy',
    company: 'Northbridge College',
  },
  {
    quote:
      'Rarely do you find a team that cares equally about typography, 60fps motion, and clean TypeScript architecture. Every handoff was spotless.',
    author: 'Marcus Chen',
    role: 'Founder & CEO',
    company: 'PulseOps Cloud',
  },
  {
    quote:
      'Our new storefront loads in under a second and the micro-interactions make browsing feel physical. Checkout conversion rose 28% in the first month.',
    author: 'Sora Takahashi',
    role: 'Head of E-commerce',
    company: 'Kinetix Audio',
  },
  {
    quote:
      'They stripped away years of portal clutter and gave our students and parents an interface they actually enjoy opening every morning.',
    author: 'Dr. Julian Vance',
    role: 'Director of Technology',
    company: 'Oakridge Academy',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Landing Page',
    tagline: 'High-impact launch page built for speed and conversion.',
    timeline: '2–3 weeks',
    scope: [
      'Custom responsive design in Figma',
      'Next.js + Tailwind implementation',
      'GSAP & Framer Motion interactions',
      'Technical SEO & Lighthouse 95+ tuning',
    ],
  },
  {
    name: 'Business Website',
    tagline: 'Multi-page flagship site with CMS and editorial motion.',
    timeline: '4–6 weeks',
    recommended: true,
    scope: [
      'Full brand-aligned UI/UX system',
      'Up to 10 custom pages & case studies',
      'Headless CMS integration',
      'Analytics, accessibility & launch support',
    ],
  },
  {
    name: 'Custom Web App',
    tagline: 'Scalable SaaS, portal, or bespoke interactive product.',
    timeline: '6–12 weeks',
    scope: [
      'Product architecture & UX flows',
      'React / Next.js + TypeScript frontend',
      'Auth, database & API layer integration',
      'Ongoing iteration & priority support',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What does a typical Cloud Stack engagement look like?',
    answer:
      'We work in focused sprints: discovery and architecture in week one, interactive design in weeks two and three, followed by clean Next.js development, motion polish, and Lighthouse auditing before launch.',
  },
  {
    question: 'Do you handle both design and development?',
    answer:
      'Yes. Every project is designed in Figma and engineered in-house by the same senior team, so nothing gets lost between static mockups and live motion.',
  },
  {
    question: 'How do you keep heavy animations fast on mobile?',
    answer:
      'We animate only GPU-composited properties (transform and opacity), lazy-load 3D elements with CSS fallbacks, simplify pinned sections on small screens, and respect prefers-reduced-motion.',
  },
  {
    question: 'Can we update content ourselves after launch?',
    answer:
      'Yes. For marketing sites and portals, we integrate clean headless CMS workflows so your team can edit copy, case studies, and pages without developer help.',
  },
  {
    question: 'Do you work with startups as well as established institutions?',
    answer:
      'Yes. We partner with early-stage startups launching their first product as well as colleges, schools, and growing e-commerce brands.',
  },
  {
    question: 'What happens after the website goes live?',
    answer:
      'Every launch includes a post-release polish window, documentation, and optional monthly support retainers for new features, performance checks, and updates.',
  },
];
