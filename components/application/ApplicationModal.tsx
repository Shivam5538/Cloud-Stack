'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ApplicationForm } from './ApplicationForm';
import { useLenisControl } from '@/components/animations/SmoothScrollProvider';
import { DURATIONS, EASINGS } from '@/lib/tokens';

interface ApplicationModalProps {
  roleTitle: string;
  department: string;
}

export function ApplicationModal({
  roleTitle,
  department,
}: ApplicationModalProps) {
  const [open, setOpen] = useState(false);
  const [dirty, setDirty] = useState(false);
  const { stop, start } = useLenisControl();

  useEffect(() => {
    if (open) {
      stop();
    } else {
      start();
    }
    return () => start();
  }, [open, stop, start]);

  const attemptClose = () => {
    if (dirty) {
      const ok = window.confirm(
        'You have unsaved application details. Close anyway?'
      );
      if (!ok) return;
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') attemptClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <>
      <div className="rounded-token-xl border border-border bg-surface p-6 space-y-4">
        <div className="font-mono text-xs uppercase tracking-widest text-text-secondary">
          Ready to apply?
        </div>
        <h3 className="font-sans text-xl font-medium text-white">
          Apply for {roleTitle}
        </h3>
        <p className="text-xs leading-relaxed text-text-secondary">
          Build your application layer by layer in ~3 minutes. Frontend preview
          only.
        </p>
        <Button
          type="button"
          variant="primary"
          className="w-full"
          onClick={() => setOpen(true)}
        >
          Start Application →
        </Button>
      </div>

      <AnimatePresence>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Apply for ${roleTitle}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={attemptClose}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: DURATIONS.fast, ease: EASINGS.entrance }}
              className="relative z-10 max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[24px]"
            >
              <button
                type="button"
                onClick={attemptClose}
                aria-label="Close application modal"
                className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#101012] text-sm text-[#8b8b93] hover:border-white/30 hover:text-white"
              >
                ✕
              </button>

              <ApplicationForm
                defaultRole={roleTitle}
                defaultDepartment={department}
                roleLocked
                onDirtyChange={setDirty}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
