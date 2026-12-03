'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BLOG_POSTS, type BlogPost } from '@/lib/data/posts';
import { FilterBar } from '@/components/shared/FilterBar';
import { PostCard } from '@/components/shared/PostCard';

const CATEGORIES = ['All', 'Engineering', 'Motion', 'UI/UX', 'Performance'];

export function BlogClient() {
  const [activeCategory, setActiveCategory] = useState('All');

  const featuredPost: BlogPost = BLOG_POSTS[0];
  const remainingPosts = BLOG_POSTS.slice(1);

  const filteredPosts =
    activeCategory === 'All'
      ? remainingPosts
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  return (
    <div className="space-y-16">
      {/* Featured Post */}
      {activeCategory === 'All' && (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group grid overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101012] transition-colors hover:border-white/[0.16] lg:grid-cols-12"
        >
          <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto">
            <Image
              src={featuredPost.image.src}
              alt={featuredPost.title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
            />
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-[#8b8b93]">
                <span className="rounded-full border border-[#4f8cff]/30 bg-[#4f8cff]/10 px-2.5 py-0.5 text-[#4f8cff]">
                  Featured
                </span>
                <span>{featuredPost.category}</span>
                <span>·</span>
                <span>{featuredPost.readTime}</span>
              </div>
              <h2 className="mt-4 text-2xl font-medium tracking-tight text-[#f2f2f3] transition-colors group-hover:text-white sm:text-3xl">
                {featuredPost.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#8b8b93]">
                {featuredPost.excerpt}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5">
              <div className="text-xs text-[#8b8b93]">
                <span className="text-[#f2f2f3]">{featuredPost.author}</span>
                <span className="mx-2">·</span>
                <span>{featuredPost.date}</span>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#f2f2f3] transition-transform group-hover:translate-x-0.5">
                Read ↗
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Filter + Grid */}
      <div>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs uppercase tracking-wider text-[#8b8b93]">
            All Articles ({filteredPosts.length})
          </p>
          <FilterBar
            options={CATEGORIES}
            active={activeCategory}
            onChange={setActiveCategory}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
