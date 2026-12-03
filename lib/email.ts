interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: SendEmailParams) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || 'Cloud Stack <hello@cloudstack.dev>';

  if (!apiKey) {
    // Dev fallback: log without personal data
    console.info(`[Email skipped - no RESEND_API_KEY] Subject: ${subject}`);
    return;
  }

  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from, to, subject, html }),
    });
  } catch (err) {
    console.error('[Email error]', err);
  }
}

export function buildConfirmationEmailHtml(
  title: string,
  referenceId: string,
  body: string
): string {
  return `
    <div style="background:#08080a;color:#f2f2f3;font-family:system-ui,-apple-system,sans-serif;padding:32px;border-radius:16px;">
      <p style="font-family:monospace;font-size:11px;letter-spacing:0.15em;color:#4f8cff;text-transform:uppercase;margin:0 0 12px;">Cloud Stack</p>
      <h1 style="font-size:22px;font-weight:600;margin:0 0 12px;">${title}</h1>
      <p style="color:#8b8b93;font-size:14px;line-height:1.6;margin:0 0 20px;">${body}</p>
      <div style="background:#101012;border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:14px 18px;display:inline-block;">
        <span style="font-family:monospace;font-size:11px;color:#8b8b93;">Reference ID: </span>
        <strong style="font-family:monospace;font-size:13px;color:#22d3ee;">${referenceId}</strong>
      </div>
    </div>
  `;
}
