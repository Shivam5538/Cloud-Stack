import React from 'react';

interface TagProps {
  children: React.ReactNode;
  accent?: boolean;
  className?: string;
}

export function Tag({ children, accent = false, className = '' }: TagProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
        accent
          ? 'border-[#4f8cff]/30 bg-[#4f8cff]/10 text-[#f2f2f3]'
          : 'border-white/[0.08] bg-white/[0.02] text-[#8b8b93]'
      } ${className}`}
    >
      {children}
    </span>
  );
}
