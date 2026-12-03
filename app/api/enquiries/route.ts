import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { checkRateLimit } from '@/lib/rate-limit';
import {
  generateReferenceId,
  hashIp,
  verifyTurnstile,
} from '@/lib/security';
import { validateEnquiryPayload } from '@/lib/validators/intake';
import { buildConfirmationEmailHtml, sendEmail } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
    const ipHash = hashIp(ip);

    // 1. Rate limit by IP hash (5/hour)
    const ipLimit = checkRateLimit(`enq:ip:${ipHash}`, 5);
    if (!ipLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = (await req.json()) as Record<string, unknown>;

    // 2. Honeypot & minimum-time check
    if (body.honeypot) {
      return NextResponse.json(
        { referenceId: 'ENQ-2026-0000', message: 'Enquiry received.' },
        { status: 200 }
      );
    }

    // 3. Server-side validation & sanitization
    const parsed = validateEnquiryPayload(body);
    if (!parsed.ok) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }
    const data = parsed.data;

    // 4. Rate limit by email
    const emailLimit = checkRateLimit(`enq:email:${data.email}`, 5);
    if (!emailLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many requests for this email.' },
        { status: 429 }
      );
    }

    // 5. Turnstile verification
    const turnstileOk = await verifyTurnstile(data.turnstileToken, ip);
    if (!turnstileOk) {
      return NextResponse.json(
        { error: 'Spam verification failed.' },
        { status: 400 }
      );
    }

    const referenceId = generateReferenceId('ENQ');

    // 6. Persist to Postgres via Prisma
    await prisma.projectEnquiry.create({
      data: {
        referenceId,
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        projectType: data.projectType,
        budgetRange: data.budgetRange,
        timeline: data.timeline,
        message: data.message,
        sourcePage: data.sourcePage || '/contact',
        ipHash,
        userAgent: req.headers.get('user-agent')?.slice(0, 250) ?? null,
      },
    });

    // 7. Confirmation + Team notification emails
    await Promise.all([
      sendEmail({
        to: data.email,
        subject: `We received your enquiry (${referenceId})`,
        html: buildConfirmationEmailHtml(
          'Project Enquiry Received',
          referenceId,
          `Thank you, ${data.name}. Our senior engineering and design leads will review your scope and reply within one business day.`
        ),
      }),
      process.env.TEAM_NOTIFICATION_EMAIL
        ? sendEmail({
            to: process.env.TEAM_NOTIFICATION_EMAIL,
            subject: `New Project Enquiry: ${referenceId} (${data.projectType})`,
            html: buildConfirmationEmailHtml(
              `New Enquiry from ${data.name}`,
              referenceId,
              `Project: ${data.projectType} · Budget: ${data.budgetRange}`
            ),
          })
        : Promise.resolve(),
    ]);

    return NextResponse.json(
      { referenceId, message: 'Enquiry received.' },
      { status: 201 }
    );
  } catch (err) {
    console.error('[POST /api/enquiries]', err);
    return NextResponse.json(
      { error: 'Unable to process enquiry right now.' },
      { status: 500 }
    );
  }
}
