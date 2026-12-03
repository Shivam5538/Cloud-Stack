'use client';

import React from 'react';
import type {
  ApplicationFormData,
  FieldErrors,
} from '@/lib/application-schema';

interface StepReviewProps {
  data: ApplicationFormData;
  errors: FieldErrors;
  onEditStep: (step: number) => void;
  onToggleConsent: (val: boolean) => void;
}

export function StepReview({
  data,
  errors,
  onEditStep,
  onToggleConsent,
}: StepReviewProps) {
  const groups = [
    {
      title: '01 · Basics',
      step: 0,
      items: [
        ['Name', data.fullName],
        ['Email', data.email],
        ['Phone', `${data.countryCode} ${data.phone}`],
        ['City', data.city],
      ],
    },
    {
      title: '02 · Role',
      step: 1,
      items: [
        ['Role', data.role],
        ['Type / Mode', `${data.employmentType} · ${data.workMode}`],
        ['Notice', data.noticePeriod],
      ],
    },
    {
      title: '03 · Experience',
      step: 2,
      items: [
        ['Experience', `${data.yearsExperience}+ years`],
        ['Current', `${data.currentRole} @ ${data.currentCompany}`],
        ['Skills', data.skills.join(', ')],
      ],
    },
    {
      title: '04 · Portfolio & CV',
      step: 3,
      items: [
        ['Resume', data.resume?.name ?? '—'],
        ['Links', [data.portfolioUrl, data.githubUrl, data.linkedinUrl].filter(Boolean).join(' · ') || 'None provided'],
      ],
    },
  ];

  return (
    <div className="space-y-4">
      {groups.map((g) => (
        <div
          key={g.title}
          className="rounded-[14px] border border-white/[0.08] bg-[#0c0c0f] p-4"
        >
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
              {g.title}
            </span>
            <button
              type="button"
              onClick={() => onEditStep(g.step)}
              className="font-mono text-[11px] text-[#4f8cff] hover:underline"
            >
              Edit
            </button>
          </div>
          <dl className="space-y-1.5 text-xs">
            {g.items.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <dt className="text-[#8b8b93]">{k}</dt>
                <dd className="truncate text-right text-[#f2f2f3]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}

      <label className="flex cursor-pointer items-start gap-3 rounded-[14px] border border-white/[0.08] bg-[#0c0c0f] p-4">
        <input
          type="checkbox"
          checked={data.consent}
          onChange={(e) => onToggleConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[#4f8cff]"
        />
        <span className="text-xs leading-relaxed text-[#8b8b93]">
          I confirm that the information provided is accurate and understand this
          is a frontend-only demonstration (no personal data is stored or
          transmitted).
        </span>
      </label>

      {errors.consent && (
        <p className="text-xs text-[#ec4899]">{errors.consent}</p>
      )}
    </div>
  );
}
