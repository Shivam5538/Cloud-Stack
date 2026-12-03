import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

export const metadata: Metadata = {
  title: 'Admin Portal | Cloud Stack',
  robots: { index: false, follow: false },
};

const NAV_ITEMS = [
  { href: '/admin/dashboard', label: 'Dashboard' },
  { href: '/admin/enquiries', label: 'Project Enquiries' },
  { href: '/admin/applications', label: 'Job Applications' },
  { href: '/admin/team', label: 'Team' },
  { href: '/admin/audit-log', label: 'Audit Log' },
  { href: '/admin/settings', label: 'Settings' },
];

export default function AdminPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#08080a] text-[#f2f2f3]">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-white/[0.08] bg-[#0c0c0f] p-6 md:flex md:flex-col md:justify-between">
        <div className="space-y-8">
          <Link href="/admin/dashboard" className="block">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#4f8cff]">
              Cloud Stack
            </span>
            <span className="mt-1 block text-sm font-medium text-white">
              Admin Portal
            </span>
          </Link>

          <nav aria-label="Admin navigation" className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-xl px-3.5 py-2.5 text-sm text-[#8b8b93] transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-white/[0.08] pt-4">
          <Link
            href="/"
            className="font-mono text-xs text-[#8b8b93] hover:text-white"
          >
            ← Public Site
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-white/[0.08] bg-[#08080a]/90 px-6 backdrop-blur-md">
          <span className="font-mono text-xs uppercase tracking-wider text-[#8b8b93]">
            Staff Workspace
          </span>
          <div className="flex items-center gap-3">
            <span className="rounded-lg border border-white/[0.08] bg-[#101012] px-2.5 py-1 font-mono text-[11px] text-[#8b8b93]">
              ⌘K Search
            </span>
            <Link
              href="/admin/login"
              className="font-mono text-xs text-[#8b8b93] hover:text-white"
            >
              Sign out
            </Link>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
