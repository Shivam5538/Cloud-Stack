import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function AdminEnquiriesPage() {
  const enquiries = await prisma.projectEnquiry.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-white">
          Project Enquiries
        </h1>
        <p className="mt-1 text-sm text-[#8b8b93]">
          Live client enquiries submitted from the website ({enquiries.length}).
        </p>
      </div>

      <div className="overflow-x-auto rounded-[18px] border border-white/[0.08] bg-[#101012]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/[0.08] font-mono text-[11px] uppercase tracking-wider text-[#8b8b93]">
            <tr>
              <th className="px-5 py-3.5">Ref</th>
              <th className="px-5 py-3.5">Client</th>
              <th className="px-5 py-3.5">Project Type</th>
              <th className="px-5 py-3.5">Budget</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {enquiries.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-8 text-center text-xs text-[#8b8b93]">
                  No project enquiries yet.
                </td>
              </tr>
            ) : (
              enquiries.map((row) => (
                <tr key={row.id} className="hover:bg-white/[0.02]">
                  <td className="px-5 py-4 font-mono text-xs text-[#22d3ee]">
                    <Link href={`/admin/enquiries/${row.id}`} className="hover:underline">
                      {row.referenceId}
                    </Link>
                  </td>
                  <td className="px-5 py-4">
                    <Link href={`/admin/enquiries/${row.id}`} className="block">
                      <div className="font-medium text-white hover:text-[#4f8cff]">
                        {row.name}
                      </div>
                      <div className="text-xs text-[#8b8b93]">
                        {row.email}
                        {row.company ? ` · ${row.company}` : ''}
                      </div>
                    </Link>
                  </td>
                  <td className="px-5 py-4 text-[#f2f2f3]">{row.projectType}</td>
                  <td className="px-5 py-4 font-mono text-xs text-[#8b8b93]">
                    {row.budgetRange}
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full border border-[#4f8cff]/40 bg-[#4f8cff]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#4f8cff]">
                      {row.status}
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
