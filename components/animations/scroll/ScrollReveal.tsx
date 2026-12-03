'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { RevealText } from '@/components/animations/RevealText';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { DURATIONS, EASINGS } from '@/lib/tokens';

export type ScrollRevealType = 'lines' | 'words' | 'chars' | 'fade-up' | 'clip' | 'scale';

interface ScrollRevealProps {
  children?: React.ReactNode;
  text?: string;
  type?: ScrollRevealType;
  delay?: number;
  replay?: boolean;
  className?: string;
}

/**
 * Unified scroll reveal wrapper supporting text masking (lines/words/chars)
 * as well as block reveals (fade-up, clip, scale).
 */
export function ScrollReveal({
  children,
  text,
  type = 'fade-up',
  delay = 0,
  replay = false,
  className = '',
}: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();

  if (text && (type === 'lines' || type === 'words' || type === 'chars')) {
    return (
      <RevealText
        text={text}
        mode={type}
        delay={delay}
        stagger={0.06}
        className={className}
      />
    );
  }

  if (reducedMotion) {
    return <div className={className}>{children ?? text}</div>;
  }

  const variants = {
    'fade-up': {
      hidden: { opacity: 0, y: 24 },
      visible: { opacity: 1, y: 0 },
    },
    clip: {
      hidden: { opacity: 0, clipPath: 'inset(18% 0% 0% 0%)' },
      visible: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' },
    },
    scale: {
      hidden: { opacity: 0, scale: 0.96 },
      visible: { opacity: 1, scale: 1 },
    },
  } as const;

  const selected = variants[type === 'clip' || type === 'scale' ? type : 'fade-up'];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: !replay, amount: 0.15 }}
      variants={selected}
      transition={{ duration: DURATIONS.base, delay, ease: EASINGS.entrance }}
      className={className}
    >
      {children ?? text}
    </motion.div>
  );
}
