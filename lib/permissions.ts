export type StaffRole = 'SUPER_ADMIN' | 'ADMIN' | 'HR' | 'SALES' | 'VIEWER';

export type Permission =
  | 'enquiries:read'
  | 'enquiries:write'
  | 'enquiries:export'
  | 'enquiries:delete'
  | 'applications:read'
  | 'applications:write'
  | 'applications:download_resume'
  | 'applications:export'
  | 'applications:delete'
  | 'team:manage'
  | 'audit:read'
  | 'settings:manage';

const ROLE_PERMISSIONS: Record<StaffRole, readonly Permission[]> = {
  SUPER_ADMIN: [
    'enquiries:read',
    'enquiries:write',
    'enquiries:export',
    'enquiries:delete',
    'applications:read',
    'applications:write',
    'applications:download_resume',
    'applications:export',
    'applications:delete',
    'team:manage',
    'audit:read',
    'settings:manage',
  ],
  ADMIN: [
    'enquiries:read',
    'enquiries:write',
    'enquiries:export',
    'applications:read',
    'applications:write',
    'applications:download_resume',
    'applications:export',
    'audit:read',
  ],
  SALES: ['enquiries:read', 'enquiries:write'],
  HR: [
    'applications:read',
    'applications:write',
    'applications:download_resume',
  ],
  VIEWER: ['enquiries:read', 'applications:read'],
};

export function hasPermission(role: StaffRole, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function requirePermission(role: StaffRole, permission: Permission) {
  if (!hasPermission(role, permission)) {
    throw new Error(`Forbidden: missing permission ${permission}`);
  }
}
