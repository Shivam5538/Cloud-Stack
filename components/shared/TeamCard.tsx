'use client';

import React from 'react';
import { TeamMember } from '@/lib/data/team';
import { AvatarRing } from '@/components/ui/images/AvatarRing';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <SpectrumReveal
      asBorder
      radius={240}
      intensity={0.14}
      className="group h-full rounded-token-xl border border-border bg-surface p-6 transition-transform duration-fast hover:-translate-y-1"
    >
      <div className="flex h-full flex-col justify-between gap-5">
        <div className="flex items-center gap-4">
          <AvatarRing asset={member.avatar} active size={56} />
          <div>
            <h3 className="font-sans text-lg font-semibold text-white">
              {member.name}
            </h3>
            <p className="font-mono text-[11px] text-text-secondary">
              {member.role}
            </p>
          </div>
        </div>

        <p className="text-sm text-text-secondary leading-relaxed">
          {member.bio}
        </p>

        <div className="flex items-center gap-4 border-t border-border pt-4 font-mono text-xs">
          {member.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="text-text-secondary hover:text-white transition-colors"
            >
              {s.label} ↗
            </a>
          ))}
        </div>
      </div>
    </SpectrumReveal>
  );
}
