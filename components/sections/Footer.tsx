'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { DARK_BLUR_DATA_URL, IMAGES } from '@/lib/images';
import { FOOTER_COLUMNS, STUDIO_INFO } from '@/lib/data/nav';

export function Footer() {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);
  const [localTime, setLocalTime] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime('');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wordmarkRef.current) return;
    const rect = wordmarkRef.current.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="border-t border-border bg-bg pt-20 pb-10">
      <div className="container-main space-y-16">
        {/* Top Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <div className="font-sans text-lg font-semibold tracking-tight text-text-primary">
              {STUDIO_INFO.name}
            </div>
            <p className="max-w-xs text-sm text-text-secondary leading-relaxed">
              Designing and engineering fast, modern, animated websites and web applications.
            </p>

            {/* Frontend-only Newsletter */}
            <form onSubmit={handleNewsletter} className="max-w-xs space-y-2">
              <label htmlFor="footer-newsletter" className="block font-mono text-[10px] uppercase tracking-widest text-text-secondary">
                Insights Newsletter
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-pill border border-border bg-surface px-3.5 py-2 text-xs text-text-primary placeholder:text-text-secondary/60 focus:border-white/35 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-pill bg-white px-4 py-2 font-mono text-xs font-medium text-bg hover:bg-white/90 transition-colors"
                >
                  {subscribed ? 'Joined ✓' : 'Join'}
                </button>
              </div>
            </form>
          </div>

          {/* 4 Navigation Columns */}
          {[
            { title: 'Company', links: FOOTER_COLUMNS.company },
            { title: 'Services', links: FOOTER_COLUMNS.services },
            { title: 'Work', links: FOOTER_COLUMNS.work },
            { title: 'Legal', links: FOOTER_COLUMNS.legal },
          ].map((col) => (
            <div key={col.title} className="lg:col-span-2 space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-widest text-text-secondary">
                {col.title}
              </div>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs text-text-secondary hover:text-text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Interactive Spectrum Wordmark */}
        <div
          ref={wordmarkRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative select-none overflow-hidden border-y border-border py-6 md:py-10"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.06]">
            <Image
              src={IMAGES.footerTexture.src}
              alt=""
              fill
              sizes="100vw"
              placeholder="blur"
              blurDataURL={DARK_BLUR_DATA_URL}
              className="object-cover"
            />
          </div>
          <div
            className="relative z-10 font-sans font-bold tracking-[-0.045em] leading-[0.88] text-center uppercase whitespace-nowrap transition-colors duration-base"
            style={{
              fontSize: 'clamp(3rem, 13.5vw, 11.5rem)',
              backgroundImage: hovered
                ? `radial-gradient(circle 280px at ${coords.x}% ${coords.y}%, #4f8cff 0%, #8b5cf6 35%, #22d3ee 65%, #ec4899 90%, rgba(255,255,255,0.12) 100%)`
                : 'linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            CLOUD STACK
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-text-secondary">
          <div>© {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-6">
            <span>{STUDIO_INFO.address}</span>
            <a href={`mailto:${STUDIO_INFO.email}`} className="hover:text-white">
              {STUDIO_INFO.email}
            </a>
            {localTime && <span className="tabular-nums">Local {localTime}</span>}
          </div>
        </div>
      </div>
    </footer>
  );
}
