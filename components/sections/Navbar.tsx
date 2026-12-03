'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { NAV_LINKS } from '@/lib/data/nav';
import { DURATIONS, EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useLenisControl } from '@/components/animations/SmoothScrollProvider';
import { MegaMenu } from './MegaMenu';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  const reducedMotion = useReducedMotion();
  const { stop, start } = useLenisControl();

  useEffect(() => {
    if (menuOpen) {
      stop();
    } else {
      start();
    }
  }, [menuOpen, stop, start]);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        setScrolled(currentY > 80);
        if (currentY > 120 && currentY > lastY + 6 && !menuOpen) {
          setHidden(true);
          setMegaOpen(false);
        } else if (currentY < lastY - 6 || currentY <= 80) {
          setHidden(false);
        }
        lastY = currentY;
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? -96 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: DURATIONS.base, ease: EASINGS.entrance }}
        className="fixed inset-x-0 top-4 md:top-6 z-navbar flex justify-center px-4 pointer-events-none"
      >
        <div
          onMouseLeave={() => setMegaOpen(false)}
          className="relative pointer-events-auto w-full max-w-4xl"
        >
          <nav
            aria-label="Primary navigation"
            className={`flex w-full items-center justify-between rounded-pill border px-4 py-2.5 transition-colors duration-fast ${
              scrolled
                ? 'border-white/15 bg-surface/85 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
                : 'border-border bg-surface/65 backdrop-blur-md'
            }`}
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-pill px-2 py-1 text-sm font-medium tracking-tight text-text-primary hover:text-white transition-colors"
              aria-label="Cloud Stack Home"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 8.5L12 4.5L20 8.5L12 12.5L4 8.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M4 12.5L12 16.5L20 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
                <path d="M4 16.5L12 20.5L20 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
              </svg>
              <span className="font-sans font-semibold tracking-tight">Cloud Stack</span>
            </Link>

            {/* Desktop links */}
            <ul className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href || pathname.startsWith(`${link.href}/`);

                if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
                  <li
                    key={link.href}
                    onMouseEnter={() => {
                      if (link.hasMegaMenu) setMegaOpen(true);
                      else setMegaOpen(false);
                    }}
                  >
                    <Link
                      href={link.href}
                      aria-haspopup={link.hasMegaMenu ? 'true' : undefined}
                      aria-expanded={link.hasMegaMenu ? megaOpen : undefined}
                      className={`relative rounded-pill px-3.5 py-1.5 text-xs font-medium transition-colors duration-fast ${
                        isActive
                          ? 'text-white'
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-dot"
                          transition={EASINGS.spring}
                          className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-spectrum-cyan"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <Button
                href="/contact"
                size="sm"
                variant="primary"
                className="hidden sm:inline-flex"
              >
                Start a Project
              </Button>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="flex h-9 items-center gap-2 rounded-pill border border-border bg-raised px-3.5 text-xs font-medium text-text-primary hover:border-white/25 transition-colors duration-fast md:hidden"
              >
                <span>Menu</span>
              </button>
            </div>
          </nav>

          <MegaMenu open={megaOpen} onClose={() => setMegaOpen(false)} />
        </div>
      </motion.header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
