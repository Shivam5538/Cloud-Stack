'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASINGS } from '@/lib/tokens';
import { SKILL_SUGGESTIONS } from '@/lib/application-data';

interface TagInputProps {
  label: string;
  tags: string[];
  onChange: (tags: string[]) => void;
  error?: string;
}

export function TagInput({ label, tags, onChange, error }: TagInputProps) {
  const [input, setInput] = useState('');

  const addTag = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    if (tags.some((t) => t.toLowerCase() === trimmed.toLowerCase())) {
      setInput('');
      return;
    }
    onChange([...tags, trimmed]);
    setInput('');
  };

  const removeTag = (tag: string) => {
    onChange(tags.filter((t) => t !== tag));
  };

  const availableSuggestions = SKILL_SUGGESTIONS.filter(
    (s) =>
      !tags.some((t) => t.toLowerCase() === s.toLowerCase()) &&
      (!input.trim() || s.toLowerCase().includes(input.trim().toLowerCase()))
  ).slice(0, 10);

  return (
    <div className="space-y-2.5">
      <label className="block font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
        {label}
      </label>

      <div
        className={`flex min-h-[56px] flex-wrap items-center gap-2 rounded-[14px] border bg-[#0c0c0f] p-2.5 transition-colors focus-within:border-[#4f8cff] ${
          error ? 'border-[#ec4899]/70' : 'border-white/[0.1]'
        }`}
      >
        <AnimatePresence>
          {tags.map((tag) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={EASINGS.spring}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#4f8cff]/40 bg-[#4f8cff]/15 px-3 py-1 text-xs text-white"
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                aria-label={`Remove ${tag}`}
                className="text-white/60 hover:text-white"
              >
                ×
              </button>
            </motion.span>
          ))}
        </AnimatePresence>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              addTag(input);
            } else if (e.key === 'Backspace' && !input && tags.length > 0) {
              removeTag(tags[tags.length - 1]);
            }
          }}
          placeholder={
            tags.length === 0 ? 'Type a skill and press Enter...' : 'Add more...'
          }
          className="min-w-[140px] flex-1 bg-transparent px-1.5 py-1 text-sm text-[#f2f2f3] placeholder:text-[#8b8b93]/70 focus:outline-none"
        />
      </div>

      {availableSuggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Suggested:
          </span>
          {availableSuggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => addTag(s)}
              className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-0.5 text-[11px] text-[#8b8b93] transition-colors hover:border-white/25 hover:text-white"
            >
              + {s}
            </button>
          ))}
        </div>
      )}

      <div className="min-h-[18px]">
        {error && <p className="text-xs text-[#ec4899]">{error}</p>}
      </div>
    </div>
  );
}
