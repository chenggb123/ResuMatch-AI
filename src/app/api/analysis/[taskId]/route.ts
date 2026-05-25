import { NextResponse } from 'next/server';
import { db, schema } from '@/lib/db';
import { eq, inArray } from 'drizzle-orm';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ taskId: string }> },
) {
  const { taskId } = await params;
  const rows = await db.select().from(schema.analysisTasks).where(eq(schema.analysisTasks.id, taskId));
  if (!rows.length) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  const t = rows[0];
  return NextResponse.json({
    id: t.id,
    status: t.status,
    resumeCount: t.resumeCount,
    recommendCount: t.recommendCount,
    maybeCount: t.maybeCount,
    notRecommendCount: t.notRecommendCount,
    errorCount: t.errorCount,
    durationSeconds: t.durationSeconds,
    createdAt: t.createdAt,
    completedAt: t.completedAt,
  });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ taskId: string }> },
) {
  const { taskId } = await params;

  // Get all resume IDs for this task
  const resumes = await db
    .select({ id: schema.resumes.id })
    .from(schema.resumes)
    .where(eq(schema.resumes.taskId, taskId));
  const resumeIds = resumes.map((r) => r.id);

  if (resumeIds.length > 0) {
    // Cascade delete: scores → keywords → resumes
    await db.delete(schema.resumeScores).where(inArray(schema.resumeScores.resumeId, resumeIds));
    await db.delete(schema.resumeKeywords).where(inArray(schema.resumeKeywords.resumeId, resumeIds));
    await db.delete(schema.resumes).where(eq(schema.resumes.taskId, taskId));
  }

  // Delete logs and dimensions linked to the task
  await db.delete(schema.analysisLogs).where(eq(schema.analysisLogs.taskId, taskId));
  await db.delete(schema.taskDimensions).where(eq(schema.taskDimensions.taskId, taskId));

  // Delete the task itself
  await db.delete(schema.analysisTasks).where(eq(schema.analysisTasks.id, taskId));

  return NextResponse.json({ ok: true });
}
