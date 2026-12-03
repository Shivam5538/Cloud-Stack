import { prisma } from '@/lib/prisma';
import { hashIp } from '@/lib/security';

export type AuditActionType =
  | 'LOGIN'
  | 'LOGOUT'
  | 'VIEW'
  | 'STATUS_CHANGE'
  | 'ASSIGN'
  | 'NOTE_ADDED'
  | 'EXPORT'
  | 'DELETE'
  | 'DOWNLOAD_RESUME'
  | 'ROLE_CHANGE'
  | 'CREATE';

interface LogAuditInput {
  actorId?: string | null;
  action: AuditActionType;
  entityType: string;
  entityId?: string | null;
  metadata?: Record<string, unknown>;
  ip?: string;
  userAgent?: string | null;
}

export async function logAudit({
  actorId,
  action,
  entityType,
  entityId,
  metadata,
  ip,
  userAgent,
}: LogAuditInput) {
  try {
    await prisma.auditLog.create({
      data: {
        actorId: actorId ?? null,
        action,
        entityType,
        entityId: entityId ?? null,
        metadata: metadata ? (metadata as object) : undefined,
        ipHash: ip ? hashIp(ip) : null,
        userAgent: userAgent?.slice(0, 250) ?? null,
      },
    });
  } catch (err) {
    console.error('[AuditLog error]', err);
  }
}
