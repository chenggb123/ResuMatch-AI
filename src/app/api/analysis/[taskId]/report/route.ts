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
  { params }: { params: Promise<{ taskId: string }> },
) {
  const { taskId } = await params;
  const taskRows = await db.select().from(schema.analysisTasks).where(eq(schema.analysisTasks.id, taskId));
  if (!taskRows.length) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  const task = taskRows[0];

  const jdRows = await db.select().from(schema.jdJobs).where(eq(schema.jdJobs.id, task.jdId));
  const jd = jdRows[0];

  function formatSalary(min: number | null, max: number | null): string {
    if (min != null && max != null) return `${min}k-${max}k`;
    if (min != null) return `${min}k+`;
    if (max != null) return `≤${max}k`;
    return '';
  }

  const resumes = await db
    .select()
    .from(schema.resumes)
    .where(eq(schema.resumes.taskId, taskId));

  const resumeIds = resumes.map((r) => r.id);

  // Batch fetch all scores and keywords
  const allScores = resumeIds.length > 0
    ? await db.select().from(schema.resumeScores).where(eq(schema.resumeScores.resumeId, resumeIds[0]))
    : [];
  // Since we can't use inArray easily, query one by one
  const scoresByResume: Record<string, number[]> = {};
  for (const id of resumeIds) {
    const s = await db.select().from(schema.resumeScores).where(eq(schema.resumeScores.resumeId, id));
    scoresByResume[id] = s.map((x) => x.score);
  }

  // Fetch keywords
  const keywordsByResume: Record<string, { n: string; m: boolean }[]> = {};
  for (const id of resumeIds) {
    const kws = await db.select().from(schema.resumeKeywords).where(eq(schema.resumeKeywords.resumeId, id));
    keywordsByResume[id] = kws.map((k) => ({ n: k.keyword, m: !!k.matched }));
  }

  const gradeMap: Record<string, 'recommended' | 'pending' | 'rejected' | 'error'> = {
    recommend: 'recommended',
    maybe: 'pending',
    not_recommend: 'rejected',
  };

  const candidates = resumes
    .sort((a, b) => (b.overallScore ?? 0) - (a.overallScore ?? 0))
    .map((r) => ({
      name: (r.parsedInfo as { name?: string } | null)?.name ?? r.fileName,
      brief: '',
      score: r.overallScore ?? 0,
      phone: (r.parsedInfo as { phone?: string } | null)?.phone ?? '',
      email: (r.parsedInfo as { email?: string } | null)?.email ?? '',
      comment: r.aiComment ?? '',
      advice: r.interviewSuggestions ?? '',
      keywords: keywordsByResume[r.id] ?? [],
      scores: scoresByResume[r.id] ?? [],
      grade: r.status === 'analysis_failed' ? 'error' : (gradeMap[r.recommendation ?? ''] ?? 'pending'),
      status: r.status ?? '',
    }));

  const dimRows = await db.select().from(schema.taskDimensions).where(eq(schema.taskDimensions.taskId, taskId));

  const rc = task.recommendCount ?? 0;
  const mc = task.maybeCount ?? 0;
  const nc = task.notRecommendCount ?? 0;
  const ec = task.errorCount ?? 0;
  const total = task.resumeCount ?? 0;

  const overall = `本次共评估 ${total} 份简历，其中推荐 ${rc} 人，待定 ${mc} 人，淘汰 ${nc} 人${ec > 0 ? `，异常 ${ec} 人` : ''}。${jd?.title ? `岗位「${jd.title}」的筛选工作已完成。` : ''}`;

  const insights: string[] = [];
  if (rc > 0) insights.push(`推荐候选人 ${rc} 人，综合匹配度高，建议优先安排面试`);
  if (mc > 0) insights.push(`待定候选人 ${mc} 人，部分条件匹配，可进一步沟通了解`);
  if (nc > 0) insights.push(`淘汰候选人 ${nc} 人，与岗位要求匹配度较低`);
  if (ec > 0) insights.push(`异常简历 ${ec} 份，需检查文件格式后重新上传`);

  const advices: string[] = [];
  if (rc > 0) advices.push(`优先安排推荐候选人面试，建议在 3 个工作日内发出邀约`);
  if (mc > 0) advices.push(`待定候选人可安排初步电话沟通，进一步评估匹配度`);
  advices.push(`建议结合面试结果持续优化评估维度和权重配置`);

  const report = {
    title: jd?.title ?? '',
    dept: jd?.department ?? '',
    salary: formatSalary(jd?.salaryMin ?? null, jd?.salaryMax ?? null),
    location: jd?.location ?? '',
    time: toLocalTime(task.createdAt ?? ''),
    duration: task.durationSeconds ? `${Math.floor(task.durationSeconds / 60)}分${task.durationSeconds % 60}秒` : '',
    stats: [total, rc, mc, nc, ec],
    analysis: {
      overall,
      insights,
      advice: advices,
      jdAdjust: '根据本次筛选结果，建议根据实际面试反馈调整评估维度和权重，以更精准地匹配岗位需求。',
    },
    candidates,
    dimensions: dimRows.map((d) => ({ name: d.dimensionName, weight: d.weight })),
  };

  return NextResponse.json(report);
}
