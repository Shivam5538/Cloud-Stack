'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { FormBackground } from './FormBackground';
import { StepProgress } from './StepProgress';
import { CandidateCard } from './CandidateCard';
import { SuccessPanel } from './SuccessPanel';
import { StepBasics } from './StepBasics';
import { StepRole } from './StepRole';
import { StepExperience } from './StepExperience';
import { StepPortfolio } from './StepPortfolio';
import { StepReview } from './StepReview';
import {
  createInitialApplicationData,
  validateStep,
  type ApplicationFormData,
  type FieldErrors,
} from '@/lib/application-schema';
import { DURATIONS, EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ApplicationFormProps {
  defaultRole?: string;
  defaultDepartment?: string;
  roleLocked?: boolean;
  onDirtyChange?: (dirty: boolean) => void;
}

export function ApplicationForm({
  defaultRole,
  defaultDepartment,
  roleLocked = false,
  onDirtyChange,
}: ApplicationFormProps) {
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [maxVisited, setMaxVisited] = useState(0);
  const [data, setData] = useState<ApplicationFormData>(() =>
    createInitialApplicationData(defaultRole, defaultDepartment)
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = <K extends keyof ApplicationFormData>(
    key: K,
    val: ApplicationFormData[K]
  ) => {
    setData((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    onDirtyChange?.(true);
  };

  const goToStep = (target: number) => {
    setDirection(target > step ? 1 : -1);
    setStep(target);
    setErrors({});
  };

  const handleNext = () => {
    const stepErrors = validateStep(step, data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    const next = Math.min(4, step + 1);
    setDirection(1);
    setStep(next);
    setMaxVisited((m) => Math.max(m, next));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (data.honeypot) return; // Bot trap

    const stepErrors = validateStep(4, data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('fullName', data.fullName);
      fd.append('email', data.email);
      fd.append('phone', `${data.countryCode} ${data.phone}`);
      fd.append('city', data.city);
      fd.append('role', data.role);
      fd.append('department', data.department);
      fd.append('employmentType', data.employmentType);
      fd.append('workMode', data.workMode);
      fd.append('noticePeriod', data.noticePeriod);
      fd.append('yearsExperience', String(data.yearsExperience));
      fd.append('currentCompany', data.currentCompany);
      fd.append('currentRole', data.currentRole);
      fd.append('skills', JSON.stringify(data.skills));
      fd.append('education', data.education);
      fd.append('portfolioUrl', data.portfolioUrl);
      fd.append('githubUrl', data.githubUrl);
      fd.append('linkedinUrl', data.linkedinUrl);
      fd.append('dribbbleUrl', data.dribbbleUrl);
      fd.append('coverNote', data.coverNote);
      fd.append('honeypot', data.honeypot);
      if (data.resume?.rawFile) {
        fd.append('resume', data.resume.rawFile);
      }

      const res = await fetch('/api/applications', {
        method: 'POST',
        body: fd,
      });

      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setErrors({ consent: err.error || 'Unable to submit application.' });
        setSubmitting(false);
        return;
      }

      setSubmitting(false);
      setSubmitted(true);
      onDirtyChange?.(false);
    } catch {
      setErrors({ consent: 'Network error. Please try again.' });
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setData(createInitialApplicationData(defaultRole, defaultDepartment));
    setStep(0);
    setMaxVisited(0);
    setErrors({});
    setSubmitted(false);
    onDirtyChange?.(false);
  };

  return (
    <div className="relative overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#101012]/95 p-6 backdrop-blur-2xl sm:p-8 lg:p-10">
      <FormBackground step={step} />

      <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Form */}
        <div className="lg:col-span-7">
          {!submitted && (
            <StepProgress
              currentStep={step}
              maxVisitedStep={maxVisited}
              onStepClick={goToStep}
            />
          )}

          {submitted ? (
            <SuccessPanel
              candidateName={data.fullName}
              role={data.role}
              onReset={handleReset}
            />
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={data.honeypot}
                onChange={(e) => updateField('honeypot', e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * 24 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * -24 }
                  }
                  transition={{
                    duration: DURATIONS.fast,
                    ease: EASINGS.entrance,
                  }}
                >
                  {step === 0 && (
                    <StepBasics
                      data={data}
                      errors={errors}
                      onChange={updateField}
                    />
                  )}
                  {step === 1 && (
                    <StepRole
                      data={data}
                      errors={errors}
                      roleLocked={roleLocked}
                      onChange={updateField}
                    />
                  )}
                  {step === 2 && (
                    <StepExperience
                      data={data}
                      errors={errors}
                      onChange={updateField}
                    />
                  )}
                  {step === 3 && (
                    <StepPortfolio
                      data={data}
                      errors={errors}
                      onChange={updateField}
                    />
                  )}
                  {step === 4 && (
                    <StepReview
                      data={data}
                      errors={errors}
                      onEditStep={goToStep}
                      onToggleConsent={(v) => updateField('consent', v)}
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation Bar */}
              <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                {step > 0 ? (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => goToStep(step - 1)}
                  >
                    ← Back
                  </Button>
                ) : (
                  <span />
                )}

                {step < 4 ? (
                  <Button type="button" variant="primary" onClick={handleNext}>
                    Next Step →
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={submitting}
                  >
                    {submitting ? 'Submitting...' : 'Submit Application'}
                  </Button>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Right: Live Candidate Card */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-8">
            <CandidateCard
              data={data}
              currentStep={step}
              submitted={submitted}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
