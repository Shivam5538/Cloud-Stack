'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface PreviewProps {
  hovered: boolean;
  inView: boolean;
}

const CODE_SNIPPET = `export function LaunchButton() {
  return (
    <button className="pill">
      Deploy Layer →
    </button>
  );
}`;

export default function CodePreview({ hovered, inView }: PreviewProps) {
  const reducedMotion = useReducedMotion();
  const [charCount, setCharCount] = useState(reducedMotion ? CODE_SNIPPET.length : 0);

  useEffect(() => {
    if (reducedMotion) {
      setCharCount(CODE_SNIPPET.length);
      return;
    }
    if (!inView) return;

    const timer = setInterval(() => {
      setCharCount((prev) => (prev >= CODE_SNIPPET.length ? 0 : prev + 1));
    }, 45);

    return () => clearInterval(timer);
  }, [inView, reducedMotion]);

  const displayed = CODE_SNIPPET.slice(0, charCount);

  return (
    <div aria-hidden="true" className="grid grid-cols-1 sm:grid-cols-12 gap-4 w-full">
      <div className="sm:col-span-7 rounded-token-md border border-border bg-[#08080a] p-4 font-mono text-[11px] leading-relaxed text-text-secondary min-h-[148px]">
        <div className="flex items-center gap-1.5 pb-2.5 mb-2.5 border-b border-border">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="ml-1 text-[10px]">Button.tsx</span>
        </div>
        <pre className="whitespace-pre-wrap text-text-primary">
          {displayed}
          {!reducedMotion && (
            <span className="inline-block w-1.5 h-3.5 bg-white/80 align-middle animate-pulse ml-0.5" />
          )}
        </pre>
      </div>

      <div className="sm:col-span-5 flex flex-col items-center justify-center rounded-token-md border border-border bg-[#08080a] p-4 gap-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
          Live Output
        </span>
        <div
          className="rounded-pill px-4 py-2 text-xs font-medium transition-all duration-base"
          style={{
            background: hovered
              ? 'linear-gradient(135deg, #4f8cff, #8b5cf6, #22d3ee)'
              : '#ffffff',
            color: '#08080a',
          }}
        >
          Deploy Layer →
        </div>
      </div>
    </div>
  );
}
