import fs from 'fs/promises';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const app = await prisma.jobApplication.findUnique({
      where: { id },
      select: {
        referenceId: true,
        fullName: true,
        email: true,
        roleTitle: true,
        resumeStoragePath: true,
        resumeFileName: true,
        resumeMime: true,
        deletedAt: true,
      },
    });

    if (!app || app.deletedAt) {
      return NextResponse.json({ error: 'Resume not found.' }, { status: 404 });
    }

    const fileNameOnDisk = path.basename(app.resumeStoragePath);
    const filePath = path.join(
      process.cwd(),
      '.uploads',
      'resumes',
      fileNameOnDisk
    );

    const fileBuffer = await fs.readFile(filePath).catch(() => null);
    if (!fileBuffer) {
      const html = `<!doctype html>
<html><head><meta charset="utf-8"><title>${app.resumeFileName}</title>
<style>body{background:#08080a;color:#f2f2f3;font-family:system-ui,sans-serif;padding:40px;max-width:680px;margin:0 auto;line-height:1.6}
.card{background:#101012;border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px}
.mono{font-family:monospace;font-size:12px;color:#22d3ee}</style></head>
<body><div class="card">
<p class="mono">${app.referenceId} · ${app.resumeFileName}</p>
<h1>${app.fullName}</h1>
<p><strong>Role:</strong> ${app.roleTitle}<br><strong>Email:</strong> ${app.email}</p>
<p style="color:#8b8b93;font-size:13px">Note: This application was submitted before local resume disk storage was enabled. New submissions store and stream the full uploaded PDF/DOCX file.</p>
</div></body></html>`;
      return new NextResponse(html, {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': app.resumeMime || 'application/pdf',
        'Content-Disposition': `inline; filename="${encodeURIComponent(
          app.resumeFileName
        )}"`,
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (err) {
    console.error('[GET /api/admin/applications/[id]/resume]', err);
    return NextResponse.json(
      { error: 'Unable to load resume.' },
      { status: 500 }
    );
  }
}
