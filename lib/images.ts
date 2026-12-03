/**
 * Centralized Image Registry for Cloud Stack.
 * Swap any placeholder SVG path for a real .webp / .avif / .jpg in /public/images/
 * in one line.
 */

export interface ImageAsset {
  src: string;
  section: string;
  aspectRatio: string;
  width: number;
  height: number;
  alt: string;
  label?: string;
  aiPrompt: string;
}

/** Minimal dark blur placeholder for zero layout shift */
export const DARK_BLUR_DATA_URL =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSIjMTAxMDEyIi8+PC9zdmc+';

export const IMAGES = {
  // 1. Hero Floating Stack
  heroDesktop: {
    src: '/images/hero-desktop.svg',
    section: 'Hero',
    aspectRatio: '16:10',
    width: 1280,
    height: 800,
    label: 'Web Flagship',
    alt: 'Cloud Stack dark-mode web application interface on desktop screen',
    aiPrompt:
      'Minimalist dark mode SaaS web application UI mockup, obsidian #08080a background, crisp white typography, subtle electric blue #4f8cff and cyan #22d3ee hairline accents, studio lighting, ultra clean Linear style, 8k',
  },
  heroBrowser: {
    src: '/images/hero-browser.svg',
    section: 'Hero',
    aspectRatio: '16:10',
    width: 1024,
    height: 640,
    label: 'Motion UI',
    alt: 'Interactive motion choreography canvas inside browser frame',
    aiPrompt:
      'Sleek dark browser window showing interactive bezier animation curves and 3D glass layers, monochrome with subtle violet #8b5cf6 rim glow, editorial UI design, sharp focus',
  },
  heroMobile: {
    src: '/images/hero-mobile.svg',
    section: 'Hero',
    aspectRatio: '9:16',
    width: 450,
    height: 800,
    label: 'Mobile 60fps',
    alt: 'Responsive mobile web experience rendered at 60fps',
    aiPrompt:
      'Modern dark smartphone screen displaying a minimalist monochrome mobile web app with clean typography and subtle cyan accent button, floating in dark studio space',
  },

  // 2. About Collage + Manifesto Inline Pills
  aboutWorkspace: {
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    section: 'About',
    aspectRatio: '4:5',
    width: 800,
    height: 1000,
    label: 'Studio',
    alt: 'Dark architectural developer studio desk with dual monitors and clean lighting',
    aiPrompt:
      'Moody minimalist creative developer workspace at night, matte black desk, ultrawide monitor displaying dark UI grid, soft cool rim light, desaturated monochrome cinematic photography',
  },
  aboutCode: {
    src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    section: 'About',
    aspectRatio: '16:10',
    width: 960,
    height: 600,
    label: 'Architecture',
    alt: 'Close-up of clean TypeScript and Next.js code on a dark display',
    aiPrompt:
      'Macro shot of dark code editor screen with clean TypeScript syntax, subtle shallow depth of field, monochrome dark aesthetic with faint blue highlights',
  },
  aboutMotion: {
    src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    section: 'About',
    aspectRatio: '1:1',
    width: 720,
    height: 720,
    label: 'Motion Craft',
    alt: 'Abstract stacked glass planes representing Cloud Stack motion layers',
    aiPrompt:
      'Abstract 3D render of three translucent dark glass planes floating in alignment, subtle white hairline edges, faint electric blue and violet light refraction, #08080a background',
  },

  // 3. Services Cursor Previews
  servicePreviewWeb: {
    src: '/images/service-web.svg',
    section: 'Services',
    aspectRatio: '4:3',
    width: 640,
    height: 480,
    label: 'Custom Web',
    alt: 'Custom Next.js website layout preview',
    aiPrompt:
      'Clean dark editorial website layout screenshot, minimalist grid, crisp white headline, #08080a background, high contrast',
  },
  servicePreviewMotion: {
    src: '/images/service-motion.svg',
    section: 'Services',
    aspectRatio: '4:3',
    width: 640,
    height: 480,
    label: 'Motion & 3D',
    alt: 'Motion timeline and spline curve interface preview',
    aiPrompt:
      'Dark mode motion graphics timeline UI with glowing cyan and violet keyframe curves, sleek minimal software interface',
  },

  // 4. Work / Case Studies
  workNorthbridge: {
    src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    section: 'Selected Work',
    aspectRatio: '16:10',
    width: 1280,
    height: 800,
    label: 'College Website',
    alt: 'Northbridge College desktop and mobile website mockup',
    aiPrompt:
      'Modern university flagship website UI on dark laptop mockup, editorial serif and sans typography, campus architecture monochrome visual, #08080a background',
  },
  workOakridge: {
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    section: 'Selected Work',
    aspectRatio: '16:10',
    width: 1280,
    height: 800,
    label: 'School Portal',
    alt: 'Oakridge Academy student and parent portal interface',
    aiPrompt:
      'Clean dark-mode academic student portal dashboard UI showing timetable and assignments, Linear-inspired monochrome interface with subtle violet accents',
  },
  workKinetix: {
    src: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&w=1200&q=80',
    section: 'Selected Work',
    aspectRatio: '16:10',
    width: 1280,
    height: 800,
    label: 'E-commerce',
    alt: 'Kinetix Store headless e-commerce storefront mockup',
    aiPrompt:
      'Minimalist luxury dark e-commerce product page for studio headphones, crisp grid, monochrome hardware photography, subtle cyan highlight',
  },
  workPulseops: {
    src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    section: 'Selected Work',
    aspectRatio: '16:10',
    width: 1280,
    height: 800,
    label: 'SaaS Dashboard',
    alt: 'PulseOps Cloud real-time observability dashboard mockup',
    aiPrompt:
      'Dark SaaS cloud telemetry dashboard UI with clean line charts and incident status indicators, high contrast monochrome with electric blue accents',
  },
  workAtelier: {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    section: 'Selected Work',
    aspectRatio: '16:10',
    width: 1280,
    height: 800,
    label: 'Portfolio',
    alt: 'Atelier Voss architecture studio portfolio mockup',
    aiPrompt:
      'Brutalist minimalist architecture studio portfolio website on dark display, large monochrome concrete building photo, clean Swiss typography',
  },
  workLumen: {
    src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    section: 'Selected Work',
    aspectRatio: '16:10',
    width: 1280,
    height: 800,
    label: 'Startup Launch',
    alt: 'Lumen AI developer tool launch page mockup',
    aiPrompt:
      'Futuristic dark AI developer startup landing page UI, glowing subtle cyan and blue gradient line art, sharp minimalist layout',
  },

  // 5. Stats Background Mesh
  statsMesh: {
    src: '/images/stats-mesh.svg',
    section: 'Stats / Performance',
    aspectRatio: '16:9',
    width: 1440,
    height: 810,
    alt: '',
    aiPrompt:
      'Ultra-subtle dark abstract gradient mesh and faint topographic grid lines on pure #08080a black background, low contrast',
  },

  // 6. Testimonial Avatars
  avatarElena: {
    src: '/images/avatar-er.svg',
    section: 'Testimonials',
    aspectRatio: '1:1',
    width: 160,
    height: 160,
    alt: 'Portrait of Elena Rostova, VP of Digital Strategy at Northbridge College',
    aiPrompt:
      'Editorial monochrome studio headshot portrait of a female executive in dark minimalist blazer, soft rim lighting, dark charcoal background',
  },
  avatarMarcus: {
    src: '/images/avatar-mc.svg',
    section: 'Testimonials',
    aspectRatio: '1:1',
    width: 160,
    height: 160,
    alt: 'Portrait of Marcus Chen, Founder and CEO at PulseOps Cloud',
    aiPrompt:
      'Editorial monochrome studio headshot portrait of an East Asian male tech founder in black crewneck, soft studio lighting, dark background',
  },
  avatarSora: {
    src: '/images/avatar-st.svg',
    section: 'Testimonials',
    aspectRatio: '1:1',
    width: 160,
    height: 160,
    alt: 'Portrait of Sora Takahashi, Head of E-commerce at Kinetix Audio',
    aiPrompt:
      'Editorial monochrome studio headshot portrait of a Japanese creative director, clean minimal lighting, dark background',
  },
  avatarJulian: {
    src: '/images/avatar-jv.svg',
    section: 'Testimonials',
    aspectRatio: '1:1',
    width: 160,
    height: 160,
    alt: 'Portrait of Dr. Julian Vance, Director of Technology at Oakridge Academy',
    aiPrompt:
      'Editorial monochrome studio headshot portrait of a male academic technology director with glasses, dark background, subtle rim light',
  },

  // 7. Contact Visual & Footer Texture
  contactVisual: {
    src: '/images/contact-studio.svg',
    section: 'Contact',
    aspectRatio: '16:10',
    width: 960,
    height: 600,
    label: 'Cloud Stack Studio',
    alt: 'Abstract layered dark architectural render representing Cloud Stack collaboration',
    aiPrompt:
      'Minimalist dark 3D architectural render of stacked obsidian monoliths with subtle electric blue and magenta edge light, clean studio composition',
  },
  footerTexture: {
    src: '/images/footer-layers.svg',
    section: 'Footer',
    aspectRatio: '21:9',
    width: 1600,
    height: 680,
    alt: '',
    aiPrompt:
      'Faint abstract dark topographic wave layers on #08080a black background, ultra low contrast monochrome texture',
  },
} as const satisfies Record<string, ImageAsset>;
