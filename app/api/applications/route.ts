import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { checkRateLimit } from '@/lib/rate-limit';
import {
  generateReferenceId,
  hashIp,
  sanitizeText,
  validateResumeMagicBytes,
} from '@/lib/security';
import { buildConfirmationEmailHtml, sendEmail } from '@/lib/email';

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = new Set(['pdf', 'doc', 'docx']);

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
    const ipHash = hashIp(ip);

    const ipLimit = checkRateLimit(`app:ip:${ipHash}`, 5);
    if (!ipLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many applications. Please try again later.' },
        { status: 429 }
      );
    }

    const formData = await req.formData();

    // Honeypot
    if (formData.get('honeypot')) {
      return NextResponse.json(
        { referenceId: 'APP-2026-0000', message: 'Application received.' },
        { status: 200 }
      );
    }

    const fullName = sanitizeText(String(formData.get('fullName') ?? ''));
    const email = sanitizeText(String(formData.get('email') ?? '')).toLowerCase();
    const phone = sanitizeText(String(formData.get('phone') ?? ''));
    const city = sanitizeText(String(formData.get('city') ?? ''));
    const roleTitle = sanitizeText(String(formData.get('role') ?? ''));
    const department = sanitizeText(String(formData.get('department') ?? ''));
    const employmentType = sanitizeText(
      String(formData.get('employmentType') ?? 'Full-time')
    );
    const workMode = sanitizeText(String(formData.get('workMode') ?? 'Remote'));
    const noticePeriod = sanitizeText(
      String(formData.get('noticePeriod') ?? '1 month')
    );
    const totalExperience = Number(formData.get('yearsExperience') ?? 0);
    const currentCompany = sanitizeText(
      String(formData.get('currentCompany') ?? '')
    );
    const currentRole = sanitizeText(String(formData.get('currentRole') ?? ''));
    const skillsRaw = String(formData.get('skills') ?? '[]');
    const skills: string[] = Array.isArray(JSON.parse(skillsRaw))
      ? JSON.parse(skillsRaw).map((s: unknown) => sanitizeText(String(s)))
      : [];

    if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !roleTitle) {
      return NextResponse.json(
        { error: 'Missing required candidate fields.' },
        { status: 400 }
      );
    }

    // Duplicate check (same email + role within 24h)
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const existing = await prisma.jobApplication.findFirst({
      where: { email, roleTitle, createdAt: { gte: since } },
      select: { id: true },
    });
    if (existing) {
      return NextResponse.json(
        { error: 'You have already applied for this role in the last 24 hours.' },
        { status: 409 }
      );
    }

    // Resume validation (extension + magic bytes + size)
    const file = formData.get('resume') as File | null;
    if (!file) {
      return NextResponse.json(
        { error: 'Resume file is required.' },
        { status: 400 }
      );
    }
    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: 'Resume exceeds 5 MB limit.' },
        { status: 400 }
      );
    }

    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    if (!ALLOWED_EXT.has(ext)) {
      return NextResponse.json(
        { error: 'Only PDF, DOC, or DOCX files are allowed.' },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (!validateResumeMagicBytes(buffer, ext)) {
      return NextResponse.json(
        { error: 'Invalid file signature.' },
        { status: 400 }
      );
    }

    const fileNameOnDisk = `${crypto.randomUUID()}.${ext}`;
    const storagePath = `resumes/${fileNameOnDisk}`;
    const referenceId = generateReferenceId('APP');

    // Save locally in .uploads/resumes for immediate preview/download
    const uploadDir = path.join(process.cwd(), '.uploads', 'resumes');
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, fileNameOnDisk), buffer);

    await prisma.jobApplication.create({
      data: {
        referenceId,
        roleTitle,
        department: department || null,
        employmentType,
        workMode,
        fullName,
        email,
        phone,
        city,
        noticePeriod,
        totalExperience: Number.isFinite(totalExperience) ? totalExperience : 0,
        currentCompany,
        currentRole,
        skills,
        education: sanitizeText(String(formData.get('education') ?? '')),
        portfolioUrl: sanitizeText(String(formData.get('portfolioUrl') ?? '')) || null,
        githubUrl: sanitizeText(String(formData.get('githubUrl') ?? '')) || null,
        linkedinUrl: sanitizeText(String(formData.get('linkedinUrl') ?? '')) || null,
        otherUrl: sanitizeText(String(formData.get('dribbbleUrl') ?? '')) || null,
        coverNote: sanitizeText(String(formData.get('coverNote') ?? '')) || null,
        resumeStoragePath: storagePath,
        resumeFileName: sanitizeText(file.name),
        resumeSize: file.size,
        resumeMime: file.type || 'application/octet-stream',
        ipHash,
        userAgent: req.headers.get('user-agent')?.slice(0, 250) ?? null,
      },
    });

    await sendEmail({
      to: email,
      subject: `Application received: ${roleTitle} (${referenceId})`,
      html: buildConfirmationEmailHtml(
        'Application Received',
        referenceId,
        `Thank you, ${fullName}. We have received your application for ${roleTitle} and will review it shortly.`
      ),
    });

    return NextResponse.json(
      { referenceId, message: 'Application received.' },
      { status: 201 }
    );
  } catch (err) {
    console.error('[POST /api/applications]', err);
    return NextResponse.json(
      { error: 'Unable to process application right now.' },
      { status: 500 }
    );
  }
}
