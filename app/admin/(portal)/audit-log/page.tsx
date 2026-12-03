import React from 'react';

export default function AdminAuditLogPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-white">
          Audit Log
        </h1>
        <p className="mt-1 text-sm text-[#8b8b93]">
          Immutable record of staff logins, status changes, exports, and resume downloads.
        </p>
      </div>
      <div className="rounded-[18px] border border-white/[0.08] bg-[#101012] p-6 text-sm text-[#8b8b93]">
        Events are recorded via <code className="text-[#f2f2f3]">logAudit()</code> in <code className="text-[#f2f2f3]">lib/audit.ts</code>.
      </div>
    </div>
  );
}
