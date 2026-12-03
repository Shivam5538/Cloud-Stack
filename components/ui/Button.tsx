'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Magnetic } from './Magnetic';
import { EASINGS } from '@/lib/tokens';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  magnetic?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
  magnetic = false,
}: ButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }[size];

  const baseClasses =
    'group relative inline-flex items-center justify-center gap-2 rounded-pill font-medium tracking-tight transition-colors duration-fast ease-entrance select-none overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue disabled:opacity-40 disabled:pointer-events-none';

  const variantClasses = {
    primary:
      'bg-accent text-bg hover:text-bg active:scale-[0.98] shadow-[0_0_0_1px_rgba(255,255,255,0.12)]',
    secondary:
      'bg-surface text-text-primary border border-border hover:border-white/25 active:scale-[0.98]',
    ghost:
      'bg-transparent text-text-secondary hover:text-text-primary active:scale-[0.98]',
  }[variant];

  const content = (
    <>
      {/* Subtle spectrum glow on hover */}
      {variant !== 'ghost' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-base ease-entrance"
          style={{
            background:
              variant === 'primary'
                ? 'linear-gradient(135deg, rgba(79,140,255,0.22), rgba(139,92,246,0.22), rgba(34,211,238,0.22), rgba(236,72,153,0.22))'
                : 'radial-gradient(circle at 50% 50%, rgba(79,140,255,0.16), rgba(139,92,246,0.1), transparent 70%)',
          }}
        />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  const element = href ? (
    <Link
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
    >
      {content}
    </Link>
  ) : (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={EASINGS.spring}
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
    >
      {content}
    </motion.button>
  );

  if (!magnetic || disabled) return element;
  return <Magnetic>{element}</Magnetic>;
}
