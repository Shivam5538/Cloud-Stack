import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function AdminApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const app = await prisma.jobApplication.findUnique({
    where: { id },
  });

  if (!app || app.deletedAt) notFound();

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/applications"
            className="font-mono text-xs text-[#8b8b93] hover:text-white"
          >
            ← Back to Applications
          </Link>
          <div className="mt-2 flex items-center gap-3">
            <h1 className="text-2xl font-medium tracking-tight text-white">
              {app.fullName}
            </h1>
            <span className="rounded-full border border-[#8b5cf6]/40 bg-[#8b5cf6]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#8b5cf6]">
              {app.stage}
            </span>
          </div>
          <p className="mt-1 font-mono text-xs text-[#22d3ee]">
            {app.referenceId} · {app.roleTitle} ·{' '}
            {app.createdAt.toLocaleString()}
          </p>
        </div>

        <a
          href={`mailto:${app.email}?subject=Your application (${encodeURIComponent(app.referenceId)}) — Cloud Stack`}
          className="rounded-full bg-white px-4 py-2 text-xs font-medium text-[#08080a] hover:bg-white/90"
        >
          Email Candidate →
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-[18px] border border-white/[0.08] bg-[#101012] p-6 text-sm">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Email &amp; Phone
          </p>
          <p className="mt-1 text-white">
            {app.email} · {app.phone}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Location
          </p>
          <p className="mt-1 text-white">{app.city}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Employment / Mode
          </p>
          <p className="mt-1 text-white">
            {app.employmentType} · {app.workMode}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Experience &amp; Notice
          </p>
          <p className="mt-1 text-white">
            {app.totalExperience} yrs · Notice: {app.noticePeriod}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Current Role
          </p>
          <p className="mt-1 text-white">
            {app.currentRole} @ {app.currentCompany}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Resume File
          </p>
          <a
            href={`/api/admin/applications/${app.id}/resume`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[#22d3ee] hover:underline"
          >
            {app.resumeFileName} ({Math.round(app.resumeSize / 1024)} KB) ↗
          </a>
        </div>
      </div>

      <div className="rounded-[18px] border border-white/[0.08] bg-[#101012] p-6 space-y-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
            Skills
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {app.skills.map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/[0.1] bg-[#08080a] px-3 py-1 text-xs text-[#f2f2f3]"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {(app.portfolioUrl || app.githubUrl || app.linkedinUrl || app.otherUrl) && (
          <div className="border-t border-white/[0.06] pt-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
              Links
            </p>
            <div className="mt-2 flex flex-wrap gap-3 text-xs">
              {app.portfolioUrl && (
                <a href={app.portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-[#4f8cff] hover:underline">
                  Portfolio ↗
                </a>
              )}
              {app.githubUrl && (
                <a href={app.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[#4f8cff] hover:underline">
                  GitHub ↗
                </a>
              )}
              {app.linkedinUrl && (
                <a href={app.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-[#4f8cff] hover:underline">
                  LinkedIn ↗
                </a>
              )}
              {app.otherUrl && (
                <a href={app.otherUrl} target="_blank" rel="noopener noreferrer" className="text-[#4f8cff] hover:underline">
                  Dribbble / Behance ↗
                </a>
              )}
            </div>
          </div>
        )}

        {app.coverNote && (
          <div className="border-t border-white/[0.06] pt-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#8b8b93]">
              Cover Note
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#f2f2f3]">
              {app.coverNote}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
