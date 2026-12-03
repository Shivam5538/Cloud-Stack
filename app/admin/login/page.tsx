'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || password.length < 8) {
      setError('Invalid credentials.');
      return;
    }

    setLoading(true);
    try {
      // TODO: Connect @supabase/ssr signInWithPassword + MFA challenge
      await new Promise((r) => setTimeout(r, 600));
      router.push('/admin/dashboard');
    } catch {
      setError('Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#08080a] px-6 text-[#f2f2f3]">
      <div className="w-full max-w-md rounded-[24px] border border-white/[0.1] bg-[#101012] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#4f8cff]">
            Cloud Stack · Staff Portal
          </p>
          <h1 className="text-2xl font-medium tracking-tight text-white">
            Sign in to Admin
          </h1>
          <p className="text-xs text-[#8b8b93]">
            Authorized personnel only. All sessions are audited.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]"
            >
              Work Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@cloudstack.dev"
              className="h-12 w-full rounded-xl border border-white/[0.1] bg-[#08080a] px-4 text-sm text-[#f2f2f3] focus:border-[#4f8cff] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="h-12 w-full rounded-xl border border-white/[0.1] bg-[#08080a] px-4 text-sm text-[#f2f2f3] focus:border-[#4f8cff] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs text-[#ec4899]">
              {error}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In →'}
          </Button>
        </form>
      </div>
    </main>
  );
}
