import { sanitizeText } from '@/lib/security';

export interface EnquiryInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  projectType: string;
  budgetRange: string;
  timeline?: string;
  message: string;
  sourcePage?: string;
  honeypot?: string;
  turnstileToken?: string;
  submittedAtMs?: number;
}

export function validateEnquiryPayload(
  raw: Record<string, unknown>
): { ok: true; data: EnquiryInput } | { ok: false; error: string } {
  const name = sanitizeText(String(raw.name ?? ''));
  const email = sanitizeText(String(raw.email ?? '')).toLowerCase();
  const projectType = sanitizeText(String(raw.projectType ?? ''));
  const budgetRange = sanitizeText(String(raw.budgetRange ?? ''));
  const message = sanitizeText(String(raw.message ?? ''));

  if (name.length < 2 || name.length > 120) {
    return { ok: false, error: 'Invalid name.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
    return { ok: false, error: 'Invalid email address.' };
  }
  if (!projectType || projectType.length > 80) {
    return { ok: false, error: 'Invalid project type.' };
  }
  if (!budgetRange || budgetRange.length > 80) {
    return { ok: false, error: 'Invalid budget range.' };
  }
  if (message.length < 10 || message.length > 3000) {
    return { ok: false, error: 'Message must be 10–3000 characters.' };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      phone: raw.phone ? sanitizeText(String(raw.phone)).slice(0, 30) : undefined,
      company: raw.company ? sanitizeText(String(raw.company)).slice(0, 120) : undefined,
      projectType,
      budgetRange,
      timeline: raw.timeline ? sanitizeText(String(raw.timeline)).slice(0, 80) : undefined,
      message,
      sourcePage: raw.sourcePage ? sanitizeText(String(raw.sourcePage)).slice(0, 120) : undefined,
      honeypot: raw.honeypot ? String(raw.honeypot) : '',
      turnstileToken: raw.turnstileToken ? String(raw.turnstileToken) : undefined,
      submittedAtMs: typeof raw.submittedAtMs === 'number' ? raw.submittedAtMs : undefined,
    },
  };
}
