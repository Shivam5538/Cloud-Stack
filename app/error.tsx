'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#08080a] px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-[#ec4899]">
        Runtime Exception
      </p>
      <h1 className="mt-4 text-3xl font-medium tracking-tight text-[#f2f2f3] sm:text-4xl">
        Something went wrong.
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#8b8b93]">
        An unexpected error occurred while rendering this view. You can retry
        or return to the homepage.
      </p>
      <div className="mt-8 flex items-center gap-4">
        <Button onClick={reset} variant="primary">
          Try Again
        </Button>
        <Button href="/" variant="secondary">
          Back to Home
        </Button>
      </div>
    </main>
  );
}
