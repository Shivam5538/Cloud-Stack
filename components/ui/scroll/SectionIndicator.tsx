'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { SCROLL_SECTIONS } from '@/lib/scroll-config';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useLenisControl } from '@/components/animations/SmoothScrollProvider';

/**
 * Fixed right-side desktop section indicator.
 * Active item expands to show section name; clicking scrolls smoothly.
 */
export function SectionIndicator() {
  const pathname = usePathname();
  const { activeIndex } = useActiveSection();
  const { scrollTo } = useLenisControl();

  if (pathname !== '/') return null;

  return (
    <nav
      aria-label="Section progress"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2"
    >
      {SCROLL_SECTIONS.map((sec, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollTo(`#${sec.id}`)}
            aria-label={`Jump to ${sec.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group flex items-center gap-2 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue rounded"
          >
            <span
              className={`font-mono text-[9px] uppercase tracking-widest transition-all duration-fast ${
                isActive
                  ? 'opacity-100 text-white translate-x-0'
                  : 'opacity-0 translate-x-2 text-text-secondary group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-fast ${
                isActive
                  ? 'h-2 w-5 bg-white'
                  : 'h-1.5 w-1.5 bg-white/25 group-hover:bg-white/60'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
