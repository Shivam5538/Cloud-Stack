'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface FileDropzoneProps {
  onFileSelect: (fileName: string) => void;
  fileName: string | null;
}

/**
 * Frontend-only drag-and-drop resume upload UI with animated progress.
 */
export function FileDropzone({ onFileSelect, fileName }: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);

  const simulateUpload = (name: string) => {
    setProgress(20);
    setTimeout(() => setProgress(65), 180);
    setTimeout(() => {
      setProgress(100);
      onFileSelect(name);
    }, 420);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) simulateUpload(file.name);
      }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      className={`cursor-pointer rounded-token-md border border-dashed p-5 text-center transition-colors ${
        dragging
          ? 'border-spectrum-blue bg-raised'
          : 'border-white/20 bg-[#0b0b0e] hover:border-white/35'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) simulateUpload(file.name);
        }}
      />

      {fileName ? (
        <div className="space-y-1">
          <div className="font-mono text-xs text-emerald-400">✓ {fileName}</div>
          <div className="font-mono text-[10px] text-text-secondary">
            Click to replace file
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="font-sans text-xs font-medium text-text-primary">
            Drop your resume here, or click to browse
          </div>
          <div className="font-mono text-[10px] text-text-secondary">
            PDF, DOC, DOCX (max 5MB · local preview only)
          </div>
        </div>
      )}

      {progress > 0 && progress < 100 && (
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-raised">
          <motion.div
            animate={{ width: `${progress}%` }}
            className="h-full bg-spectrum-cyan"
          />
        </div>
      )}
    </div>
  );
}
