'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DURATIONS, EASINGS } from '@/lib/tokens';

export interface SelectOption {
  value: string;
  label: string;
  meta?: string;
}

interface AnimatedSelectProps {
  label: string;
  options: readonly SelectOption[];
  value: string;
  onChange: (value: string) => void;
  searchable?: boolean;
  disabled?: boolean;
  error?: string;
}

export function AnimatedSelect({
  label,
  options,
  value,
  onChange,
  searchable = false,
  disabled = false,
  error,
}: AnimatedSelectProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);
  const filtered = searchable
    ? options.filter((o) =>
        o.label.toLowerCase().includes(query.toLowerCase())
      )
    : options;

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((o) => !o)}
        className={`relative flex h-[56px] w-full items-center justify-between rounded-[14px] border px-4 text-left transition-colors ${
          error
            ? 'border-[#ec4899]/70 bg-[#0c0c0f]'
            : open
            ? 'border-[#4f8cff] bg-[#0c0c0f]'
            : 'border-white/[0.1] bg-[#0c0c0f] hover:border-white/20'
        } ${disabled ? 'cursor-not-allowed opacity-65' : ''}`}
      >
        <div className="min-w-0 flex-1">
          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            {label}
          </span>
          <span className="block truncate text-sm text-[#f2f2f3]">
            {selected ? selected.label : 'Select...'}
          </span>
        </div>
        <span
          aria-hidden="true"
          className={`ml-2 text-xs text-[#8b8b93] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        >
          ▾
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: DURATIONS.fast, ease: EASINGS.entrance }}
            className="absolute left-0 right-0 top-[62px] z-40 overflow-hidden rounded-[14px] border border-white/15 bg-[#121216] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          >
            {searchable && (
              <div className="p-1.5">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search..."
                  autoFocus
                  className="w-full rounded-lg border border-white/[0.08] bg-[#08080a] px-3 py-1.5 text-xs text-[#f2f2f3] placeholder:text-[#8b8b93] focus:border-[#4f8cff] focus:outline-none"
                />
              </div>
            )}
            <ul role="listbox" className="max-h-52 overflow-y-auto py-1">
              {filtered.length === 0 ? (
                <li className="px-3 py-2 text-xs text-[#8b8b93]">
                  No matches found.
                </li>
              ) : (
                filtered.map((opt) => {
                  const isSelected = opt.value === value;
                  return (
                    <li key={opt.value}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          onChange(opt.value);
                          setOpen(false);
                          setQuery('');
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                          isSelected
                            ? 'bg-[#4f8cff]/15 text-white'
                            : 'text-[#8b8b93] hover:bg-white/[0.05] hover:text-[#f2f2f3]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {opt.meta && (
                          <span className="font-mono text-[10px] text-[#8b8b93]">
                            {opt.meta}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-1.5 min-h-[18px] px-1">
        {error && <p className="text-xs text-[#ec4899]">{error}</p>}
      </div>
    </div>
  );
}
