'use client';

import React, { useId, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface FloatingInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'email' | 'tel' | 'url';
  hint?: string;
  error?: string;
  valid?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  onFocusField?: () => void;
  onBlurField?: () => void;
  className?: string;
}

export function FloatingInput({
  label,
  value,
  onChange,
  type = 'text',
  hint,
  error,
  valid = false,
  disabled = false,
  autoFocus = false,
  onFocusField,
  onBlurField,
  className = '',
}: FloatingInputProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const [focused, setFocused] = useState(false);
  const prefersReduced = useReducedMotion();

  const isFloated = focused || value.length > 0;

  return (
    <div className={`w-full ${className}`}>
      <motion.div
        animate={
          error && !prefersReduced
            ? { x: [0, -5, 5, -3, 3, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.35 }}
        className="relative rounded-[14px] p-[1px]"
      >
        {/* Border layer */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-[14px] transition-opacity duration-300 ${
            error
              ? 'bg-[#ec4899]/70 opacity-100'
              : focused
              ? 'bg-gradient-to-r from-[#4f8cff] via-[#8b5cf6] to-[#22d3ee] opacity-100'
              : 'bg-white/[0.1] opacity-100'
          }`}
        />

        {/* Soft focus glow */}
        {focused && !error && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-[16px] bg-[#4f8cff]/15 blur-md"
          />
        )}

        <div
          className={`relative flex h-[56px] items-center rounded-[13px] bg-[#0c0c0f] px-4 ${
            disabled ? 'opacity-60' : ''
          }`}
        >
          <input
            id={id}
            type={type}
            value={value}
            disabled={disabled}
            autoFocus={autoFocus}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => {
              setFocused(true);
              onFocusField?.();
            }}
            onBlur={() => {
              setFocused(false);
              onBlurField?.();
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={
              [hint ? hintId : '', error ? errorId : ''].filter(Boolean).join(' ') ||
              undefined
            }
            className="peer w-full bg-transparent pt-3.5 text-sm text-[#f2f2f3] focus:outline-none disabled:cursor-not-allowed"
          />
          <label
            htmlFor={id}
            className={`pointer-events-none absolute left-4 transition-all duration-200 ${
              isFloated
                ? 'top-2 font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]'
                : 'top-1/2 -translate-y-1/2 text-sm text-[#8b8b93]'
            } ${focused && !error ? 'text-[#4f8cff]' : ''}`}
          >
            {label}
          </label>

          {/* Animated valid tick */}
          <AnimatePresence>
            {valid && !error && (
              <motion.span
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                className="ml-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22d3ee]/15 text-[#22d3ee]"
                aria-hidden="true"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3.5 8.5L6.5 11.5L12.5 4.5" />
                </svg>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Reserved space for hint / error (prevents layout jump) */}
      <div className="mt-1.5 min-h-[18px] px-1">
        {error ? (
          <p
            id={errorId}
            role="alert"
            className="flex items-center gap-1.5 text-xs text-[#ec4899]"
          >
            <span aria-hidden="true">!</span>
            {error}
          </p>
        ) : focused && hint ? (
          <p id={hintId} className="font-mono text-[11px] text-[#8b8b93]">
            {hint}
          </p>
        ) : null}
      </div>
    </div>
  );
}
