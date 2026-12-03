'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { RevealText } from '@/components/animations/RevealText';
import { ParallaxImage } from '@/components/ui/images/ParallaxImage';
import { IMAGES } from '@/lib/images';
import { SITE_CONFIG } from '@/lib/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { DURATIONS, EASINGS } from '@/lib/tokens';

const SERVICE_OPTIONS = [
  'Custom Website',
  'Web App',
  'UI/UX Design',
  'Motion & 3D',
  'E-commerce',
  'Performance & SEO',
];

const TIMELINE_OPTIONS = ['ASAP (2–4 wks)', '1–2 Months', '3+ Months', 'Flexible'];
const BUDGET_RANGES = ['< $10k', '$10k–$25k', '$25k–$50k', '$50k+'];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const MESSAGE_PLACEHOLDERS = [
  'Tell us about your project goals, key pages or features...',
  'e.g. We need a fast Next.js flagship site with smooth GSAP motion...',
  'e.g. Redesigning our SaaS dashboard for 60fps speed and clarity...',
];

export function Contact() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(['Custom Website']);
  const [timeline, setTimeline] = useState('1–2 Months');
  const [budget, setBudget] = useState('$10k–$25k');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [typingField, setTypingField] = useState<string | null>(null);
  const [typedPlaceholder, setTypedPlaceholder] = useState('');
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotion = useReducedMotion();

  const markTyping = (field: string) => {
    setTypingField(field);
    if (typingTimer.current) clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => setTypingField(null), 650);
  };

  // Smooth looping placeholder typewriter for Project Overview when empty
  useEffect(() => {
    if (reducedMotion || message.length > 0) {
      setTypedPlaceholder(MESSAGE_PLACEHOLDERS[0]);
      return;
    }

    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const phrase = MESSAGE_PLACEHOLDERS[phraseIdx];
      if (!deleting) {
        charIdx++;
        setTypedPlaceholder(phrase.slice(0, charIdx));
        if (charIdx >= phrase.length) {
          deleting = true;
          timeoutId = setTimeout(tick, 1800);
          return;
        }
        timeoutId = setTimeout(tick, 32);
      } else {
        charIdx--;
        setTypedPlaceholder(phrase.slice(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % MESSAGE_PLACEHOLDERS.length;
          timeoutId = setTimeout(tick, 350);
          return;
        }
        timeoutId = setTimeout(tick, 18);
      }
    };

    timeoutId = setTimeout(tick, 400);
    return () => clearTimeout(timeoutId);
  }, [message.length, reducedMotion]);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.length > 1
          ? prev.filter((s) => s !== service)
          : prev
        : [...prev, service]
    );
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please share a few details (min 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim() || undefined,
          projectType: selectedServices.join(', ') || 'Custom Website',
          budgetRange: budget,
          message: message.trim(),
          sourcePage:
            typeof window !== 'undefined' ? window.location.pathname : '/',
        }),
      });

      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setErrors({ message: err.error || 'Failed to send enquiry.' });
        return;
      }

      setSubmitted(true);
    } catch {
      setErrors({ message: 'Network error. Please try again.' });
    }
  };

  const resetForm = () => {
    setName('');
    setCompany('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <section id="contact" className="py-24 md:py-36 border-t border-border bg-bg">
      <div className="container-main grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left CTA + Studio Direct */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: DURATIONS.base, ease: EASINGS.entrance }}
          className="lg:col-span-5 lg:sticky lg:top-28 space-y-8"
        >
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <motion.span
                animate={reducedMotion ? undefined : { opacity: [1, 0.35, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-emerald-400"
              />
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                (09) Contact · Available for New Projects
              </span>
            </div>

            <RevealText
              as="h2"
              text="Let’s build something fast and beautiful."
              mode="words"
              className="text-display-cta font-semibold text-text-primary"
            />

            <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-md">
              Share your goals, timeline, and scope. Our engineering leads respond within one business day.
            </p>
          </div>

          <div className="rounded-token-xl border border-border bg-surface p-5 space-y-4 max-w-md">
            <div className="flex items-center justify-between font-mono text-[11px] text-text-secondary">
              <span>Direct Email</span>
              <span>Replies &lt; 24h</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-sans text-sm md:text-base font-medium text-white hover:underline underline-offset-4 truncate"
              >
                {SITE_CONFIG.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="shrink-0 rounded-pill border border-border bg-raised px-3.5 py-1.5 font-mono text-[11px] text-text-primary hover:border-white/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue"
              >
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="hidden lg:block max-w-md">
            <ParallaxImage
              asset={IMAGES.contactVisual}
              aspectClass="aspect-[16/10]"
              speed={16}
              sizes="(max-width: 1024px) 100vw, 420px"
            />
          </div>
        </motion.div>

        {/* Right Clean Studio Brief Form */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: DURATIONS.base, delay: 0.1, ease: EASINGS.entrance }}
          className="lg:col-span-7"
        >
          <div className="rounded-token-xl border border-border bg-surface p-6 sm:p-8 md:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: DURATIONS.base, ease: EASINGS.entrance }}
                  className="flex flex-col items-start gap-6 py-8"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-400/10">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <motion.path
                        d="M5 13l4 4L19 7"
                        stroke="#10b981"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, ease: EASINGS.entrance }}
                      />
                    </svg>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-sans text-2xl md:text-3xl font-semibold text-white">
                      Brief received.
                    </h3>
                    <p className="text-sm md:text-base text-text-secondary max-w-md leading-relaxed">
                      Thanks, <span className="text-white">{name}</span>
                      {company ? ` (${company})` : ''}. This is a frontend-only preview—your brief validated cleanly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full rounded-token-lg border border-border bg-[#0b0b0e] p-4 font-mono text-xs">
                    <div>
                      <div className="text-text-secondary text-[10px] uppercase">Services</div>
                      <div className="text-white mt-0.5 truncate">
                        {selectedServices.join(', ')}
                      </div>
                    </div>
                    <div>
                      <div className="text-text-secondary text-[10px] uppercase">Timeline</div>
                      <div className="text-white mt-0.5">{timeline}</div>
                    </div>
                    <div>
                      <div className="text-text-secondary text-[10px] uppercase">Budget</div>
                      <div className="text-white mt-0.5">{budget}</div>
                    </div>
                  </div>

                  <Button variant="secondary" onClick={resetForm}>
                    Send Another Brief
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  {/* 01 · About You */}
                  <div className="space-y-5">
                    <div className="font-mono text-[11px] uppercase tracking-widest text-text-secondary">
                      01 · About You
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-name"
                          className="block font-sans text-xs font-medium text-text-primary"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            markTyping('name');
                            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                          }}
                          placeholder="Alex Rivera"
                          className={`w-full rounded-token-md border bg-[#0b0b0e] px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 transition-all duration-200 focus:outline-none ${
                            errors.name
                              ? 'border-spectrum-magenta'
                              : typingField === 'name'
                                ? 'border-spectrum-blue shadow-[0_0_20px_rgba(79,140,255,0.16)]'
                                : 'border-white/10 focus:border-white/40'
                          }`}
                        />
                        {errors.name && (
                          <p className="font-mono text-[11px] text-spectrum-magenta">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="contact-company"
                          className="block font-sans text-xs font-medium text-text-primary"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Acme Labs (Optional)"
                          className="w-full rounded-token-md border border-white/10 bg-[#0b0b0e] px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-white/40 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block font-sans text-xs font-medium text-text-primary"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          markTyping('email');
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="alex@acmelabs.com"
                        className={`w-full rounded-token-md border bg-[#0b0b0e] px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 transition-all duration-200 focus:outline-none ${
                          errors.email
                            ? 'border-spectrum-magenta'
                            : typingField === 'email'
                              ? 'border-spectrum-blue shadow-[0_0_20px_rgba(79,140,255,0.16)]'
                              : 'border-white/10 focus:border-white/40'
                        }`}
                      />
                      {errors.email && (
                        <p className="font-mono text-[11px] text-spectrum-magenta">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 02 · Scope & Timeline */}
                  <div className="space-y-5 border-t border-border pt-7">
                    <div className="font-mono text-[11px] uppercase tracking-widest text-text-secondary">
                      02 · Scope &amp; Timeline
                    </div>

                    {/* Multi-select Services */}
                    <div className="space-y-2.5">
                      <span className="block font-sans text-xs font-medium text-text-primary">
                        What are we building? (Select one or more)
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {SERVICE_OPTIONS.map((service) => {
                          const active = selectedServices.includes(service);
                          return (
                            <button
                              key={service}
                              type="button"
                              onClick={() => toggleService(service)}
                              className={`rounded-pill border px-3.5 py-1.5 text-xs font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue ${
                                active
                                  ? 'border-white bg-white text-bg'
                                  : 'border-border bg-[#0b0b0e] text-text-secondary hover:border-white/25 hover:text-text-primary'
                              }`}
                            >
                              {service}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Timeline & Budget */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2.5">
                        <span className="block font-sans text-xs font-medium text-text-primary">
                          Target Timeline
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {TIMELINE_OPTIONS.map((opt) => {
                            const active = timeline === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setTimeline(opt)}
                                className={`rounded-pill border px-3 py-1.5 font-mono text-[11px] transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue ${
                                  active
                                    ? 'border-white bg-white text-bg font-medium'
                                    : 'border-border bg-[#0b0b0e] text-text-secondary hover:border-white/25 hover:text-text-primary'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <span className="block font-sans text-xs font-medium text-text-primary">
                          Estimated Budget
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {BUDGET_RANGES.map((range) => {
                            const active = budget === range;
                            return (
                              <button
                                key={range}
                                type="button"
                                onClick={() => setBudget(range)}
                                className={`rounded-pill border px-3 py-1.5 font-mono text-[11px] transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue ${
                                  active
                                    ? 'border-white bg-white text-bg font-medium'
                                    : 'border-border bg-[#0b0b0e] text-text-secondary hover:border-white/25 hover:text-text-primary'
                                }`}
                              >
                                {range}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 03 · Project Details */}
                  <div className="space-y-3 border-t border-border pt-7">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="contact-message"
                        className="font-mono text-[11px] uppercase tracking-widest text-text-secondary"
                      >
                        03 · Project Overview *
                      </label>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        markTyping('message');
                        if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder={typedPlaceholder}
                      className={`w-full resize-none rounded-token-md border bg-[#0b0b0e] px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 transition-all duration-200 focus:outline-none ${
                        errors.message
                          ? 'border-spectrum-magenta'
                          : typingField === 'message'
                            ? 'border-spectrum-blue shadow-[0_0_20px_rgba(79,140,255,0.16)]'
                            : 'border-white/10 focus:border-white/40'
                      }`}
                    />
                    {errors.message && (
                      <p className="font-mono text-[11px] text-spectrum-magenta">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="font-mono text-[11px] text-text-secondary">
                      NDA-friendly · Direct to our senior team
                    </span>
                    <Button type="submit" variant="primary" size="lg">
                      Send Project Brief
                      <span aria-hidden="true">→</span>
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
