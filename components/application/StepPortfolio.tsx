'use client';

import React from 'react';
import { FloatingInput } from './FloatingInput';
import { FloatingTextarea } from './FloatingTextarea';
import { ResumeDropzone } from './ResumeDropzone';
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

const URL_REGEX = /^https?:\/\/.+\..+/i;

export function StepPortfolio({ data, errors, onChange }: StepProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FloatingInput
          label="Portfolio / Website URL"
          type="url"
          value={data.portfolioUrl}
          onChange={(v) => onChange('portfolioUrl', v)}
          error={errors.portfolioUrl}
          valid={URL_REGEX.test(data.portfolioUrl.trim())}
          hint="https://your-site.dev"
        />
        <FloatingInput
          label="GitHub URL"
          type="url"
          value={data.githubUrl}
          onChange={(v) => onChange('githubUrl', v)}
          error={errors.githubUrl}
          valid={URL_REGEX.test(data.githubUrl.trim())}
          hint="https://github.com/username"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FloatingInput
          label="LinkedIn URL"
          type="url"
          value={data.linkedinUrl}
          onChange={(v) => onChange('linkedinUrl', v)}
          error={errors.linkedinUrl}
          valid={URL_REGEX.test(data.linkedinUrl.trim())}
          hint="https://linkedin.com/in/username"
        />
        <FloatingInput
          label="Dribbble / Behance (Optional)"
          type="url"
          value={data.dribbbleUrl}
          onChange={(v) => onChange('dribbbleUrl', v)}
          error={errors.dribbbleUrl}
          valid={URL_REGEX.test(data.dribbbleUrl.trim())}
        />
      </div>

      <ResumeDropzone
        file={data.resume}
        onFileChange={(f) => onChange('resume', f)}
        error={errors.resume}
      />

      <FloatingTextarea
        label="Cover Note"
        value={data.coverNote}
        onChange={(v) => onChange('coverNote', v)}
        hint="Tell us what you're proud of building"
      />
    </div>
  );
}
