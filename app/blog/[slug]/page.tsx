import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/data/posts';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { PostCard } from '@/components/shared/PostCard';
import { CTASection } from '@/components/shared/CTASection';
import {
  ReadingProgressBar,
  CodeBlock,
  ShareButton,
} from './BlogArticleClient';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return { title: 'Article Not Found | Cloud Stack' };
  }
  return {
    title: `${post.title} | Cloud Stack Journal`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: post.image.src }],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(
    0,
    2
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: post.author,
    },
  };

  return (
    <>
      <ReadingProgressBar />
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main-content" className="min-h-screen bg-[#08080a] pt-28">
        <article className="mx-auto max-w-5xl px-6 pb-24 sm:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog' },
              { label: post.title },
            ]}
          />

          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-[#8b8b93]">
              <span className="rounded-full border border-white/[0.1] bg-[#101012] px-3 py-1 text-[#f2f2f3]">
                {post.category}
              </span>
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="mt-6 text-3xl font-medium tracking-tight text-[#f2f2f3] sm:text-5xl sm:leading-[1.1]">
              {post.title}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#8b8b93]">
              {post.excerpt}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-white/[0.08] py-5">
              <div>
                <p className="text-sm font-medium text-[#f2f2f3]">
                  {post.author}
                </p>
                <p className="text-xs text-[#8b8b93]">Cloud Stack Studio</p>
              </div>
              <ShareButton title={post.title} />
            </div>
          </header>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-white/[0.08]">
            <Image
              src={post.image.src}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
            />
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-2xl border border-white/[0.08] bg-[#101012] p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-[#8b8b93]">
                  On This Page
                </p>
                <nav aria-label="Table of contents" className="mt-4 space-y-2.5">
                  {post.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block text-sm text-[#8b8b93] transition-colors hover:text-[#f2f2f3]"
                    >
                      {section.heading}
                    </a>
                  ))}
                </nav>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] px-2.5 py-0.5 font-mono text-[11px] text-[#8b8b93]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            {/* Article Body */}
            <div className="space-y-10 lg:col-span-8">
              {post.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28"
                >
                  <h2 className="text-2xl font-medium tracking-tight text-[#f2f2f3]">
                    {section.heading}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#8b8b93]">
                    {section.body}
                  </p>
                </section>
              ))}

              {post.codeSnippet && (
                <CodeBlock
                  filename={post.codeSnippet.filename}
                  code={post.codeSnippet.code}
                />
              )}

              <div className="border-t border-white/[0.08] pt-8">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8b8b93] transition-colors hover:text-[#f2f2f3]"
                >
                  ← Back to all articles
                </Link>
              </div>
            </div>
          </div>

          {/* Related Posts */}
          <section className="mt-24 border-t border-white/[0.08] pt-16">
            <p className="font-mono text-xs uppercase tracking-wider text-[#8b8b93]">
              Continue Reading
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {relatedPosts.map((related) => (
                <PostCard key={related.slug} post={related} />
              ))}
            </div>
          </section>
        </article>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
