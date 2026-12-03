'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { FileDropzone } from '@/components/shared/FileDropzone';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface JobApplyFormProps {
  roleTitle: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  portfolio: string;
  experience: string;
  coverNote: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  portfolio?: string;
  coverNote?: string;
  file?: string;
}

export function JobApplyForm({ roleTitle }: JobApplyFormProps) {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    portfolio: '',
    experience: '3-5 years',
    coverNote: '',
  });
  const [fileName, setFileName] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!form.email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (
      form.portfolio.trim() &&
      !/^https?:\/\/.+/i.test(form.portfolio.trim())
    ) {
      next.portfolio = 'Please include https:// or http:// in your URL.';
    }
    if (!fileName) {
      next.file = 'Please attach your resume or CV.';
    }
    if (!form.coverNote.trim() || form.coverNote.trim().length < 20) {
      next.coverNote = 'Please share a brief note (at least 20 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const inputBase =
    'w-full rounded-xl border border-white/[0.08] bg-[#08080a] px-4 py-3 text-sm text-[#f2f2f3] placeholder:text-[#8b8b93]/60 transition-colors focus:border-[#4f8cff]/60 focus:outline-none focus:ring-1 focus:ring-[#4f8cff]/30';

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-white/[0.08] bg-[#101012] p-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#22d3ee]/30 bg-[#22d3ee]/10 text-[#22d3ee]">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-[#f2f2f3]">
            Application Received
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#8b8b93]">
            Thank you, {form.name}. Your application for{' '}
            <span className="text-[#f2f2f3]">{roleTitle}</span> has been
            validated (frontend preview — no backend submission).
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm({
                name: '',
                email: '',
                phone: '',
                portfolio: '',
                experience: '3-5 years',
                coverNote: '',
              });
              setFileName(null);
            }}
            className="mt-6 text-xs font-mono uppercase tracking-wider text-[#4f8cff] hover:underline"
          >
            Submit another application
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          noValidate
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-5 rounded-2xl border border-white/[0.08] bg-[#101012] p-6 sm:p-8"
        >
          <div>
            <label
              htmlFor="apply-name"
              className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#8b8b93]"
            >
              Full Name *
            </label>
            <input
              id="apply-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Aarav Mehta"
              className={inputBase}
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-[#ec4899]">{errors.name}</p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="apply-email"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#8b8b93]"
              >
                Email *
              </label>
              <input
                id="apply-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="aarav@example.com"
                className={inputBase}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-[#ec4899]">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="apply-phone"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#8b8b93]"
              >
                Phone (Optional)
              </label>
              <input
                id="apply-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className={inputBase}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="apply-portfolio"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#8b8b93]"
              >
                Portfolio / GitHub URL
              </label>
              <input
                id="apply-portfolio"
                type="url"
                value={form.portfolio}
                onChange={(e) =>
                  setForm({ ...form, portfolio: e.target.value })
                }
                placeholder="https://github.com/username"
                className={inputBase}
              />
              {errors.portfolio && (
                <p className="mt-1.5 text-xs text-[#ec4899]">{errors.portfolio}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="apply-experience"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#8b8b93]"
              >
                Experience
              </label>
              <select
                id="apply-experience"
                value={form.experience}
                onChange={(e) =>
                  setForm({ ...form, experience: e.target.value })
                }
                className={inputBase}
              >
                <option value="0-2 years">0–2 years</option>
                <option value="3-5 years">3–5 years</option>
                <option value="5-8 years">5–8 years</option>
                <option value="8+ years">8+ years</option>
              </select>
            </div>
          </div>

          <div>
            <span className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#8b8b93]">
              Resume / CV *
            </span>
            <FileDropzone onFileSelect={setFileName} fileName={fileName} />
            {errors.file && (
              <p className="mt-1.5 text-xs text-[#ec4899]">{errors.file}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="apply-note"
              className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#8b8b93]"
            >
              Why Cloud Stack? *
            </label>
            <textarea
              id="apply-note"
              rows={4}
              value={form.coverNote}
              onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
              placeholder="Tell us about a project you're proud of and what excites you about this role..."
              className={inputBase}
            />
            {errors.coverNote && (
              <p className="mt-1.5 text-xs text-[#ec4899]">{errors.coverNote}</p>
            )}
          </div>

          <Button type="submit" variant="primary" className="w-full">
            Submit Application
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
