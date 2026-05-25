import { NextResponse } from 'next/server';
import { db, schema } from '@/lib/db';
import { eq, desc } from 'drizzle-orm';

function toLocalTime(utcStr: string): string {
  if (!utcStr) return '';
  const [datePart, timePart] = utcStr.split(' ');
  if (!datePart || !timePart) return utcStr;
  const [y, m, d] = datePart.split('-').map(Number);
  const [h, min, s = '0'] = timePart.split(':').map(Number);
  const ms = Date.UTC(y, m - 1, d, h, min, Number(s)) + 8 * 3600 * 1000;
  const cst = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${cst.getUTCFullYear()}-${pad(cst.getUTCMonth() + 1)}-${pad(cst.getUTCDate())} ${pad(cst.getUTCHours())}:${pad(cst.getUTCMinutes())}`;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: jdId } = await params;
  const tasks = await db
    .select()
    .from(schema.analysisTasks)
    .where(eq(schema.analysisTasks.jdId, jdId))
    .orderBy(desc(schema.analysisTasks.createdAt));
  const data = tasks.map((t) => ({
    id: t.id,
    date: toLocalTime(t.createdAt ?? ''),
    status: (t.status === 'completed' || t.status === 'failed' ? t.status : 'completed') as 'completed' | 'failed',
    stats: {
      resumes: t.resumeCount,
      recommended: t.recommendCount,
      pending: t.maybeCount,
      rejected: t.notRecommendCount,
      error: t.errorCount || undefined,
      duration: t.durationSeconds ? `${Math.round(t.durationSeconds / 60)}分` : '',
    },
  }));
  return NextResponse.json(data);
}
