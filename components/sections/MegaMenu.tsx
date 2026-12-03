'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICES_DATA } from '@/lib/data/services';
import { PROJECTS_DATA } from '@/lib/data/projects';
import { HoverRevealImage } from '@/components/ui/images/HoverRevealImage';
import { DURATIONS, EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface MegaMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MegaMenu({ open, onClose }: MegaMenuProps) {
  const featured = PROJECTS_DATA[0];
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <div className="hidden md:block absolute left-1/2 top-full w-[min(92vw,840px)] -translate-x-1/2 pt-3 z-50">
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.985 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: -6, scale: 0.985 }
            }
            transition={{ duration: DURATIONS.fast, ease: EASINGS.entrance }}
            onMouseLeave={onClose}
            className="relative overflow-hidden rounded-token-xl border border-white/15 bg-[#101012]/95 p-6 backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.75)]"
          >
            {/* Subtle top spectrum hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4f8cff]/50 to-transparent"
            />

            <div className="grid grid-cols-12 gap-6">
              {/* 2-Column Services Grid */}
              <div className="col-span-8 grid grid-cols-2 gap-1.5">
                {SERVICES_DATA.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onClick={onClose}
                    className="group rounded-token-md border border-transparent p-3 transition-colors duration-200 hover:border-white/[0.08] hover:bg-[#16161a]"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-[#22d3ee]">
                        {service.number}
                      </span>
                      <span className="font-sans text-xs font-medium text-[#f2f2f3] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white">
                        {service.title}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#8b8b93] line-clamp-1">
                      {service.shortDesc}
                    </p>
                  </Link>
                ))}
              </div>

              {/* Featured Case Study Card */}
              <Link
                href={`/work/${featured.slug}`}
                onClick={onClose}
                className="group col-span-4 flex flex-col justify-between rounded-token-lg border border-white/[0.08] bg-[#08080a] p-4 transition-colors duration-200 hover:border-white/20"
              >
                <div className="space-y-3">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#8b8b93]">
                    Featured Work
                  </span>
                  <HoverRevealImage
                    asset={featured.image}
                    aspectClass="aspect-[16/10]"
                    sizes="240px"
                  />
                  <div className="font-sans text-sm font-medium text-[#f2f2f3] group-hover:text-white">
                    {featured.title}
                  </div>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-[#22d3ee] transition-transform duration-200 group-hover:translate-x-0.5">
                  View Case Study →
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
