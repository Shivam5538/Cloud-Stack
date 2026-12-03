export type SectionTransitionMode = 'stack' | 'fade' | 'none';

export interface ScrollSectionConfig {
  id: string;
  number: string;
  label: string;
  mode: SectionTransitionMode;
  /** Subtle ambient glow color (kept under 0.12 opacity) */
  glowColor: string;
}

export const SCROLL_SETTINGS = {
  lenisLerp: 0.1,
  navbarOffset: -88,
  maxParallaxPx: 72,
  maxVelocitySkewDeg: 2,
} as const;

export const SCROLL_SECTIONS: ScrollSectionConfig[] = [
  { id: 'hero', number: '00', label: 'HERO', mode: 'none', glowColor: '#4f8cff' },
  { id: 'about', number: '01', label: 'MANIFESTO', mode: 'fade', glowColor: '#4f8cff' },
  { id: 'services', number: '02', label: 'SERVICES', mode: 'fade', glowColor: '#8b5cf6' },
  { id: 'work', number: '03', label: 'SELECTED WORK', mode: 'fade', glowColor: '#22d3ee' },
  { id: 'process', number: '04', label: 'PROCESS', mode: 'none', glowColor: '#8b5cf6' },
  { id: 'stack', number: '05', label: 'STACK & CRAFT', mode: 'fade', glowColor: '#4f8cff' },
  { id: 'performance', number: '06', label: 'PERFORMANCE', mode: 'fade', glowColor: '#22d3ee' },
  { id: 'testimonials', number: '07', label: 'TESTIMONIALS', mode: 'fade', glowColor: '#4f8cff' },
  { id: 'pricing', number: '08', label: 'ENGAGEMENT', mode: 'fade', glowColor: '#8b5cf6' },
  { id: 'faq', number: '09', label: 'FAQ', mode: 'fade', glowColor: '#4f8cff' },
  { id: 'contact', number: '10', label: 'CONTACT', mode: 'fade', glowColor: '#ec4899' },
];
