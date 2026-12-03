import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  let totalEnquiries = 0;
  let newEnquiries = 0;
  let totalApplications = 0;
  let newApplications = 0;
  let recentEnquiries: {
    referenceId: string;
    name: string;
    projectType: string;
    status: string;
  }[] = [];
  let dbError = false;

  try {
    [totalEnquiries, newEnquiries, totalApplications, newApplications, recentEnquiries] =
      await Promise.all([
        prisma.projectEnquiry.count({ where: { deletedAt: null } }),
        prisma.projectEnquiry.count({ where: { status: 'NEW', deletedAt: null } }),
        prisma.jobApplication.count({ where: { deletedAt: null } }),
        prisma.jobApplication.count({ where: { stage: 'NEW', deletedAt: null } }),
        prisma.projectEnquiry.findMany({
          where: { deletedAt: null },
          orderBy: { createdAt: 'desc' },
          take: 5,
          select: { referenceId: true, name: true, projectType: true, status: true },
        }),
      ]);
  } catch (err) {
    console.error('[AdminDashboardPage] DB error:', err);
    dbError = true;
  }

  const stats = [
    { label: 'New Enquiries', value: String(newEnquiries), sub: `${totalEnquiries} total`, color: 'text-[#4f8cff]' },
    { label: 'New Applications', value: String(newApplications), sub: `${totalApplications} total`, color: 'text-[#22d3ee]' },
    { label: 'Total Enquiries', value: String(totalEnquiries), sub: 'All time', color: 'text-[#8b5cf6]' },
    { label: 'Total Applications', value: String(totalApplications), sub: 'All time', color: 'text-[#f2f2f3]' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-white">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-[#8b8b93]">
          Live overview of incoming project enquiries and candidate applications.
        </p>
      </div>

      {dbError && (
        <div className="rounded-xl border border-[#ec4899]/40 bg-[#ec4899]/10 p-4 text-xs text-[#f2f2f3]">
          Database connection unavailable. Verify <code className="text-[#22d3ee]">DATABASE_URL</code> and <code className="text-[#22d3ee]">DIRECT_URL</code> in Vercel Environment Variables and ensure Build Command is <code className="text-[#22d3ee]">npx prisma generate &amp;&amp; npm run build</code>.
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-[18px] border border-white/[0.08] bg-[#101012] p-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#8b8b93]">
              {s.label}
            </p>
            <p className={`mt-2 text-3xl font-semibold tabular-nums ${s.color}`}>
              {s.value}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#8b8b93]">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[18px] border border-white/[0.08] bg-[#101012] p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-medium text-white">Recent Enquiries</h2>
          <Link
            href="/admin/enquiries"
            className="font-mono text-xs text-[#4f8cff] hover:underline"
          >
            View All →
          </Link>
        </div>

        {recentEnquiries.length === 0 ? (
          <p className="text-xs text-[#8b8b93]">
            No enquiries submitted yet.
          </p>
        ) : (
          <ul className="space-y-2.5 text-sm">
            {recentEnquiries.map((e) => (
              <li
                key={e.referenceId}
                className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#08080a] px-4 py-3"
              >
                <div>
                  <span className="font-mono text-xs text-[#22d3ee]">
                    {e.referenceId}
                  </span>
                  <span className="mx-2 text-[#8b8b93]">·</span>
                  <span className="text-white">{e.name}</span>
                  <span className="ml-2 text-xs text-[#8b8b93]">
                    ({e.projectType})
                  </span>
                </div>
                <span className="rounded-full border border-[#4f8cff]/40 bg-[#4f8cff]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#4f8cff]">
                  {e.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
