import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function AdminApplicationsPage() {
  const applications = await prisma.jobApplication.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-white">
          Job Applications
        </h1>
        <p className="mt-1 text-sm text-[#8b8b93]">
          Live candidate applications submitted from Careers ({applications.length}).
        </p>
      </div>

      <div className="overflow-x-auto rounded-[18px] border border-white/[0.08] bg-[#101012]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/[0.08] font-mono text-[11px] uppercase tracking-wider text-[#8b8b93]">
            <tr>
              <th className="px-5 py-3.5">Ref</th>
              <th className="px-5 py-3.5">Candidate</th>
              <th className="px-5 py-3.5">Role</th>
              <th className="px-5 py-3.5">Experience</th>
              <th className="px-5 py-3.5">Stage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {applications.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-8 text-center text-xs text-[#8b8b93]">
                  No job applications yet.
                </td>
              </tr>
            ) : (
              applications.map((row) => (
                <tr key={row.id} className="hover:bg-white/[0.02]">
                  <td className="px-5 py-4 font-mono text-xs text-[#22d3ee]">
                    <Link href={`/admin/applications/${row.id}`} className="hover:underline">
                      {row.referenceId}
                    </Link>
                  </td>
                  <td className="px-5 py-4">
                    <Link href={`/admin/applications/${row.id}`} className="block">
                      <div className="font-medium text-white hover:text-[#4f8cff]">
                        {row.fullName}
                      </div>
                      <div className="text-xs text-[#8b8b93]">{row.email}</div>
                    </Link>
                  </td>
                  <td className="px-5 py-4 text-[#f2f2f3]">{row.roleTitle}</td>
                  <td className="px-5 py-4 font-mono text-xs text-[#8b8b93]">
                    {row.totalExperience} yrs
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full border border-[#8b5cf6]/40 bg-[#8b5cf6]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#8b5cf6]">
                      {row.stage}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
