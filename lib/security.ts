import crypto from 'crypto';

/**
 * Hash IP addresses with a server-side salt so raw IPs are never stored.
 */
export function hashIp(ip: string): string {
  const salt = process.env.IP_HASH_SALT || 'cloud-stack-dev-salt';
  return crypto.createHmac('sha256', salt).update(ip).digest('hex');
}

/**
 * Strip control characters and angle brackets to prevent stored XSS.
 */
export function sanitizeText(input: string): string {
  return input
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim();
}

/**
 * Verify Cloudflare Turnstile token if TURNSTILE_SECRET_KEY is configured.
 */
export async function verifyTurnstile(
  token: string | undefined,
  ip: string
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Skipped in local dev when key is unset
  if (!token) return false;

  try {
    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      }
    );
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

/**
 * Validate PDF, DOC, or DOCX by magic bytes (file signature).
 */
export function validateResumeMagicBytes(buffer: Buffer, ext: string): boolean {
  if (buffer.length < 4) return false;
  const hex = buffer.subarray(0, 4).toString('hex').toLowerCase();

  if (ext === 'pdf') {
    return buffer.subarray(0, 4).toString('ascii') === '%PDF';
  }
  if (ext === 'docx') {
    // ZIP container: PK\x03\x04
    return hex === '504b0304';
  }
  if (ext === 'doc') {
    // OLE2 Compound Document: D0 CF 11 E0
    return hex === 'd0cf11e0';
  }
  return false;
}

export function generateReferenceId(prefix: 'ENQ' | 'APP'): string {
  const year = new Date().getFullYear();
  const rand = crypto.randomInt(1000, 9999);
  return `${prefix}-${year}-${rand}`;
}
