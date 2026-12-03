'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS, STUDIO_INFO } from '@/lib/data/nav';
import { SERVICES_DATA } from '@/lib/data/services';
import { EASINGS } from '@/lib/tokens';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  reducedMotion: boolean;
}

export function MobileMenu({ open, onClose, reducedMotion }: MobileMenuProps) {
  const [servicesExpanded, setServicesExpanded] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.35, ease: EASINGS.entrance }}
          className="fixed inset-0 z-menu-overlay flex flex-col justify-between overflow-y-auto bg-bg/95 backdrop-blur-2xl px-6 py-6 md:py-8 md:px-16"
        >
          {/* Top Bar */}
          <div className="container-main flex items-center justify-between">
            <Link
              href="/"
              onClick={onClose}
              className="text-sm font-semibold tracking-tight text-white"
            >
              Cloud Stack
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 items-center gap-2 rounded-pill border border-white/25 bg-surface px-4 text-xs font-medium text-white hover:border-white/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue"
            >
              <span>Close</span>
              <span aria-hidden="true" className="text-sm leading-none">
                ✕
              </span>
            </button>
          </div>

          {/* Links */}
          <div className="container-main my-auto py-10">
            <ul className="space-y-4">
              {NAV_LINKS.map((link, idx) => (
                <li key={link.href}>
                  {link.hasMegaMenu ? (
                    <div className="space-y-3">
                      <button
                        type="button"
                        aria-expanded={servicesExpanded}
                        onClick={() => setServicesExpanded((p) => !p)}
                        className="flex items-center gap-4 text-left"
                      >
                        <span className="font-mono text-xs text-text-secondary">
                          0{idx + 1}
                        </span>
                        <span className="font-sans text-3xl md:text-5xl font-medium tracking-tight text-white">
                          {link.label}
                        </span>
                        <span className="font-mono text-sm text-text-secondary">
                          {servicesExpanded ? '−' : '+'}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {servicesExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-8 grid grid-cols-1 sm:grid-cols-2 gap-2"
                          >
                            {SERVICES_DATA.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                onClick={onClose}
                                className="py-1 font-mono text-xs text-text-secondary hover:text-white"
                              >
                                {s.number} · {s.title}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="group inline-flex items-baseline gap-4 py-1"
                    >
                      <span className="font-mono text-xs text-text-secondary">
                        0{idx + 1}
                      </span>
                      <span className="font-sans text-3xl md:text-5xl font-medium tracking-tight text-text-primary group-hover:text-white">
                        {link.label}
                      </span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Contact Info */}
          <div className="container-main flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-border pt-6 text-xs text-text-secondary">
            <div className="font-mono">{STUDIO_INFO.email}</div>
            <div className="flex items-center gap-6">
              {STUDIO_INFO.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-text-primary transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
