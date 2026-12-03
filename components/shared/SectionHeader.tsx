'use client';

import React from 'react';
import { RevealText } from '@/components/animations/RevealText';

interface SectionHeaderProps {
  label: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  label,
  title,
  accentWord,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return <RevealText text={title} />;
    }
    const parts = title.split(accentWord);
    return (
      <>
        <RevealText text={parts[0]} />
        <span className="bg-gradient-to-r from-[#4f8cff] via-[#8b5cf6] to-[#22d3ee] bg-clip-text text-transparent">
          {accentWord}
        </span>
        {parts[1] && <RevealText text={parts[1]} />}
      </>
    );
  };

  return (
    <div
      className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8b8b93]">
        {label}
      </p>
      <h2 className="text-display-section mt-4 font-medium text-[#f2f2f3]">
        {renderTitle()}
      </h2>
      {subtitle && (
        <p className="text-body-lg mt-4 text-[#8b8b93]">{subtitle}</p>
      )}
    </div>
  );
}
