import { StackTool } from './stack-data';

export type OrbitCategoryId = 'all' | 'frontend' | 'motion' | 'design-3d' | 'deploy';

export interface OrbitNodeData {
  id: string;
  name: string;
  category: Exclude<OrbitCategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  useCase: string;
  iconType: StackTool['iconType'];
  accentColor: string;
}

export interface OrbitRingConfig {
  id: Exclude<OrbitCategoryId, 'all'>;
  number: string;
  label: string;
  radiusDesktop: number;
  radiusMobile: number;
  /** Radians per second */
  speed: number;
  direction: 1 | -1;
  coordLabel: string;
  nodes: OrbitNodeData[];
}

export const ORBIT_FILTERS: { id: OrbitCategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'motion', label: 'Motion' },
  { id: 'design-3d', label: 'Design & 3D' },
  { id: 'deploy', label: 'Deploy' },
];

export const ORBIT_RINGS: OrbitRingConfig[] = [
  {
    id: 'frontend',
    number: 'R1',
    label: 'Core Frontend',
    radiusDesktop: 128,
    radiusMobile: 86,
    speed: 0.22,
    direction: 1,
    coordLabel: '01·CORE',
    nodes: [
      {
        id: 'orb-nextjs',
        name: 'Next.js',
        category: 'frontend',
        categoryLabel: 'Core Frontend',
        description: 'App Router architecture, streaming SSR, and instant route transitions.',
        useCase: 'Powers our static-first marketing flagships and dynamic web applications.',
        iconType: 'nextjs',
        accentColor: '#4f8cff',
      },
      {
        id: 'orb-react',
        name: 'React',
        category: 'frontend',
        categoryLabel: 'Core Frontend',
        description: 'Concurrent UI rendering with clean, modular component trees.',
        useCase: 'Builds predictable, reusable interactive interfaces across every project.',
        iconType: 'react',
        accentColor: '#22d3ee',
      },
      {
        id: 'orb-typescript',
        name: 'TypeScript',
        category: 'frontend',
        categoryLabel: 'Core Frontend',
        description: 'Strict end-to-end types from UI components to data schemas.',
        useCase: 'Eliminates runtime surprises and keeps large codebases maintainable.',
        iconType: 'typescript',
        accentColor: '#4f8cff',
      },
      {
        id: 'orb-tailwind',
        name: 'Tailwind CSS',
        category: 'frontend',
        categoryLabel: 'Core Frontend',
        description: 'Tokenized design system utilities with zero runtime overhead.',
        useCase: 'Enforces consistent spacing, radii, and dark-theme tokens everywhere.',
        iconType: 'tailwind',
        accentColor: '#22d3ee',
      },
    ],
  },
  {
    id: 'motion',
    number: 'R2',
    label: 'Motion & Interaction',
    radiusDesktop: 204,
    radiusMobile: 132,
    speed: 0.16,
    direction: -1,
    coordLabel: '02·MOTION',
    nodes: [
      {
        id: 'orb-gsap',
        name: 'GSAP',
        category: 'motion',
        categoryLabel: 'Motion & Interaction',
        description: 'Timeline-based scroll and motion choreography at 60fps.',
        useCase: 'Drives pinned scroll sequences, scrubbed timelines, and marquee physics.',
        iconType: 'gsap',
        accentColor: '#22d3ee',
      },
      {
        id: 'orb-framer',
        name: 'Framer Motion',
        category: 'motion',
        categoryLabel: 'Motion & Interaction',
        description: 'Spring physics, layout transitions, and gesture interactions.',
        useCase: 'Powers magnetic buttons, route transitions, and micro-interactions.',
        iconType: 'framer',
        accentColor: '#ec4899',
      },
      {
        id: 'orb-lenis',
        name: 'Lenis',
        category: 'motion',
        categoryLabel: 'Motion & Interaction',
        description: 'Tuned momentum scrolling synced directly to the GSAP ticker.',
        useCase: 'Delivers continuous, liquid scroll feel without browser jank.',
        iconType: 'lenis',
        accentColor: '#4f8cff',
      },
      {
        id: 'orb-lottie',
        name: 'Lottie',
        category: 'motion',
        categoryLabel: 'Motion & Interaction',
        description: 'Lightweight JSON vector animations exported cleanly for the web.',
        useCase: 'Brings crisp vector illustrations and micro-loops to life.',
        iconType: 'lottie',
        accentColor: '#22d3ee',
      },
      {
        id: 'orb-rive',
        name: 'Rive',
        category: 'motion',
        categoryLabel: 'Motion & Interaction',
        description: 'Interactive state-driven vector graphics reacting in real time.',
        useCase: 'Creates stateful animated icons and interactive product demos.',
        iconType: 'rive',
        accentColor: '#8b5cf6',
      },
      {
        id: 'orb-ae',
        name: 'After Effects',
        category: 'motion',
        categoryLabel: 'Motion & Interaction',
        description: 'Keyframed motion direction, easing curves, and storytelling.',
        useCase: 'Prototypes hero choreography and bespoke motion assets.',
        iconType: 'aftereffects',
        accentColor: '#8b5cf6',
      },
    ],
  },
  {
    id: 'design-3d',
    number: 'R3',
    label: 'Design & 3D',
    radiusDesktop: 282,
    radiusMobile: 176,
    speed: 0.12,
    direction: 1,
    coordLabel: '03·SPATIAL',
    nodes: [
      {
        id: 'orb-figma',
        name: 'Figma',
        category: 'design-3d',
        categoryLabel: 'Design & 3D',
        description: 'Pixel-accurate component libraries, grids, and design handoffs.',
        useCase: 'Every interface starts as a clean monochrome system in Figma.',
        iconType: 'figma',
        accentColor: '#ec4899',
      },
      {
        id: 'orb-spline',
        name: 'Spline',
        category: 'design-3d',
        categoryLabel: 'Design & 3D',
        description: 'Sculpted interactive 3D objects integrated into web flows.',
        useCase: 'Adds lightweight spatial depth to product launches.',
        iconType: 'spline',
        accentColor: '#4f8cff',
      },
      {
        id: 'orb-threejs',
        name: 'Three.js',
        category: 'design-3d',
        categoryLabel: 'Design & 3D',
        description: 'Hardware-accelerated shaders, lighting, and custom 3D geometry.',
        useCase: 'Powers lazy-loaded WebGL hero visuals with CSS fallbacks.',
        iconType: 'threejs',
        accentColor: '#8b5cf6',
      },
      {
        id: 'orb-blender',
        name: 'Blender',
        category: 'design-3d',
        categoryLabel: 'Design & 3D',
        description: 'Custom low-poly meshes, materials, and baked lighting assets.',
        useCase: 'Models bespoke 3D product props optimized for fast web delivery.',
        iconType: 'blender',
        accentColor: '#ec4899',
      },
      {
        id: 'orb-proto',
        name: 'Prototyping',
        category: 'design-3d',
        categoryLabel: 'Design & 3D',
        description: 'Interactive motion prototypes tested before production code.',
        useCase: 'Validates timing, hierarchy, and feel early in every sprint.',
        iconType: 'prototyping',
        accentColor: '#22d3ee',
      },
      {
        id: 'orb-systems',
        name: 'Design Systems',
        category: 'design-3d',
        categoryLabel: 'Design & 3D',
        description: 'Unified spacing, radii, typography, and motion token scales.',
        useCase: 'Keeps multi-page products visually consistent as they grow.',
        iconType: 'designsystem',
        accentColor: '#4f8cff',
      },
    ],
  },
  {
    id: 'deploy',
    number: 'R4',
    label: 'Backend & Deploy',
    radiusDesktop: 356,
    radiusMobile: 220,
    speed: 0.09,
    direction: -1,
    coordLabel: '04·EDGE',
    nodes: [
      {
        id: 'orb-supabase',
        name: 'Supabase',
        category: 'deploy',
        categoryLabel: 'Backend & Deploy',
        description: 'Managed Postgres, row-level auth, and real-time subscriptions.',
        useCase: 'Powers client portals and SaaS dashboards with instant auth.',
        iconType: 'supabase',
        accentColor: '#22d3ee',
      },
      {
        id: 'orb-prisma',
        name: 'Prisma',
        category: 'deploy',
        categoryLabel: 'Backend & Deploy',
        description: 'Type-safe database queries, schema modeling, and migrations.',
        useCase: 'Connects our TypeScript layer cleanly to relational data.',
        iconType: 'prisma',
        accentColor: '#8b5cf6',
      },
      {
        id: 'orb-postgres',
        name: 'PostgreSQL',
        category: 'deploy',
        categoryLabel: 'Backend & Deploy',
        description: 'Battle-tested relational storage tuned for complex queries.',
        useCase: 'Stores structured application data reliably at scale.',
        iconType: 'postgresql',
        accentColor: '#4f8cff',
      },
      {
        id: 'orb-nodejs',
        name: 'Node.js',
        category: 'deploy',
        categoryLabel: 'Backend & Deploy',
        description: 'Fast server-side APIs, webhooks, and build orchestration.',
        useCase: 'Handles background jobs, integrations, and API endpoints.',
        iconType: 'nodejs',
        accentColor: '#22d3ee',
      },
      {
        id: 'orb-vercel',
        name: 'Vercel',
        category: 'deploy',
        categoryLabel: 'Backend & Deploy',
        description: 'Global edge caching, preview branches, and zero-downtime deploys.',
        useCase: 'Ships every Cloud Stack build to the edge in seconds.',
        iconType: 'vercel',
        accentColor: '#ffffff',
      },
    ],
  },
];

export const ALL_ORBIT_NODES: OrbitNodeData[] = ORBIT_RINGS.flatMap((r) => r.nodes);
