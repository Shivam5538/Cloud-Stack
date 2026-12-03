export interface ServiceDetail {
  slug: string;
  number: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  deliverables: string[];
  processSteps: { step: string; title: string; detail: string }[];
  tech: string[];
  relatedSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    slug: 'custom-website-development',
    number: '01',
    title: 'Custom Website Development',
    shortDesc: 'Bespoke marketing sites engineered with Next.js for instant loads and clean structure.',
    longDesc:
      'We build fast, maintainable marketing flagships using Next.js App Router, strict TypeScript, and tokenized Tailwind CSS—tuned for Core Web Vitals and editorial clarity.',
    deliverables: [
      'Next.js 15 App Router architecture',
      'Responsive 12-column fluid layout',
      'Semantic HTML & WCAG AA accessibility',
      'OpenGraph & structured SEO metadata',
    ],
    processSteps: [
      { step: '01', title: 'Architecture', detail: 'Sitemap, route structure, and performance budget.' },
      { step: '02', title: 'Component Build', detail: 'Reusable UI primitives and responsive sections.' },
      { step: '03', title: 'QA & Launch', detail: 'Cross-device testing and edge deployment.' },
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    relatedSlugs: ['northbridge-college', 'lumen-ai-launch'],
    faqs: [
      {
        question: 'How long does a custom website take?',
        answer: 'Typically 4 to 6 weeks from kickoff to production launch.',
      },
      {
        question: 'Will we be able to edit copy ourselves?',
        answer: 'Yes, we can pair the site with a headless CMS or structured data files.',
      },
    ],
  },
  {
    slug: 'web-app-development',
    number: '02',
    title: 'Web App Development',
    shortDesc: 'Full-featured interactive applications with reliable state, auth, and real-time sync.',
    longDesc:
      'From SaaS dashboards to academic portals, we engineer resilient frontend applications with clean state management, role-based views, and sub-second interactions.',
    deliverables: [
      'Type-safe React & TypeScript codebase',
      'Auth, role permissions & data workflows',
      'Keyboard-first navigation & shortcuts',
      'Automated testing & error boundaries',
    ],
    processSteps: [
      { step: '01', title: 'Flow Mapping', detail: 'User roles, edge cases, and data contracts.' },
      { step: '02', title: 'App Engineering', detail: 'Modular views, forms, and real-time state.' },
      { step: '03', title: 'Hardening', detail: 'Performance profiling and production rollout.' },
    ],
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Prisma', 'PostgreSQL'],
    relatedSlugs: ['oakridge-school-portal', 'pulseops-dashboard'],
    faqs: [
      {
        question: 'Do you integrate with existing APIs?',
        answer: 'Yes. We work cleanly with REST, GraphQL, Supabase, and custom backends.',
      },
    ],
  },
  {
    slug: 'ui-ux-design',
    number: '03',
    title: 'UI/UX Design',
    shortDesc: 'Minimalist interfaces, clear typography, and scalable design systems crafted in Figma.',
    longDesc:
      'We design restrained, high-contrast interfaces where typography and spacing do the heavy lifting—delivered as tokenized Figma systems ready for engineering.',
    deliverables: [
      'Figma component library & design tokens',
      'Wireframes & interactive prototypes',
      'Responsive desktop & mobile specs',
      'Accessibility & contrast verification',
    ],
    processSteps: [
      { step: '01', title: 'Discovery', detail: 'User journeys, hierarchy, and wireframes.' },
      { step: '02', title: 'Visual System', detail: 'Typography, color tokens, and components.' },
      { step: '03', title: 'Prototype', detail: 'Interactive flows validated before code.' },
    ],
    tech: ['Figma', 'Design Systems', 'Prototyping', 'User Research'],
    relatedSlugs: ['atelier-voss', 'oakridge-school-portal'],
    faqs: [
      {
        question: 'Do we receive the Figma source files?',
        answer: 'Yes, you own all Figma files, tokens, and component documentation.',
      },
    ],
  },
  {
    slug: 'motion-interaction-design',
    number: '04',
    title: 'Motion & Interaction Design',
    shortDesc: '60fps GSAP scroll choreography, Framer Motion transitions, and tactile micro-interactions.',
    longDesc:
      'We treat motion as a structural layer—using GPU-composited GSAP timelines, Framer Motion springs, and Lenis smooth scrolling so every interaction feels effortless.',
    deliverables: [
      'GSAP ScrollTrigger pinned sequences',
      'Framer Motion route & layout transitions',
      'Lenis smooth scroll calibration',
      'prefers-reduced-motion fallbacks',
    ],
    processSteps: [
      { step: '01', title: 'Choreography', detail: 'Easing curves, timing tokens, and storyboards.' },
      { step: '02', title: 'Implementation', detail: '60fps transform/opacity animations.' },
      { step: '03', title: 'Profiling', detail: 'Frame-budget checks on desktop and mobile.' },
    ],
    tech: ['GSAP', 'Framer Motion', 'Lenis', 'Three.js', 'Lottie'],
    relatedSlugs: ['atelier-voss', 'lumen-ai-launch'],
    faqs: [
      {
        question: 'Will animations slow down mobile devices?',
        answer: 'No. We animate GPU-composited properties and simplify heavy scenes on mobile.',
      },
    ],
  },
  {
    slug: 'ecommerce-development',
    number: '05',
    title: 'E-commerce Development',
    shortDesc: 'High-converting storefronts with instant filtering, fluid cart drawers, and clean checkout.',
    longDesc:
      'We engineer headless storefronts that remove friction between discovery and checkout—sub-second filtering, optimistic cart updates, and edge-cached product pages.',
    deliverables: [
      'Headless storefront architecture',
      'Instant search & variant filtering',
      'Fluid slide-over cart & checkout',
      'Analytics & conversion tracking',
    ],
    processSteps: [
      { step: '01', title: 'Catalog UX', detail: 'Navigation, filtering, and product page structure.' },
      { step: '02', title: 'Storefront Build', detail: 'Fast Next.js routes and cart interactions.' },
      { step: '03', title: 'Optimization', detail: 'Checkout flow QA and speed tuning.' },
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    relatedSlugs: ['kinetix-store'],
    faqs: [
      {
        question: 'Can you build headless Shopify or custom carts?',
        answer: 'Yes, we build clean Next.js storefronts backed by headless commerce APIs.',
      },
    ],
  },
  {
    slug: 'cms-headless-cms',
    number: '06',
    title: 'CMS & Headless CMS',
    shortDesc: 'Structured content workflows that let your team publish updates without touching code.',
    longDesc:
      'We model clean content schemas and modular page blocks so marketing and editorial teams can ship new pages, case studies, and posts independently.',
    deliverables: [
      'Modular block & schema architecture',
      'Draft previews & instant revalidation',
      'Editorial documentation & training',
      'SEO fields & OpenGraph automation',
    ],
    processSteps: [
      { step: '01', title: 'Content Modeling', detail: 'Structured schemas for pages and posts.' },
      { step: '02', title: 'CMS Wiring', detail: 'Type-safe fetching and preview routes.' },
      { step: '03', title: 'Handoff', detail: 'Team walkthrough and publishing guide.' },
    ],
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Prisma'],
    relatedSlugs: ['northbridge-college'],
    faqs: [
      {
        question: 'Which headless CMS platforms do you support?',
        answer: 'We integrate cleanly with Sanity, Contentful, Payload, or custom Postgres setups.',
      },
    ],
  },
  {
    slug: 'performance-seo-optimization',
    number: '07',
    title: 'Performance & SEO Optimization',
    shortDesc: 'Core Web Vitals tuning, zero layout shift, structured metadata, and edge caching.',
    longDesc:
      'We audit bundles, fonts, images, and rendering waterfalls to push Lighthouse scores into the 95–100 range while tightening technical SEO.',
    deliverables: [
      'Core Web Vitals & Lighthouse 95+ tuning',
      'Image, font & bundle optimization',
      'Sitemap, robots.txt & JSON-LD schema',
      'Zero Cumulative Layout Shift (CLS)',
    ],
    processSteps: [
      { step: '01', title: 'Audit', detail: 'Lighthouse, waterfall, and bundle inspection.' },
      { step: '02', title: 'Remediation', detail: 'Code splitting, caching, and asset tuning.' },
      { step: '03', title: 'Verification', detail: 'Before/after benchmark validation.' },
    ],
    tech: ['Next.js', 'Vercel', 'TypeScript', 'Lighthouse'],
    relatedSlugs: ['lumen-ai-launch', 'pulseops-dashboard'],
    faqs: [
      {
        question: 'Do you optimize existing Next.js or React sites?',
        answer: 'Yes. We run focused 1–2 week performance sprints on existing codebases.',
      },
    ],
  },
  {
    slug: 'maintenance-support',
    number: '08',
    title: 'Maintenance & Support',
    shortDesc: 'Ongoing monitoring, dependency updates, and rapid feature iterations post-launch.',
    longDesc:
      'Your site stays fast and secure long after launch day with proactive framework upgrades, uptime monitoring, and priority engineering iterations.',
    deliverables: [
      'Framework & dependency upgrades',
      'Uptime & Core Web Vitals monitoring',
      'Security patches & backups',
      'Priority monthly feature sprints',
    ],
    processSteps: [
      { step: '01', title: 'Onboarding', detail: 'Monitoring setup and repository audit.' },
      { step: '02', title: 'Routine Care', detail: 'Monthly updates and health checks.' },
      { step: '03', title: 'Iteration', detail: 'New sections, A/B tests, and refinements.' },
    ],
    tech: ['Next.js', 'TypeScript', 'Vercel', 'GitHub'],
    relatedSlugs: ['oakridge-school-portal', 'northbridge-college'],
    faqs: [
      {
        question: 'Are support retainers required?',
        answer: 'No, they are completely optional and flexible month-to-month.',
      },
    ],
  },
];
