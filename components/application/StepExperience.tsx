'use client';

import React from 'react';
import { FloatingInput } from './FloatingInput';
import { AnimatedSelect } from './AnimatedSelect';
import { RangeSlider } from './RangeSlider';
import { TagInput } from './TagInput';
import { EDUCATION_OPTIONS } from '@/lib/application-data';
import type {
  ApplicationFormData,
  FieldErrors,
} from '@/lib/application-schema';

interface StepProps {
  data: ApplicationFormData;
  errors: FieldErrors;
  onChange: <K extends keyof ApplicationFormData>(
    key: K,
    val: ApplicationFormData[K]
  ) => void;
}

export function StepExperience({ data, errors, onChange }: StepProps) {
  return (
    <div className="space-y-5">
      <RangeSlider
        label="Total Years of Experience"
        min={0}
        max={15}
        value={data.yearsExperience}
        onChange={(v) => onChange('yearsExperience', v)}
        formatValue={(v) => (v >= 15 ? '15+ years' : `${v} years`)}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FloatingInput
          label="Current / Last Company *"
          value={data.currentCompany}
          onChange={(v) => onChange('currentCompany', v)}
          error={errors.currentCompany}
          valid={data.currentCompany.trim().length > 1}
        />
        <FloatingInput
          label="Current / Last Role *"
          value={data.currentRole}
          onChange={(v) => onChange('currentRole', v)}
          error={errors.currentRole}
          valid={data.currentRole.trim().length > 1}
        />
      </div>

      <TagInput
        label="Key Skills * (Press Enter)"
        tags={data.skills}
        onChange={(v) => onChange('skills', v)}
        error={errors.skills}
      />

      <AnimatedSelect
        label="Highest Education"
        options={EDUCATION_OPTIONS}
        value={data.education}
        onChange={(v) => onChange('education', v)}
      />
    </div>
  );
}
