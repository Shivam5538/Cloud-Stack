'use client';

import React from 'react';
import Link from 'next/link';
import { BlogPost } from '@/lib/data/posts';
import { HoverRevealImage } from '@/components/ui/images/HoverRevealImage';
import { SpectrumReveal } from '@/components/ui/SpectrumReveal';

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectrum-blue rounded-token-xl"
    >
      <SpectrumReveal
        asBorder
        radius={280}
        intensity={0.14}
        className="flex h-full flex-col justify-between rounded-token-xl border border-border bg-surface p-5 transition-transform duration-fast hover:-translate-y-1"
      >
        <div className="space-y-4">
          <HoverRevealImage
            asset={post.image}
            aspectClass="aspect-[16/10]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />

          <div className="flex items-center justify-between font-mono text-[11px] text-text-secondary">
            <span>{post.category}</span>
            <span>{post.readTime}</span>
          </div>

          <h3 className="font-sans text-xl font-medium tracking-tight text-white">
            {post.title}
          </h3>

          <p className="text-sm text-text-secondary leading-relaxed line-clamp-2">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4 font-mono text-xs text-text-secondary">
          <span>{post.date}</span>
          <span className="text-text-primary group-hover:translate-x-1 transition-transform">
            Read →
          </span>
        </div>
      </SpectrumReveal>
    </Link>
  );
}
