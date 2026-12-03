'use client';

import React from 'react';
import { FloatingInput } from './FloatingInput';
import { AnimatedSelect } from './AnimatedSelect';
import { COUNTRY_CODES } from '@/lib/application-data';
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

export function StepBasics({ data, errors, onChange }: StepProps) {
  return (
    <div className="space-y-4">
      <FloatingInput
        label="Full Name *"
        value={data.fullName}
        onChange={(v) => onChange('fullName', v)}
        error={errors.fullName}
        valid={data.fullName.trim().length >= 2}
        hint="Your legal or preferred name"
        autoFocus
      />

      <FloatingInput
        label="Email Address *"
        type="email"
        value={data.email}
        onChange={(v) => onChange('email', v)}
        error={errors.email}
        valid={/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())}
        hint="We'll send interview invites here"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="sm:col-span-5">
          <AnimatedSelect
            label="Country Code"
            options={COUNTRY_CODES.map((c) => ({
              value: c.value,
              label: c.label,
            }))}
            value={data.countryCode}
            onChange={(v) => onChange('countryCode', v)}
          />
        </div>
        <div className="sm:col-span-7">
          <FloatingInput
            label="Phone Number *"
            type="tel"
            value={data.phone}
            onChange={(v) => onChange('phone', v)}
            error={errors.phone}
            valid={data.phone.replace(/\D/g, '').length >= 7}
            hint="7–15 digits"
          />
        </div>
      </div>

      <FloatingInput
        label="Current City *"
        value={data.city}
        onChange={(v) => onChange('city', v)}
        error={errors.city}
        valid={data.city.trim().length > 1}
        hint="e.g. San Francisco, London, Bengaluru"
      />
    </div>
  );
}
