'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TiltCard } from '@/components/ui/TiltCard';
import { CompletenessRing } from './CompletenessRing';
import {
  calculateCompleteness,
  type ApplicationFormData,
} from '@/lib/application-schema';
import { EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface CandidateCardProps {
  data: ApplicationFormData;
  currentStep: number;
  submitted?: boolean;
}

export function CandidateCard({
  data,
  currentStep,
  submitted = false,
}: CandidateCardProps) {
  const prefersReduced = useReducedMotion();
  const completeness = calculateCompleteness(data);

  const initials = data.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('') || 'CS';

  return (
    <TiltCard
      maxTilt={prefersReduced ? 0 : 4}
      className="relative overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#101012]/90 p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
    >
      {/* Subtle top gradient hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4f8cff]/50 to-transparent"
      />

      {/* Header: Avatar + Name + Completeness Ring */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#16161a] font-mono text-sm font-semibold text-white">
            <div
              aria-hidden="true"
              className="absolute -inset-[1.5px] rounded-full bg-gradient-to-tr from-[#4f8cff] via-[#8b5cf6] to-[#22d3ee] opacity-80"
            />
            <span className="relative flex h-full w-full items-center justify-center rounded-full bg-[#101012]">
              {initials}
            </span>
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#f2f2f3]">
              {data.fullName.trim() || 'Candidate Name'}
            </p>
            <p className="truncate font-mono text-[11px] text-[#8b8b93]">
              {data.email.trim() || 'email@domain.com'}
            </p>
          </div>
        </div>

        <CompletenessRing percent={completeness} />
      </div>

      {/* Layer 2: Role & Mode */}
      <div className="mt-5 border-t border-white/[0.06] pt-4">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
          Layer 02 · Target Role
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-[#f2f2f3]">
            {data.role || 'Select a role'}
          </span>
          {data.employmentType && (
            <span className="rounded-full border border-[#4f8cff]/30 bg-[#4f8cff]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#4f8cff]">
              {data.employmentType}
            </span>
          )}
          {data.workMode && (
            <span className="rounded-full border border-[#8b5cf6]/30 bg-[#8b5cf6]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#8b5cf6]">
              {data.workMode}
            </span>
          )}
        </div>
      </div>

      {/* Layer 3: Experience & Skills */}
      <div className="mt-4 border-t border-white/[0.06] pt-4">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Layer 03 · Experience
          </p>
          <span className="font-mono text-[11px] text-[#22d3ee]">
            {data.yearsExperience}+ yrs
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#4f8cff] to-[#22d3ee] transition-all duration-300"
            style={{ width: `${Math.min(100, (data.yearsExperience / 15) * 100)}%` }}
          />
        </div>
        {data.skills.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {data.skills.slice(0, 6).map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/[0.08] bg-[#16161a] px-2.5 py-0.5 text-[11px] text-[#f2f2f3]"
              >
                {skill}
              </span>
            ))}
            {data.skills.length > 6 && (
              <span className="font-mono text-[11px] text-[#8b8b93]">
                +{data.skills.length - 6}
              </span>
            )}
          </div>
        ) : (
          <p className="mt-2.5 font-mono text-[11px] text-[#8b8b93]/60">
            Skills will appear here...
          </p>
        )}
      </div>

      {/* Layer 4: Links & Resume */}
      <div className="mt-4 border-t border-white/[0.06] pt-4">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
          Layer 04 · Portfolio &amp; CV
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {[
            { label: 'Portfolio', active: Boolean(data.portfolioUrl) },
            { label: 'GitHub', active: Boolean(data.githubUrl) },
            { label: 'LinkedIn', active: Boolean(data.linkedinUrl) },
          ].map((link) => (
            <span
              key={link.label}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                link.active
                  ? 'border-[#22d3ee]/40 bg-[#22d3ee]/10 text-[#22d3ee]'
                  : 'border-white/[0.06] text-[#8b8b93]/50'
              }`}
            >
              {link.label}
            </span>
          ))}
        </div>
        {data.resume && (
          <div className="mt-2.5 rounded-xl border border-white/[0.08] bg-[#08080a] px-3 py-2 font-mono text-[11px] text-[#f2f2f3]">
            📄 {data.resume.name}
          </div>
        )}
      </div>

      {/* Step indicator footer */}
      <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[10px] text-[#8b8b93]">
        <span>{data.city || 'Location pending'}</span>
        <span>LAYER 0{currentStep + 1} / 05</span>
      </div>

      {/* SUBMITTED Stamp */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={
              prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.6, rotate: -14 }
            }
            animate={{ opacity: 1, scale: 1, rotate: -8 }}
            transition={EASINGS.spring}
            className="pointer-events-none absolute right-5 top-16 rounded-lg border-2 border-[#22d3ee] bg-[#08080a]/90 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#22d3ee] shadow-[0_0_24px_rgba(34,211,238,0.35)]"
          >
            SUBMITTED
          </motion.div>
        )}
      </AnimatePresence>
    </TiltCard>
  );
}
