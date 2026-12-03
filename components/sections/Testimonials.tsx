'use client';

import React, { useEffect, useRef, useState } from 'react';
import { TESTIMONIALS, TestimonialItem } from '@/lib/data';
import { ensureGsapRegistered } from '@/lib/gsap';
import { useInView } from '@/hooks/useInView';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { RevealText } from '@/components/animations/RevealText';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';
import { AvatarRing } from '@/components/ui/images/AvatarRing';
import { IMAGES, ImageAsset } from '@/lib/images';

interface EnrichedTestimonial extends TestimonialItem {
  initials: string;
  project: string;
  outcome: string;
  avatar: ImageAsset;
}

const ENRICHED_TESTIMONIALS: EnrichedTestimonial[] = [
  {
    ...TESTIMONIALS[0],
    initials: 'ER',
    project: 'College Website',
    outcome: '+42% Inquiries',
    avatar: IMAGES.avatarElena,
  },
  {
    ...TESTIMONIALS[1],
    initials: 'MC',
    project: 'SaaS Dashboard',
    outcome: '2m 40s Onboarding',
    avatar: IMAGES.avatarMarcus,
  },
  {
    ...TESTIMONIALS[2],
    initials: 'ST',
    project: 'E-commerce Store',
    outcome: '+28% Checkout',
    avatar: IMAGES.avatarSora,
  },
  {
    ...TESTIMONIALS[3],
    initials: 'JV',
    project: 'School Portal',
    outcome: '2,400+ Users',
    avatar: IMAGES.avatarJulian,
  },
];

function TestimonialCard({
  item,
  onHover,
}: {
  item: EnrichedTestimonial;
  onHover: (item: EnrichedTestimonial) => void;
}) {
  return (
    <div onMouseEnter={() => onHover(item)}>
      <SpectrumReveal
        asBorder
        radius={260}
        intensity={0.14}
        className="rounded-token-xl border border-border bg-surface p-6 transition-transform duration-fast hover:-translate-y-0.5"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span aria-label="5 stars" className="text-[11px] tracking-widest text-white">
              ★★★★★
            </span>
            <span className="rounded-pill border border-border bg-raised px-2.5 py-0.5 font-mono text-[10px] text-text-secondary">
              {item.outcome}
            </span>
          </div>

          <p className="font-sans text-sm md:text-[15px] leading-relaxed text-text-primary">
            &ldquo;{item.quote}&rdquo;
          </p>

          <div className="flex items-center gap-3 border-t border-border pt-4">
            <AvatarRing asset={item.avatar} active size={38} />
            <div className="min-w-0">
              <div className="truncate font-sans text-sm font-medium text-white">
                {item.author}
              </div>
              <div className="truncate font-mono text-[11px] text-text-secondary">
                {item.role} · {item.company}
              </div>
            </div>
          </div>
        </div>
      </SpectrumReveal>
    </div>
  );
}

function VerticalColumn({
  items,
  direction = 'up',
  duration = 28,
  inView,
  paused,
  reducedMotion,
  onHoverItem,
}: {
  items: EnrichedTestimonial[];
  direction?: 'up' | 'down';
  duration?: number;
  inView: boolean;
  paused: boolean;
  reducedMotion: boolean;
  onHoverItem: (item: EnrichedTestimonial) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (reducedMotion || !trackRef.current) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.fromTo(
        trackRef.current,
        { yPercent: direction === 'up' ? 0 : -50 },
        {
          yPercent: direction === 'up' ? -50 : 0,
          repeat: -1,
          duration,
          ease: 'none',
          force3D: true,
        }
      );
    }, trackRef);

    return () => ctx.revert();
  }, [direction, duration, reducedMotion]);

  useEffect(() => {
    if (!tweenRef.current) return;
    if (inView && !paused) {
      tweenRef.current.play();
    } else {
      tweenRef.current.pause();
    }
  }, [inView, paused]);

  if (reducedMotion) {
    return (
      <div className="space-y-4">
        {items.map((item) => (
          <TestimonialCard key={item.author} item={item} onHover={onHoverItem} />
        ))}
      </div>
    );
  }

  return (
    <div ref={trackRef} className="flex flex-col will-change-transform">
      {[0, 1].map((dup) => (
        <div key={dup} className="flex flex-col gap-4 pb-4">
          {items.map((item) => (
            <TestimonialCard
              key={`${dup}-${item.author}`}
              item={item}
              onHover={onHoverItem}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export function Testimonials() {
  const { ref: sectionRef, inView } = useInView(0.05);
  const [paused, setPaused] = useState(false);
  const [featured, setFeatured] = useState<EnrichedTestimonial>(ENRICHED_TESTIMONIALS[0]);
  const reducedMotion = useReducedMotion();

  const col1 = [ENRICHED_TESTIMONIALS[0], ENRICHED_TESTIMONIALS[2]];
  const col2 = [ENRICHED_TESTIMONIALS[1], ENRICHED_TESTIMONIALS[3]];

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      id="testimonials"
      className="py-24 md:py-32 border-t border-border bg-bg overflow-hidden"
    >
      <div className="container-main grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left 5 Cols: Editorial Header + Rating Summary */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-spectrum-blue" />
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                (06) Testimonials
              </span>
            </div>
            <RevealText
              as="h2"
              text="Trusted by teams who care about craft."
              mode="words"
              className="text-display-section font-semibold text-text-primary"
            />
            <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-md">
              Real feedback from founders, directors, and product teams we&apos;ve partnered with.
            </p>
          </div>

          {/* Summary Badge */}
          <div className="rounded-token-xl border border-border bg-surface p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm tracking-widest text-white">★★★★★</span>
                <span className="font-mono text-xs text-white font-semibold">5.0</span>
              </div>
              <span className="font-mono text-[11px] text-text-secondary">
                42 Happy Clients
              </span>
            </div>

            <div className="border-t border-border pt-4 space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-spectrum-cyan">
                {featured.project} · {featured.outcome}
              </div>
              <div className="font-sans text-sm font-medium text-white">
                {featured.author} — {featured.company}
              </div>
              <p className="text-xs text-text-secondary">
                Hover the live stream to pause and inspect any story.
              </p>
            </div>
          </div>
        </div>

        {/* Right 7 Cols: Live Counter-Scrolling Dual Testimonial Stream */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="lg:col-span-7 relative h-[520px] sm:h-[580px] overflow-hidden"
        >
          {/* Top & Bottom Soft Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-16 bg-gradient-to-b from-bg to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-bg to-transparent"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
            <VerticalColumn
              items={col1}
              direction="up"
              duration={26}
              inView={inView}
              paused={paused}
              reducedMotion={reducedMotion}
              onHoverItem={setFeatured}
            />
            <div className="hidden sm:block">
              <VerticalColumn
                items={col2}
                direction="down"
                duration={30}
                inView={inView}
                paused={paused}
                reducedMotion={reducedMotion}
                onHoverItem={setFeatured}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
