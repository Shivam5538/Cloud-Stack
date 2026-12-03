export type PreviewType =
  | 'code'
  | 'motion'
  | 'ux'
  | 'interaction'
  | 'visual'
  | 'deploy';

export interface IndexRowData {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  tools: string[];
  previewType: PreviewType;
  previewAlt: string;
}

export const INDEX_ROWS: IndexRowData[] = [
  {
    id: 'frontend-engineering',
    number: '01',
    title: 'Frontend Engineering',
    shortDesc: 'Fast, type-safe interfaces built on modern React and Next.js.',
    longDesc:
      'We architect scalable component systems with Next.js App Router, strict TypeScript, and tokenized Tailwind CSS—ensuring zero layout shift and sub-second first paint.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    previewType: 'code',
    previewAlt: 'Live code editor typing a React button component beside a rendered preview.',
  },
  {
    id: 'motion-animation',
    number: '02',
    title: 'Motion & Animation',
    shortDesc: '60fps choreography, spring physics, and liquid scroll systems.',
    longDesc:
      'Motion is built into our architecture from day one. We pair GSAP ScrollTrigger timelines with Framer Motion springs and Lenis smooth scrolling for continuous, responsive motion.',
    tools: ['GSAP', 'Framer Motion', 'Lenis', 'Lottie', 'Rive', 'After Effects'],
    previewType: 'motion',
    previewAlt: 'Bezier easing curve with a traveling dot and shapes animating with distinct easings.',
  },
  {
    id: 'ui-ux-design',
    number: '03',
    title: 'UI/UX Design',
    shortDesc: 'Clean monochrome hierarchy, scalable tokens, and clear flows.',
    longDesc:
      'Every product starts in Figma with a restrained typographic scale, consistent spacing tokens, and interactive prototypes validated before a single line of production code.',
    tools: ['Figma', 'Design Systems', 'Wireframing', 'Prototyping', 'User Research'],
    previewType: 'ux',
    previewAlt: 'Figma-style layout frame constructing a card with grid lines and spacing guides.',
  },
  {
    id: 'interaction-design',
    number: '04',
    title: 'Interaction Design',
    shortDesc: 'Magnetic targets, custom cursors, and tactile feedback.',
    longDesc:
      'We craft micro-interactions that reward curiosity—cursor-following spotlights, magnetic buttons with eased return, and seamless route transitions under 0.8s.',
    tools: ['Micro-interactions', 'Scroll experiences', 'Custom cursors', 'Page transitions'],
    previewType: 'interaction',
    previewAlt: 'Interactive magnetic button and mini cursor demo responding to pointer movement.',
  },
  {
    id: '3d-visual-graphics',
    number: '05',
    title: '3D & Visual Graphics',
    shortDesc: 'Lightweight WebGL scenes and spatial depth that never stall.',
    longDesc:
      'When depth elevates the story, we integrate lazy-loaded Three.js and React Three Fiber scenes alongside custom Blender and Spline assets with graceful CSS fallbacks.',
    tools: ['Three.js', 'React Three Fiber', 'Spline', 'Blender', 'Graphic Design'],
    previewType: 'visual',
    previewAlt: 'Rotating 3D wireframe prism reacting smoothly to cursor movement.',
  },
  {
    id: 'backend-deployment',
    number: '06',
    title: 'Backend & Deployment',
    shortDesc: 'Type-safe databases, edge APIs, and zero-downtime launches.',
    longDesc:
      'From Supabase auth and PostgreSQL schemas via Prisma to global edge caching on Vercel, we ship full-stack foundations ready for real traffic.',
    tools: ['Supabase', 'Prisma', 'PostgreSQL', 'Node.js', 'Vercel'],
    previewType: 'deploy',
    previewAlt: 'Animated deployment pipeline moving from Commit to Build to Deploy with a success check.',
  },
];
