import { IMAGES, ImageAsset } from '@/lib/images';

export type BlogCategory = 'Engineering' | 'Motion' | 'UI/UX' | 'Performance';

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  readTime: string;
  date: string;
  author: string;
  excerpt: string;
  image: ImageAsset;
  tags: string[];
  sections: { id: string; heading: string; body: string }[];
  codeSnippet?: { filename: string; code: string };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'monochrome-first-design-systems',
    title: 'Why Monochrome-First Interfaces Age Better',
    category: 'UI/UX',
    readTime: '5 min read',
    date: 'Nov 18, 2026',
    author: 'Elena Rostova',
    excerpt:
      'Reserving color for interaction and focus keeps dark interfaces calm, legible, and timeless.',
    image: IMAGES.aboutWorkspace,
    tags: ['Design Systems', 'Typography', 'Dark UI'],
    sections: [
      {
        id: 'restraint',
        heading: 'The power of restraint',
        body: 'When every card and button competes with saturated gradients, nothing feels important. By anchoring our default state in #08080a and #101012, hierarchy comes from spacing, contrast, and typography.',
      },
      {
        id: 'color-on-touch',
        heading: 'Color as feedback',
        body: 'Introducing electric blue, cyan, and violet only on hover, focus, or active states turns color into a tactile signal rather than visual noise.',
      },
    ],
    codeSnippet: {
      filename: 'tokens.ts',
      code: `export const COLORS = {\n  bg: '#08080a',\n  surface: '#101012',\n  border: 'rgba(255, 255, 255, 0.08)',\n};`,
    },
  },
  {
    slug: 'syncing-lenis-with-gsap-scrolltrigger',
    title: 'Syncing Lenis Smooth Scroll with GSAP ScrollTrigger',
    category: 'Motion',
    readTime: '6 min read',
    date: 'Nov 10, 2026',
    author: 'Sora Takahashi',
    excerpt:
      'How we wire Lenis into the GSAP ticker for 60fps scrubbed timelines with zero scroll jitter.',
    image: IMAGES.aboutMotion,
    tags: ['GSAP', 'Lenis', '60fps'],
    sections: [
      {
        id: 'single-raf',
        heading: 'One shared animation loop',
        body: 'Running separate requestAnimationFrame loops for smooth scrolling and ScrollTrigger causes frame drift. Binding lenis.raf directly to gsap.ticker keeps both locked to the exact same frame.',
      },
      {
        id: 'reduced-motion',
        heading: 'Respecting reduced motion',
        body: 'Always bypass smooth-scroll hijacking when prefers-reduced-motion is enabled so every visitor gets native, comfortable navigation.',
      },
    ],
    codeSnippet: {
      filename: 'SmoothScroll.ts',
      code: `lenis.on('scroll', ScrollTrigger.update);\ngsap.ticker.add((time) => lenis.raf(time * 1000));\ngsap.ticker.lagSmoothing(0);`,
    },
  },
  {
    slug: 'shipping-lighthouse-100-in-nextjs-15',
    title: 'Shipping Lighthouse 100 in Next.js 15',
    category: 'Performance',
    readTime: '7 min read',
    date: 'Oct 29, 2026',
    author: 'Marcus Chen',
    excerpt:
      'Practical rules we follow on every build: font preloading, lazy 3D, and zero layout shift.',
    image: IMAGES.aboutCode,
    tags: ['Next.js 15', 'Core Web Vitals', 'SEO'],
    sections: [
      {
        id: 'lcp-first',
        heading: 'Protect Largest Contentful Paint',
        body: 'Never block hero typography behind heavy WebGL bundles or client-only preloader delays. Render semantic text immediately and lazy-load 3D layers.',
      },
      {
        id: 'zero-cls',
        heading: 'Eliminate layout shift',
        body: 'Reserve explicit aspect ratios on every image container and load fonts with next/font so text never jumps after hydration.',
      },
    ],
  },
  {
    slug: 'designing-micro-interactions-that-feel-physical',
    title: 'Designing Micro-Interactions That Feel Physical',
    category: 'Motion',
    readTime: '4 min read',
    date: 'Oct 14, 2026',
    author: 'Sora Takahashi',
    excerpt:
      'Why spring physics and cubic-bezier(0.16, 1, 0.3, 1) make digital controls feel responsive.',
    image: IMAGES.servicePreviewMotion,
    tags: ['Framer Motion', 'Interaction', 'Springs'],
    sections: [
      {
        id: 'easing-language',
        heading: 'One global easing language',
        body: 'Consistent easing curves build subconscious trust. Fast entrances with gentle deceleration feel snappy without ever feeling abrupt.',
      },
    ],
  },
  {
    slug: 'architecting-school-and-college-portals',
    title: 'Architecting Modern College & School Portals',
    category: 'Engineering',
    readTime: '6 min read',
    date: 'Oct 02, 2026',
    author: 'Julian Vance',
    excerpt:
      'Lessons from rebuilding legacy academic portals for thousands of students, parents, and faculty.',
    image: IMAGES.workOakridge,
    tags: ['Education', 'Next.js', 'Accessibility'],
    sections: [
      {
        id: 'clarity',
        heading: 'Clarity for every role',
        body: 'Students, parents, and faculty have different daily tasks. Role-aware navigation and clean typography cut support tickets in half.',
      },
    ],
  },
  {
    slug: 'headless-ecommerce-without-the-bloat',
    title: 'Headless E-commerce Without the Bloat',
    category: 'Engineering',
    readTime: '5 min read',
    date: 'Sep 19, 2026',
    author: 'Marcus Chen',
    excerpt:
      'Sub-second product filtering and optimistic cart drawers built with Next.js App Router.',
    image: IMAGES.workKinetix,
    tags: ['E-commerce', 'Vercel', 'UX'],
    sections: [
      {
        id: 'speed-converts',
        heading: 'Speed directly lifts conversion',
        body: 'Every 100ms of filter latency costs buyer momentum. Edge-cached catalog routes keep browsing instantaneous.',
      },
    ],
  },
];
