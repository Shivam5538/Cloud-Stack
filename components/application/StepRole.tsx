'use client';

import React from 'react';
import { AnimatedSelect } from './AnimatedSelect';
import { ChipGroup } from './ChipGroup';
import { RangeSlider } from './RangeSlider';
import {
  EMPLOYMENT_TYPES,
  NOTICE_PERIODS,
  ROLE_OPTIONS,
  WORK_MODES,
} from '@/lib/application-data';
import type {
  ApplicationFormData,
  FieldErrors,
} from '@/lib/application-schema';

interface StepRoleProps {
  data: ApplicationFormData;
  errors: FieldErrors;
  roleLocked?: boolean;
  onChange: <K extends keyof ApplicationFormData>(
    key: K,
    val: ApplicationFormData[K]
  ) => void;
}

export function StepRole({
  data,
  errors,
  roleLocked = false,
  onChange,
}: StepRoleProps) {
  return (
    <div className="space-y-5">
      <AnimatedSelect
        label={roleLocked ? 'Role Applying For (Locked)' : 'Role Applying For *'}
        searchable
        disabled={roleLocked}
        value={data.role}
        options={ROLE_OPTIONS.map((r) => ({
          value: r.value,
          label: r.label,
          meta: r.department,
        }))}
        onChange={(val) => {
          onChange('role', val);
          const match = ROLE_OPTIONS.find((r) => r.value === val);
          if (match) onChange('department', match.department);
        }}
        error={errors.role}
      />

      <ChipGroup
        label="Employment Type *"
        options={EMPLOYMENT_TYPES}
        value={data.employmentType}
        onChange={(v) => onChange('employmentType', v)}
      />

      <ChipGroup
        label="Preferred Work Mode *"
        options={WORK_MODES}
        value={data.workMode}
        onChange={(v) => onChange('workMode', v)}
      />

      <AnimatedSelect
        label="Notice Period *"
        value={data.noticePeriod}
        options={NOTICE_PERIODS}
        onChange={(v) => onChange('noticePeriod', v)}
        error={errors.noticePeriod}
      />

      <RangeSlider
        label="Expected Annual Compensation (Optional)"
        min={50}
        max={260}
        value={data.salaryMax}
        onChange={(v) => onChange('salaryMax', v)}
        formatValue={(v) => `$${v}k USD`}
      />
    </div>
  );
}
