import { NextResponse } from 'next/server';
import { db, schema } from '@/lib/db';
import { desc, like } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

interface Dimension { name: string; weight: number; }

function formatSalary(min: number | null, max: number | null): string {
  if (min != null && max != null) return `${min}k-${max}k`;
  if (min != null) return `${min}k+`;
  if (max != null) return `≤${max}k`;
  return '';
}

function jobRowToJob(row: typeof schema.jdJobs.$inferSelect) {
  return {
    id: row.id,
    title: row.title,
    dept: row.department ?? '',
    location: row.location ?? '',
    salary: formatSalary(row.salaryMin, row.salaryMax),
    brief: row.description?.slice(0, 100) ?? '',
    desc: row.description ?? '',
    tags: row.requirements?.slice(0, 5) ?? [],
    requirements: row.requirements ?? [],
    bonuses: row.niceToHave ?? [],
    dimensions: (row.dimensions ?? []) as Dimension[],
    resumes: { total: 0, analyzed: 0, recommended: 0, pending: 0, rejected: 0 },
    report: { time: row.createdAt ?? '', candidates: 0, recommended: 0 },
    created: row.createdAt?.slice(0, 10) ?? '',
    status: '招聘中',
    resumeCount: '0份',
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');
  const jobs = await (q
    ? db.select().from(schema.jdJobs).where(like(schema.jdJobs.title, `%${q}%`)).orderBy(desc(schema.jdJobs.createdAt))
    : db.select().from(schema.jdJobs).orderBy(desc(schema.jdJobs.createdAt))
  );
  const data = await Promise.all(
    jobs.map(async (row) => {
      const job = jobRowToJob(row);
      const tasks = await db
        .select()
        .from(schema.analysisTasks)
        .where(like(schema.analysisTasks.jdId, row.id));
      const totalResumes = tasks.reduce((s, t) => s + t.resumeCount, 0);
      const analyzedResumes = tasks.reduce(
        (s, t) => s + t.recommendCount + t.maybeCount + t.notRecommendCount,
        0,
      );
      const recommended = tasks.reduce((s, t) => s + t.recommendCount, 0);
      const pending = tasks.reduce((s, t) => s + t.maybeCount, 0);
      const rejected = tasks.reduce((s, t) => s + t.notRecommendCount, 0);
      job.resumes = { total: totalResumes, analyzed: analyzedResumes, recommended, pending, rejected };
      job.resumeCount = `${totalResumes}份`;
      if (tasks.length > 0) {
        const newest = tasks.reduce((a, b) => (a.createdAt > b.createdAt ? a : b));
        job.report = {
          time: newest.createdAt ?? '',
          candidates: newest.recommendCount + newest.maybeCount + newest.notRecommendCount,
          recommended: newest.recommendCount,
        };
      }
      return job;
    }),
  );
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();
  const id = uuidv4().replace(/-/g, '').slice(0, 32);
  let salaryMin: number | null = null;
  let salaryMax: number | null = null;
  if (body.salary) {
    const parts = (body.salary as string).replace(/k/gi, 'K').split('-');
    salaryMin = parseInt(parts[0]) || null;
    salaryMax = parts[1] ? parseInt(parts[1]) || null : null;
  }
  await db.insert(schema.jdJobs).values({
    id,
    title: body.title,
    department: body.dept || body.department,
    location: body.location,
    salaryMin,
    salaryMax,
    description: body.description || body.desc || body.brief,
    requirements: body.requirements || [],
    niceToHave: body.bonuses || body.niceToHave || [],
    dimensions: body.dimensions || [],
  });
  const rows = await db.select().from(schema.jdJobs).where(like(schema.jdJobs.id, id));
  return NextResponse.json(rows.length ? jobRowToJob(rows[0]) : null, { status: 201 });
}
