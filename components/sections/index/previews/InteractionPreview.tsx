'use client';

import React, { useState } from 'react';
import { Magnetic } from '@/components/ui/Magnetic';
import { PreviewProps } from './CodePreview';

export default function InteractionPreview({ hovered }: PreviewProps) {
  const [count, setCount] = useState(0);

  return (
    <div
      aria-hidden="true"
      className="flex h-[180px] w-full flex-col items-center justify-center gap-3 rounded-token-md border border-border bg-[#08080a] p-5"
    >
      <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
        Interactive Target
      </span>

      <Magnetic strength={0.42}>
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="rounded-pill border px-6 py-2.5 font-mono text-xs transition-all duration-fast"
          style={{
            borderColor: hovered ? '#4f8cff' : 'rgba(255,255,255,0.22)',
            background: hovered
              ? 'linear-gradient(135deg, rgba(79,140,255,0.25), rgba(139,92,246,0.25))'
              : '#16161a',
            color: '#ffffff',
          }}
        >
          {count > 0 ? `Triggered ×${count}` : 'Hover & Click Me'}
        </button>
      </Magnetic>

      <span className="font-mono text-[10px] text-text-secondary">
        Spring-eased magnetic pull
      </span>
    </div>
  );
}
