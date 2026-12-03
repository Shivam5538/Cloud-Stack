'use client';

import Link from 'next/link';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="flex min-h-[85vh] flex-col items-center justify-center bg-[#08080a] px-6 pt-24 text-center"
      >
        <div className="group relative mb-8 select-none py-6">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-8xl font-bold tracking-tighter text-[#4f8cff]/20 transition-transform duration-500 ease-out group-hover:-translate-x-2 group-hover:-translate-y-2 sm:text-9xl"
          >
            404
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-8xl font-bold tracking-tighter text-[#ec4899]/20 transition-transform duration-500 ease-out group-hover:translate-x-2 group-hover:translate-y-2 sm:text-9xl"
          >
            404
          </span>
          <h1 className="relative font-mono text-8xl font-bold tracking-tighter text-[#f2f2f3] sm:text-9xl">
            404
          </h1>
        </div>

        <p className="font-mono text-xs uppercase tracking-widest text-[#8b8b93]">
          Route Not Found
        </p>
        <p className="mt-3 max-w-md text-base text-[#8b8b93]">
          The layer you&apos;re looking for doesn&apos;t exist or has been moved
          to another stack.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href="/" variant="primary">
            Back to Home
          </Button>
          <Button href="/work" variant="secondary">
            View Our Work
          </Button>
          <Link
            href="/contact"
            className="px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#8b8b93] transition-colors hover:text-[#f2f2f3]"
          >
            Contact Studio
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
