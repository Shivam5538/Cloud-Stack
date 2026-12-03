'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function ReadingProgressBar() {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed left-0 top-0 z-50 h-[2px] w-full bg-transparent pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#4f8cff] via-[#8b5cf6] to-[#22d3ee]"
        style={{
          width: `${progress}%`,
          transition: prefersReduced ? 'none' : 'width 80ms linear',
        }}
      />
    </div>
  );
}

export function CodeBlock({
  filename,
  code,
}: {
  filename: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101012]">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
        <span className="font-mono text-xs text-[#8b8b93]">{filename}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] px-2.5 py-1 font-mono text-[11px] text-[#8b8b93] transition-colors hover:border-white/[0.16] hover:text-[#f2f2f3]"
        >
          {copied ? (
            <span className="text-[#22d3ee]">Copied</span>
          ) : (
            <span>Copy</span>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#f2f2f3]/90">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={`Copy link to ${title}`}
      className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#101012] px-4 py-2 font-mono text-xs text-[#8b8b93] transition-colors hover:border-white/[0.16] hover:text-[#f2f2f3]"
    >
      {copied ? (
        <span className="text-[#22d3ee]">Link copied</span>
      ) : (
        <span>Share article</span>
      )}
    </button>
  );
}
