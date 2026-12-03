import type { Config } from 'tailwindcss';
import { COLORS, DURATIONS, EASINGS, RADII, SPACING, Z_INDEX } from './lib/tokens';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: COLORS.bg,
        surface: COLORS.surface,
        raised: COLORS.raised,
        'text-primary': COLORS.textPrimary,
        'text-secondary': COLORS.textSecondary,
        accent: COLORS.accent,
        border: COLORS.border,
        'border-hover': COLORS.borderHover,
        spectrum: {
          blue: COLORS.interaction.blue,
          violet: COLORS.interaction.violet,
          cyan: COLORS.interaction.cyan,
          magenta: COLORS.interaction.magenta,
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      spacing: {
        'token-1': SPACING[1],
        'token-2': SPACING[2],
        'token-4': SPACING[4],
        'token-6': SPACING[6],
        'token-10': SPACING[10],
        'token-16': SPACING[16],
        'token-30': SPACING[30],
      },
      borderRadius: {
        'token-sm': RADII.sm,
        'token-md': RADII.md,
        'token-lg': RADII.lg,
        'token-xl': RADII.xl,
        pill: RADII.pill,
      },
      transitionTimingFunction: {
        entrance: EASINGS.entranceCss,
        smooth: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      transitionDuration: {
        fast: `${DURATIONS.fast * 1000}ms`,
        base: `${DURATIONS.base * 1000}ms`,
        slow: `${DURATIONS.slow * 1000}ms`,
      },
      zIndex: {
        base: String(Z_INDEX.base),
        raised: String(Z_INDEX.raised),
        sticky: String(Z_INDEX.sticky),
        navbar: String(Z_INDEX.navbar),
        'menu-overlay': String(Z_INDEX.menuOverlay),
        transition: String(Z_INDEX.transition),
        preloader: String(Z_INDEX.preloader),
        cursor: String(Z_INDEX.cursor),
      },
      backgroundImage: {
        spectrum:
          'linear-gradient(135deg, #4f8cff 0%, #8b5cf6 35%, #22d3ee 70%, #ec4899 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
