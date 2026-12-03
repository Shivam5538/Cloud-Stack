import React from 'react';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-white">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[#8b8b93]">
          Configure notification emails, data retention windows, and spam protection.
        </p>
      </div>
      <div className="rounded-[18px] border border-white/[0.08] bg-[#101012] p-6 text-sm text-[#8b8b93]">
        Security headers, private resume storage, and rate limits are active.
      </div>
    </div>
  );
}
