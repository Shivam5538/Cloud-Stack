/**
 * Cloud Stack Design System Tokens
 * Single source of truth for colors, spacing, radii, easing, durations, and z-index.
 * Imported by tailwind.config.ts and runtime animation components.
 */

export const COLORS = {
  bg: '#08080a',
  surface: '#101012',
  raised: '#16161a',
  textPrimary: '#f2f2f3',
  textSecondary: '#8b8b93',
  accent: '#ffffff',
  border: 'rgba(255, 255, 255, 0.08)',
  borderHover: 'rgba(255, 255, 255, 0.18)',
  interaction: {
    blue: '#4f8cff',
    violet: '#8b5cf6',
    cyan: '#22d3ee',
    magenta: '#ec4899',
  },
} as const;

export const SPACING = {
  1: '4px',
  2: '8px',
  4: '16px',
  6: '24px',
  10: '40px',
  16: '64px',
  30: '120px',
} as const;

export const RADII = {
  sm: '8px',
  md: '16px',
  lg: '20px',
  xl: '24px',
  pill: '9999px',
} as const;

export const DURATIONS = {
  fast: 0.25,
  base: 0.5,
  slow: 1.0,
  stagger: 0.07,
} as const;

export const EASINGS = {
  /** Primary entrance curve: cubic-bezier(0.16, 1, 0.3, 1) */
  entrance: [0.16, 1, 0.3, 1] as const,
  entranceCss: 'cubic-bezier(0.16, 1, 0.3, 1)',
  /** Transition curve matching GSAP power3.inOut */
  transition: [0.65, 0, 0.35, 1] as const,
  gsapEntrance: 'power3.out',
  gsapTransition: 'power3.inOut',
  /** Framer Motion spring physics for hover and drag */
  spring: {
    type: 'spring' as const,
    stiffness: 320,
    damping: 26,
    mass: 0.8,
  },
  magneticSpring: {
    type: 'spring' as const,
    stiffness: 220,
    damping: 18,
    mass: 0.5,
  },
} as const;

export const Z_INDEX = {
  base: 1,
  raised: 10,
  sticky: 20,
  navbar: 40,
  menuOverlay: 50,
  transition: 60,
  preloader: 70,
  cursor: 80,
} as const;

export const SPECTRUM_GRADIENT =
  'linear-gradient(135deg, #4f8cff 0%, #8b5cf6 35%, #22d3ee 70%, #ec4899 100%)';
