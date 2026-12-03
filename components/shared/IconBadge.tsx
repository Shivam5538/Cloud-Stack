import React from 'react';

interface IconBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function IconBadge({ children, className = '' }: IconBadgeProps) {
  return (
    <div
      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-gradient-to-b from-white/[0.06] to-white/[0.01] text-[#f2f2f3] shadow-sm transition-colors group-hover:border-[#4f8cff]/40 group-hover:text-white ${className}`}
    >
      {children}
    </div>
  );
}
