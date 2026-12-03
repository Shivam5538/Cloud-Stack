import React from 'react';

export default function AdminTeamPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-white">Team</h1>
        <p className="mt-1 text-sm text-[#8b8b93]">
          Invite staff members, assign RBAC roles, and manage active access (SUPER_ADMIN only).
        </p>
      </div>
      <div className="rounded-[18px] border border-white/[0.08] bg-[#101012] p-6 text-sm text-[#8b8b93]">
        Staff invitations and role management connect to <code className="text-[#f2f2f3]">StaffUser</code> via Supabase Auth Admin API.
      </div>
    </div>
  );
}
