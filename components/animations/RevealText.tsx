'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DURATIONS, EASINGS } from '@/lib/tokens';
import { ANIMATION_CONFIG } from '@/lib/animation-config';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useSiteReady } from '@/hooks/useSiteReady';

interface RevealTextProps {
  text: string;
  mode?: 'lines' | 'words' | 'chars';
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
}

/**
 * Reusable masked staggered text reveal for lines, words, or characters.
 * Animates only transform and opacity at 60fps.
 */
export function RevealText({
  text,
  mode = 'words',
  className = '',
  delay = 0,
  stagger = DURATIONS.stagger,
  immediate = false,
  as: Tag = 'div',
}: RevealTextProps) {
  const reducedMotion = useReducedMotion();
  const { ready } = useSiteReady();

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const tokens =
    mode === 'lines'
      ? text.split('\n')
      : mode === 'chars'
        ? Array.from(text)
        : text.split(' ');

  const containerProps = immediate
    ? { initial: 'hidden', animate: ready ? 'visible' : 'hidden' }
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: ANIMATION_CONFIG.viewport.default,
      };

  return (
    <Tag className={className}>
      <motion.span
        {...containerProps}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: stagger,
              delayChildren: delay,
            },
          },
        }}
        className={mode === 'lines' ? 'block' : 'inline'}
      >
        {tokens.map((token, idx) => (
          <span
            key={`${token}-${idx}`}
            className={`inline-block overflow-hidden align-bottom ${
              mode === 'lines' ? 'block' : ''
            }`}
          >
            <motion.span
              variants={{
                hidden: { y: '108%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: {
                    duration: DURATIONS.base,
                    ease: EASINGS.entrance,
                  },
                },
              }}
              className="inline-block will-change-transform"
            >
              {token === ' ' ? '\u00A0' : token}
              {mode === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
