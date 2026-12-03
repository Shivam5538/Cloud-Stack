/**
 * Central Animation Trigger Configuration (Single Source of Truth)
 * Controls WHEN and HOW scroll/mount animations trigger site-wide.
 */

export const ANIMATION_CONFIG = {
  /** GSAP ScrollTrigger global defaults */
  scrollTrigger: {
    textStart: 'top 85%',
    cardStart: 'top 88%',
    imageStart: 'top 85%',
    counterStart: 'top 75%',
    tallStart: 'top 70%',
    footerStart: 'top bottom-=40',
    pinnedStart: 'top top',
    toggleActions: 'play none none none' as const,
    once: true,
    fastScrollEnd: true,
  },

  /** Framer Motion shared viewport presets */
  viewport: {
    default: {
      once: true,
      amount: 0.25 as const,
      margin: '0px 0px -10% 0px',
    },
    tall: {
      once: true,
      amount: 0.1 as const,
      margin: '0px 0px -5% 0px',
    },
    counter: {
      once: true,
      amount: 0.35 as const,
      margin: '0px 0px -15% 0px',
    },
  },

  /** IntersectionObserver thresholds for looping/canvas/counter gating */
  inView: {
    threshold: 0.15,
    rootMargin: '0px 0px -8% 0px',
  },
} as const;

/**
 * Dev-only debug flag:
 * Enable via `?debug=scroll` in the URL or `NEXT_PUBLIC_DEBUG_SCROLL=true`.
 */
export function isScrollDebugEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  if (process.env.NEXT_PUBLIC_DEBUG_SCROLL === 'true') return true;
  return new URLSearchParams(window.location.search).get('debug') === 'scroll';
}
