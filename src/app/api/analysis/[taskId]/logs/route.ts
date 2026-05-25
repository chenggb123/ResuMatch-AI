import { NextResponse } from 'next/server';
import { db, schema } from '@/lib/db';
import { eq, asc } from 'drizzle-orm';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ taskId: string }> },
) {
  const { taskId } = await params;
  const logs = await db
    .select()
    .from(schema.analysisLogs)
    .where(eq(schema.analysisLogs.taskId, taskId))
    .orderBy(asc(schema.analysisLogs.createdAt));
  return NextResponse.json(logs);
}
