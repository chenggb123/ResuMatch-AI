import { NextResponse } from 'next/server';
import { db, schema } from '@/lib/db';
import { eq, asc } from 'drizzle-orm';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ taskId: string }> },
) {
  const { taskId } = await params;
  const resumes = await db
    .select()
    .from(schema.resumes)
    .where(eq(schema.resumes.taskId, taskId))
    .orderBy(asc(schema.resumes.uploadedAt));

  const data = resumes.map((r) => {
    const gradeMap: Record<string, 'recommended' | 'pending' | 'rejected' | 'error'> = {
      recommend: 'recommended',
      maybe: 'pending',
      not_recommend: 'rejected',
    };
    return {
      name: (r.parsedInfo as Record<string, unknown> | null)?.name ?? r.fileName,
      fileName: r.fileName,
      brief: '',
      score: r.overallScore ?? 0,
      comment: r.aiComment ?? '',
      grade: r.status === 'analysis_failed' ? 'error' : (gradeMap[r.recommendation ?? ''] ?? 'pending'),
      status: r.status ?? '',
    };
  });

  return NextResponse.json(data);
}
