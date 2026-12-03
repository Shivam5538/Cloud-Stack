'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ResumeFileMeta } from '@/lib/application-schema';

interface ResumeDropzoneProps {
  file: ResumeFileMeta | null;
  onFileChange: (file: ResumeFileMeta | null) => void;
  error?: string;
}

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = /\.(pdf|doc|docx)$/i;

export function ResumeDropzone({
  file,
  onFileChange,
  error,
}: ResumeDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const handleFile = (picked: File | undefined) => {
    if (!picked) return;
    if (!ALLOWED_EXT.test(picked.name)) {
      setLocalError('Only PDF, DOC, or DOCX files are accepted.');
      return;
    }
    if (picked.size > MAX_BYTES) {
      setLocalError('File exceeds 5 MB limit.');
      return;
    }
    setLocalError(null);
    setProgress(0);
    // Simulated upload progress (frontend only)
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          return 100;
        }
        return p + 25;
      });
    }, 80);

    onFileChange({
      name: picked.name,
      size: picked.size,
      type: picked.type || 'application/pdf',
      rawFile: picked,
    });
  };

  const displayError = localError || error;

  return (
    <div className="space-y-2">
      <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
        Resume / CV *
      </span>

      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={`relative cursor-pointer rounded-[16px] border border-dashed p-5 text-center transition-all ${
          dragging
            ? 'border-[#4f8cff] bg-[#4f8cff]/10 shadow-[0_0_24px_rgba(79,140,255,0.2)]'
            : displayError
            ? 'border-[#ec4899]/70 bg-[#0c0c0f]'
            : 'border-white/[0.15] bg-[#0c0c0f] hover:border-white/30'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        <AnimatePresence mode="wait">
          {file ? (
            <motion.div
              key="file"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-between gap-3 text-left"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[#f2f2f3]">
                  {file.name}
                </p>
                <p className="font-mono text-[11px] text-[#8b8b93]">
                  {(file.size / 1024).toFixed(0)} KB · Ready
                </p>
                {progress < 100 && (
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full bg-gradient-to-r from-[#4f8cff] to-[#22d3ee] transition-all duration-150"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onFileChange(null);
                  setProgress(0);
                }}
                className="rounded-lg border border-white/10 px-2.5 py-1 font-mono text-[11px] text-[#8b8b93] hover:border-white/25 hover:text-white"
              >
                Remove
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-1.5 py-2"
            >
              <p className="text-sm text-[#f2f2f3]">
                Drop your resume here, or{' '}
                <span className="text-[#4f8cff] underline">browse</span>
              </p>
              <p className="font-mono text-[11px] text-[#8b8b93]">
                PDF, DOC, DOCX up to 5 MB
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="min-h-[18px]">
        {displayError && (
          <p className="text-xs text-[#ec4899]">{displayError}</p>
        )}
      </div>
    </div>
  );
}
