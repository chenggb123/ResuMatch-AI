import { NextResponse } from 'next/server';
import { db, schema } from '@/lib/db';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: Request) {
  const formData = await request.formData();
  const jdId = formData.get('jdId') as string | null;
  const files = formData.getAll('files') as File[];

  if (!files.length) {
    return NextResponse.json({ ok: false, message: '请上传文件' }, { status: 400 });
  }

  // Create task
  const taskId = uuidv4().replace(/-/g, '').slice(0, 32);
  await db.insert(schema.analysisTasks).values({
    id: taskId,
    jdId: jdId ?? '',
    status: 'pending',
    resumeCount: files.length,
    recommendCount: 0,
    maybeCount: 0,
    notRecommendCount: 0,
    errorCount: 0,
  });

  // Create upload directory
  const uploadDir = path.join(process.cwd(), 'public', 'uploads', taskId);
  if (!existsSync(uploadDir)) {
    await mkdir(uploadDir, { recursive: true });
  }

  // Save files and create resume records
  const resumes: { id: string; name: string; status: string }[] = [];
  for (const file of files) {
    const resumeId = uuidv4().replace(/-/g, '').slice(0, 32);
    const ext = path.extname(file.name);
    const safeName = `${resumeId}${ext}`;
    const filePath = path.join(uploadDir, safeName);

    const bytes = await file.arrayBuffer();
    await writeFile(filePath, Buffer.from(bytes));

    // Determine status based on extension
    const isPdf = ext.toLowerCase() === '.pdf';
    const isDocx = ext.toLowerCase() === '.docx';

    await db.insert(schema.resumes).values({
      id: resumeId,
      taskId,
      fileName: file.name,
      filePath: `/uploads/${taskId}/${safeName}`,
      fileSize: bytes.byteLength,
      status: isPdf || isDocx ? 'parsed' : 'parse_failed',
      overallScore: null,
      recommendation: null,
      aiComment: '',
      strengths: [],
      weaknesses: [],
    });

    resumes.push({
      id: resumeId,
      name: file.name,
      status: isPdf || isDocx ? 'parsed' : 'parse_failed',
    });
  }

  // Log task creation
  await db.insert(schema.analysisLogs).values({
    id: uuidv4().replace(/-/g, '').slice(0, 32),
    taskId,
    step: '0',
    message: `任务已创建，共 ${files.length} 份简历`,
    level: 'info',
  });

  return NextResponse.json({
    ok: true,
    taskId,
    resumes,
  });
}
