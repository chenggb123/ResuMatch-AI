import { NextResponse } from 'next/server';
import { db, schema } from '@/lib/db';
import { eq, desc } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';
import { runAnalysis } from '@/lib/analyze-resume';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: jdId } = await params;

  // Find the most recent pending/running task created by upload
  const tasks = await db
    .select()
    .from(schema.analysisTasks)
    .where(eq(schema.analysisTasks.jdId, jdId))
    .orderBy(desc(schema.analysisTasks.createdAt));

  const pendingTask = tasks.find((t) =>
    ['pending', 'running'].includes(t.status),
  );

  if (!pendingTask) {
    return NextResponse.json(
      { ok: false, message: '没有待分析的简历，请先上传文件' },
      { status: 400 },
    );
  }

  // Verify there are parsed resumes to analyze
  const resumes = await db
    .select()
    .from(schema.resumes)
    .where(eq(schema.resumes.taskId, pendingTask.id));
  const parsedResumes = resumes.filter((r) => r.status === 'parsed');
  if (parsedResumes.length === 0) {
    return NextResponse.json(
      { ok: false, message: '没有待分析的简历，请先上传文件' },
      { status: 400 },
    );
  }

  // Run analysis in background (don't await)
  runAnalysis(pendingTask.id, jdId).catch((err) => {
    console.error('Analysis failed:', err);
  });

  return NextResponse.json({ id: pendingTask.id, status: 'running' });
}
