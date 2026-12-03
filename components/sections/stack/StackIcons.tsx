'use client';

import React from 'react';
import { motion, type TargetAndTransition } from 'framer-motion';
import { StackTool } from '@/lib/stack-data';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface StackIconProps {
  iconType: StackTool['iconType'];
  hovered: boolean;
  id: string;
}

/**
 * Monochrome SVG icons by default; fills with interaction spectrum gradient
 * and plays a subtle micro-animation on hover.
 */
export function StackIcon({ iconType, hovered, id }: StackIconProps) {
  const reducedMotion = useReducedMotion();
  const gradId = `grad-${id}`;
  const stroke = hovered ? `url(#${gradId})` : '#f2f2f3';
  const dimStroke = hovered ? `url(#${gradId})` : 'rgba(242,242,243,0.45)';

  const anim = (hoverProps: TargetAndTransition): TargetAndTransition | undefined =>
    hovered && !reducedMotion ? hoverProps : undefined;

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="overflow-visible"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f8cff" />
          <stop offset="40%" stopColor="#8b5cf6" />
          <stop offset="75%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>

      {iconType === 'nextjs' && (
        <>
          <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth="1.5" />
          <motion.path
            d="M9 15V9l7.5 9.5"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={anim({ pathLength: [0.2, 1] })}
            transition={{ duration: 0.45 }}
          />
          <path d="M15 9v4" stroke={dimStroke} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}

      {iconType === 'react' && (
        <motion.g
          animate={anim({ rotate: 60 })}
          style={{ transformOrigin: '12px 12px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <circle cx="12" cy="12" r="2" fill={hovered ? `url(#${gradId})` : '#f2f2f3'} />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke={stroke} strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke={dimStroke} strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke={dimStroke} strokeWidth="1.4" transform="rotate(120 12 12)" />
        </motion.g>
      )}

      {iconType === 'typescript' && (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke={stroke} strokeWidth="1.5" />
          <motion.path
            d="M7.5 10h5M10 10v6.5"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            animate={anim({ y: [0, -1, 0] })}
            transition={{ duration: 0.4 }}
          />
          <path d="M16.5 12c-.8-.4-2-.3-2 .7 0 1 2.4.9 2.4 2 0 1-1.2 1.3-2.4.8" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}

      {iconType === 'tailwind' && (
        <motion.g
          animate={anim({ x: [0, 2, 0] })}
          transition={{ duration: 0.6 }}
        >
          <path d="M6 10c1-3 3.5-4 6-2.5 1.5.9 2.2 2 3.5 2.5 1.5.5 2.8-.2 3.5-1.5-1 3-3.5 4-6 2.5-1.5-.9-2.2-2-3.5-2.5C8 8 6.7 8.7 6 10Z" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M5 15.5c1-3 3.5-4 6-2.5 1.5.9 2.2 2 3.5 2.5 1.5.5 2.8-.2 3.5-1.5-1 3-3.5 4-6 2.5-1.5-.9-2.2-2-3.5-2.5-1.5-.5-2.8.2-3.5 1.5Z" stroke={dimStroke} strokeWidth="1.5" strokeLinejoin="round" />
        </motion.g>
      )}

      {iconType === 'gsap' && (
        <motion.path
          d="M3 14c3-7 6-7 9 0s6 7 9 0"
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinecap="round"
          animate={anim({ pathLength: [0.15, 1] })}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        />
      )}

      {iconType === 'scrolltrigger' && (
        <>
          <rect x="7" y="3" width="10" height="18" rx="5" stroke={stroke} strokeWidth="1.5" />
          <motion.circle
            cx="12"
            cy="9"
            r="1.8"
            fill={hovered ? `url(#${gradId})` : '#f2f2f3'}
            animate={anim({ cy: [8, 15, 8] })}
            transition={{ duration: 1.1, repeat: Infinity }}
          />
        </>
      )}

      {iconType === 'framer' && (
        <motion.path
          d="M4 17C8 7 15 17 20 6"
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinecap="round"
          animate={anim({ pathLength: [0.2, 1] })}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      )}

      {iconType === 'lenis' && (
        <motion.g
          animate={anim({ y: [-1.5, 1.5, -1.5] })}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          <path d="M4 9c4-3 12 3 16 0" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M4 15c4-3 12 3 16 0" stroke={dimStroke} strokeWidth="1.5" strokeLinecap="round" />
        </motion.g>
      )}

      {iconType === 'lottie' && (
        <>
          <circle cx="12" cy="12" r="8.5" stroke={dimStroke} strokeWidth="1.5" />
          <motion.path
            d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={anim({ rotate: 360 })}
            style={{ transformOrigin: '12px 12px' }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          />
        </>
      )}

      {iconType === 'rive' && (
        <motion.g
          animate={anim({ scale: [1, 1.12, 1] })}
          style={{ transformOrigin: '12px 12px' }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          <polygon points="8,6 18,12 8,18" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
        </motion.g>
      )}

      {iconType === 'aftereffects' && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="3" stroke={stroke} strokeWidth="1.5" />
          <motion.path
            d="M8 16l3.5-8 3.5 8M9 13.5h5"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={anim({ opacity: [0.5, 1] })}
            transition={{ duration: 0.4 }}
          />
        </>
      )}

      {(iconType === 'threejs' || iconType === 'r3f' || iconType === 'spline' || iconType === 'blender') && (
        <motion.g
          animate={anim({ rotate: 180 })}
          style={{ transformOrigin: '12px 12px' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" stroke={dimStroke} strokeWidth="1.4" />
        </motion.g>
      )}

      {iconType === 'figma' && (
        <motion.g
          animate={anim({ scale: [0.95, 1.04, 1] })}
          style={{ transformOrigin: '12px 12px' }}
          transition={{ duration: 0.45 }}
        >
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" stroke={stroke} strokeWidth="1.5" />
          <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" stroke={stroke} strokeWidth="1.5" />
          <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" stroke={stroke} strokeWidth="1.5" />
          <circle cx="15" cy="12" r="3" stroke={stroke} strokeWidth="1.5" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3Z" stroke={stroke} strokeWidth="1.5" />
        </motion.g>
      )}

      {(iconType === 'uiux' || iconType === 'designsystem') && (
        <motion.g
          animate={anim({ y: [0, -1.5, 0] })}
          transition={{ duration: 0.5 }}
        >
          <rect x="4" y="4" width="7" height="7" rx="1.5" stroke={stroke} strokeWidth="1.5" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" stroke={dimStroke} strokeWidth="1.5" />
          <rect x="4" y="13" width="16" height="7" rx="1.5" stroke={stroke} strokeWidth="1.5" />
        </motion.g>
      )}

      {(iconType === 'interaction' || iconType === 'prototyping' || iconType === 'graphic') && (
        <motion.g
          animate={anim({ scale: [1, 1.1, 1] })}
          style={{ transformOrigin: '12px 12px' }}
          transition={{ duration: 0.6 }}
        >
          <circle cx="12" cy="12" r="3.5" stroke={stroke} strokeWidth="1.5" />
          <circle cx="12" cy="12" r="8" stroke={dimStroke} strokeWidth="1.3" strokeDasharray="3 3" />
        </motion.g>
      )}

      {iconType === 'supabase' && (
        <motion.path
          d="M13 3L5 14h7l-1 7 8-11h-7l1-7Z"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
          animate={anim({ scale: [1, 1.1, 1] })}
          style={{ transformOrigin: '12px 12px' }}
          transition={{ duration: 0.5 }}
        />
      )}

      {(iconType === 'prisma' || iconType === 'postgresql') && (
        <>
          <ellipse cx="12" cy="6.5" rx="7" ry="2.6" stroke={stroke} strokeWidth="1.5" />
          <path d="M5 6.5v11c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-11" stroke={stroke} strokeWidth="1.5" />
          <path d="M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" stroke={dimStroke} strokeWidth="1.4" />
        </>
      )}

      {iconType === 'nodejs' && (
        <motion.path
          d="M12 3l7.5 4.3v8.4L12 20l-7.5-4.3V7.3L12 3Z"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
          animate={anim({ rotate: 30 })}
          style={{ transformOrigin: '12px 12px' }}
          transition={{ duration: 0.5 }}
        />
      )}

      {iconType === 'vercel' && (
        <motion.path
          d="M12 4.5L20.5 19H3.5L12 4.5Z"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
          animate={anim({ y: [0, -1.5, 0] })}
          transition={{ duration: 0.5 }}
        />
      )}
    </svg>
  );
}
