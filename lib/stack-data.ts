export interface StackTool {
  id: string;
  name: string;
  category: string;
  description: string;
  gradient: string;
  iconType:
    | 'nextjs'
    | 'react'
    | 'typescript'
    | 'tailwind'
    | 'gsap'
    | 'scrolltrigger'
    | 'framer'
    | 'lenis'
    | 'lottie'
    | 'rive'
    | 'aftereffects'
    | 'threejs'
    | 'r3f'
    | 'spline'
    | 'blender'
    | 'figma'
    | 'uiux'
    | 'interaction'
    | 'prototyping'
    | 'designsystem'
    | 'graphic'
    | 'supabase'
    | 'prisma'
    | 'postgresql'
    | 'nodejs'
    | 'vercel';
}

export interface StackLayer {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  tools: StackTool[];
}

export const STACK_LAYERS: StackLayer[] = [
  {
    id: 'frontend',
    number: '01',
    title: 'Frontend',
    shortLabel: '(01) Frontend',
    subtitle: 'Type-safe foundations engineered for sub-second rendering.',
    tools: [
      {
        id: 'nextjs',
        name: 'Next.js',
        category: 'Framework',
        description: 'App Router architecture, streaming SSR, and instant route transitions.',
        gradient: 'linear-gradient(135deg, #4f8cff, #22d3ee)',
        iconType: 'nextjs',
      },
      {
        id: 'react',
        name: 'React',
        category: 'UI Library',
        description: 'Concurrent component trees built for modular, predictable interfaces.',
        gradient: 'linear-gradient(135deg, #22d3ee, #4f8cff)',
        iconType: 'react',
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        category: 'Language',
        description: 'Strict end-to-end types from UI components to data models.',
        gradient: 'linear-gradient(135deg, #4f8cff, #8b5cf6)',
        iconType: 'typescript',
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        category: 'Styling',
        description: 'Tokenized design system utilities with zero runtime overhead.',
        gradient: 'linear-gradient(135deg, #22d3ee, #8b5cf6)',
        iconType: 'tailwind',
      },
    ],
  },
  {
    id: 'motion',
    number: '02',
    title: 'Motion & Animation',
    shortLabel: '(02) Motion & Animation',
    subtitle: '60fps choreography, spring physics, and liquid scroll.',
    tools: [
      {
        id: 'gsap',
        name: 'GSAP',
        category: 'Timelines',
        description: 'Timeline-based scroll and motion choreography with frame accuracy.',
        gradient: 'linear-gradient(135deg, #22d3ee, #4f8cff)',
        iconType: 'gsap',
      },
      {
        id: 'scrolltrigger',
        name: 'ScrollTrigger',
        category: 'Scroll',
        description: 'Pinned sequences, scrubbed reveals, and viewport-synced motion.',
        gradient: 'linear-gradient(135deg, #4f8cff, #8b5cf6)',
        iconType: 'scrolltrigger',
      },
      {
        id: 'framer',
        name: 'Framer Motion',
        category: 'Springs',
        description: 'Spring physics, shared layout transitions, and gesture interactions.',
        gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
        iconType: 'framer',
      },
      {
        id: 'lenis',
        name: 'Lenis',
        category: 'Smooth Scroll',
        description: 'Tuned momentum scrolling synced directly to the GSAP ticker.',
        gradient: 'linear-gradient(135deg, #22d3ee, #ec4899)',
        iconType: 'lenis',
      },
      {
        id: 'lottie',
        name: 'Lottie',
        category: 'Vector Loops',
        description: 'Lightweight JSON vector animations exported straight from studio tools.',
        gradient: 'linear-gradient(135deg, #22d3ee, #4f8cff)',
        iconType: 'lottie',
      },
      {
        id: 'rive',
        name: 'Rive',
        category: 'State Machines',
        description: 'Interactive state-driven vector graphics responding in real time.',
        gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
        iconType: 'rive',
      },
      {
        id: 'aftereffects',
        name: 'After Effects',
        category: 'Motion Craft',
        description: 'Keyframed motion direction, easing curves, and vector storytelling.',
        gradient: 'linear-gradient(135deg, #8b5cf6, #4f8cff)',
        iconType: 'aftereffects',
      },
    ],
  },
  {
    id: '3d',
    number: '03',
    title: '3D & Visual',
    shortLabel: '(03) 3D & Visual',
    subtitle: 'Lightweight WebGL scenes and spatial depth that never stall.',
    tools: [
      {
        id: 'threejs',
        name: 'Three.js',
        category: 'WebGL',
        description: 'Hardware-accelerated shaders, lighting, and custom 3D geometry.',
        gradient: 'linear-gradient(135deg, #8b5cf6, #22d3ee)',
        iconType: 'threejs',
      },
      {
        id: 'r3f',
        name: 'React Three Fiber',
        category: 'Declarative 3D',
        description: 'Composable React scenes lazy-loaded with graceful CSS fallbacks.',
        gradient: 'linear-gradient(135deg, #4f8cff, #22d3ee)',
        iconType: 'r3f',
      },
      {
        id: 'spline',
        name: 'Spline',
        category: 'Interactive 3D',
        description: 'Sculpted interactive 3D objects integrated cleanly into web flows.',
        gradient: 'linear-gradient(135deg, #ec4899, #4f8cff)',
        iconType: 'spline',
      },
      {
        id: 'blender',
        name: 'Blender',
        category: 'Modeling',
        description: 'Custom low-poly meshes, materials, and baked lighting assets.',
        gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
        iconType: 'blender',
      },
    ],
  },
  {
    id: 'design',
    number: '04',
    title: 'Design & UX',
    shortLabel: '(04) Design & UX',
    subtitle: 'Restrained visual hierarchy, clear systems, and tactile feel.',
    tools: [
      {
        id: 'figma',
        name: 'Figma',
        category: 'Interface',
        description: 'Pixel-accurate component libraries, grids, and design handoffs.',
        gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
        iconType: 'figma',
      },
      {
        id: 'uiux',
        name: 'UI/UX Design',
        category: 'Architecture',
        description: 'Information hierarchy and user journeys designed for clarity.',
        gradient: 'linear-gradient(135deg, #4f8cff, #22d3ee)',
        iconType: 'uiux',
      },
      {
        id: 'interaction',
        name: 'Interaction Design',
        category: 'Micro-UX',
        description: 'Magnetic targets, focus states, and responsive tactile feedback.',
        gradient: 'linear-gradient(135deg, #22d3ee, #8b5cf6)',
        iconType: 'interaction',
      },
      {
        id: 'prototyping',
        name: 'Prototyping',
        category: 'Validation',
        description: 'Interactive motion prototypes tested before production code.',
        gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
        iconType: 'prototyping',
      },
      {
        id: 'designsystem',
        name: 'Design Systems',
        category: 'Tokens',
        description: 'Unified spacing, radii, typography, and motion token scales.',
        gradient: 'linear-gradient(135deg, #4f8cff, #ec4899)',
        iconType: 'designsystem',
      },
      {
        id: 'graphic',
        name: 'Graphic Design',
        category: 'Art Direction',
        description: 'Editorial typography, custom iconography, and visual identity.',
        gradient: 'linear-gradient(135deg, #ec4899, #22d3ee)',
        iconType: 'graphic',
      },
    ],
  },
  {
    id: 'data',
    number: '05',
    title: 'Data & Deploy',
    shortLabel: '(05) Data & Deploy',
    subtitle: 'Reliable persistence and sub-second global edge delivery.',
    tools: [
      {
        id: 'supabase',
        name: 'Supabase',
        category: 'Backend',
        description: 'Managed Postgres, row-level auth, and real-time subscriptions.',
        gradient: 'linear-gradient(135deg, #22d3ee, #4f8cff)',
        iconType: 'supabase',
      },
      {
        id: 'prisma',
        name: 'Prisma',
        category: 'ORM',
        description: 'Type-safe database queries, schema modeling, and migrations.',
        gradient: 'linear-gradient(135deg, #8b5cf6, #4f8cff)',
        iconType: 'prisma',
      },
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        category: 'Database',
        description: 'Battle-tested relational storage tuned for complex queries.',
        gradient: 'linear-gradient(135deg, #4f8cff, #22d3ee)',
        iconType: 'postgresql',
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        category: 'Runtime',
        description: 'Fast server-side APIs, webhooks, and build orchestration.',
        gradient: 'linear-gradient(135deg, #22d3ee, #8b5cf6)',
        iconType: 'nodejs',
      },
      {
        id: 'vercel',
        name: 'Vercel',
        category: 'Edge',
        description: 'Global edge caching, preview branches, and zero-downtime deploys.',
        gradient: 'linear-gradient(135deg, #4f8cff, #ec4899)',
        iconType: 'vercel',
      },
    ],
  },
];
