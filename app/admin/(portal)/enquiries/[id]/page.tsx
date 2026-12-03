import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function AdminEnquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const enquiry = await prisma.projectEnquiry.findUnique({
    where: { id },
  });

  if (!enquiry || enquiry.deletedAt) notFound();

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/enquiries"
            className="font-mono text-xs text-[#8b8b93] hover:text-white"
          >
            ← Back to Enquiries
          </Link>
          <div className="mt-2 flex items-center gap-3">
            <h1 className="text-2xl font-medium tracking-tight text-white">
              {enquiry.name}
            </h1>
            <span className="rounded-full border border-[#4f8cff]/40 bg-[#4f8cff]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#4f8cff]">
              {enquiry.status}
            </span>
          </div>
          <p className="mt-1 font-mono text-xs text-[#22d3ee]">
            {enquiry.referenceId} · Submitted{' '}
            {enquiry.createdAt.toLocaleString()}
          </p>
        </div>

        <a
          href={`mailto:${enquiry.email}?subject=Re: ${encodeURIComponent(enquiry.referenceId)} — Cloud Stack`}
          className="rounded-full bg-white px-4 py-2 text-xs font-medium text-[#08080a] hover:bg-white/90"
        >
          Reply by Email →
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-[18px] border border-white/[0.08] bg-[#101012] p-6 text-sm">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Email
          </p>
          <p className="mt-1 text-white">{enquiry.email}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Company
          </p>
          <p className="mt-1 text-white">{enquiry.company || '—'}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Phone
          </p>
          <p className="mt-1 text-white">{enquiry.phone || '—'}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Project Type
          </p>
          <p className="mt-1 text-white">{enquiry.projectType}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Budget Range
          </p>
          <p className="mt-1 font-mono text-xs text-[#22d3ee]">
            {enquiry.budgetRange}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Source Page
          </p>
          <p className="mt-1 font-mono text-xs text-[#8b8b93]">
            {enquiry.sourcePage || '/'}
          </p>
        </div>
      </div>

      <div className="rounded-[18px] border border-white/[0.08] bg-[#101012] p-6">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
          Project Requirements / Message
        </p>
        <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#f2f2f3]">
          {enquiry.message}
        </p>
      </div>
    </div>
  );
}
