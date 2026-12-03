'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { DURATIONS, EASINGS } from '@/lib/tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function AdminLoginPage() {
  const router = useRouter();
  const prefersReduced = useReducedMotion();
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
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      if (!res.ok) {
        setError('Invalid credentials.');
        return;
      }
      window.location.href = '/admin/dashboard';
    } catch {
      setError('Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#08080a] px-6 text-[#f2f2f3]">
      {/* Ambient animated background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : { x: [0, 40, -20, 0], y: [0, 30, -15, 0], scale: [1, 1.08, 0.96, 1] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-32 -top-32 h-[460px] w-[460px] rounded-full bg-[#4f8cff] opacity-[0.12] blur-[130px]"
        />
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : { x: [0, -35, 25, 0], y: [0, -25, 20, 0], scale: [1, 0.95, 1.07, 1] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 -right-32 h-[460px] w-[460px] rounded-full bg-[#8b5cf6] opacity-[0.11] blur-[130px]"
        />
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.04, 0.08, 0.04], scale: [0.95, 1.05, 0.95] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22d3ee] blur-[140px]"
        />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        {!prefersReduced && (
          <motion.div
            animate={{ y: ['-10%', '110%'] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#4f8cff]/25 to-transparent"
          />
        )}
      </div>

      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: DURATIONS.base, ease: EASINGS.entrance }}
        className="relative z-10 w-full max-w-md overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#101012]/90 p-8 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
      >
        {/* Top spectrum hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4f8cff]/70 to-transparent"
        />

        <div className="mb-8 space-y-3">
          <div className="flex items-center gap-2.5">
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              animate={prefersReduced ? undefined : { y: [0, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="text-[#4f8cff]"
            >
              <path
                d="M4 8.5L12 4.5L20 8.5L12 12.5L4 8.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M4 12.5L12 16.5L20 12.5"
                stroke="#8b5cf6"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M4 16.5L12 20.5L20 16.5"
                stroke="#22d3ee"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </motion.svg>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#4f8cff]">
              Cloud Stack · Staff Portal
            </span>
          </div>

          <h1 className="text-2xl font-medium tracking-tight text-white">
            Sign in to Admin
          </h1>
          <p className="text-xs leading-relaxed text-[#8b8b93]">
            Authorized personnel only. All sessions are audited.
          </p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          animate={
            error && !prefersReduced
              ? { x: [0, -5, 5, -3, 3, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.35 }}
          className="space-y-4"
        >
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
              className="h-12 w-full rounded-xl border border-white/[0.1] bg-[#08080a] px-4 text-sm text-[#f2f2f3] transition-colors focus:border-[#4f8cff] focus:outline-none focus:ring-1 focus:ring-[#4f8cff]/30"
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
              className="h-12 w-full rounded-xl border border-white/[0.1] bg-[#08080a] px-4 text-sm text-[#f2f2f3] transition-colors focus:border-[#4f8cff] focus:outline-none focus:ring-1 focus:ring-[#4f8cff]/30"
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
        </motion.form>

        <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
          <Link
            href="/"
            className="font-mono text-[11px] text-[#8b8b93] transition-colors hover:text-white"
          >
            ← Back to Public Site
          </Link>
          <span className="font-mono text-[10px] text-[#8b8b93]/60">
            TLS · RBAC
          </span>
        </div>
      </motion.div>
    </main>
  );
}
