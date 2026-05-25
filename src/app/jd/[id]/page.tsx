'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import AppLayout from '@/components/layout/AppLayout';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { TagPill } from '@/components/ui/Tag';
import TaskCard from '@/components/jd/TaskCard';
import { getJobById, getTasksByJobId, getTaskResumes, deleteJob, deleteTask } from '@/services/data';
import ResumeListModal from '@/components/analysis/ResumeListModal';
import DeleteConfirmModal from '@/components/analysis/DeleteConfirmModal';
import type { ScreeningTask, Job, Candidate } from '@/types';

function scoreColor(s: number): string {
  if (s >= 85) return 'bg-[#E1F5EE] text-[#0F6E56]';
  if (s >= 60) return 'bg-[#FFF8E1] text-[#BA7517]';
  return 'bg-[#FCEBEB] text-[#A32D2D]';
}

function gradeBadge(grade: string) {
  const cls = 'inline-block rounded px-1.5 py-0.5 text-[11px] font-medium';
  switch (grade) {
    case 'recommended': return <span className={`${cls} bg-[#E1F5EE] text-[#2E8B66]`}>&#9733;推荐</span>;
    case 'pending': return <span className={`${cls} bg-[#FFF8E1] text-[#B8860B]`}>&#9678;待定</span>;
    case 'rejected': return <span className={`${cls} bg-[#FCEBEB] text-[#C53030]`}>&#10007;不推荐</span>;
    case 'error': return <span className={`${cls} bg-[#F0F0F0] text-[#666]`}>&#9888;异常</span>;
    default: return null;
  }
}

export default function JdDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [tasks, setTasks] = useState<ScreeningTask[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<ScreeningTask | null>(null);
  const [deleteJobConfirm, setDeleteJobConfirm] = useState(false);
  const [resumeTarget, setResumeTarget] = useState<ScreeningTask | null>(null);
  const [resumeList, setResumeList] = useState<Candidate[]>([]);

  useEffect(() => {
    const id = params.id as string;
    getJobById(id).then((j) => setJob(j ?? null));
    getTasksByJobId(id).then(setTasks);
  }, [params.id]);

  useEffect(() => {
    if (resumeTarget) {
      getTaskResumes(String(resumeTarget.id)).then(setResumeList);
    }
  }, [resumeTarget]);

  if (!job) {
    return (
      <AppLayout currentPath="/">
        <div className="text-center py-16 text-[#888]">岗位不存在</div>
      </AppLayout>
    );
  }

  const handleViewReport = (task: ScreeningTask) => {
    router.push(`/report?jd=${job.id}`);
  };

  const handleViewResumes = (task: ScreeningTask) => {
    setResumeTarget(task);
  };

  const handleDeleteTask = (task: ScreeningTask) => {
    setDeleteTarget(task);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteTask(deleteTarget.id);
    setTasks((prev) => prev.filter((t) => t.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const handleDeleteJob = async () => {
    await deleteJob(job.id);
    router.push('/');
  };

  if (!job) {
    return (
      <AppLayout currentPath="/">
        <div className="text-center py-16 text-[#888]">加载中...</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      currentPath={`/jd/${job.id}`}
      breadcrumbs={[
        { label: '首页', href: '/' },
        { label: '岗位管理', href: '/' },
        { label: job.title },
      ]}
    >
      {/* Back link */}
      <div className="mb-4">
        <a href="/" className="text-[#0F6E56] text-sm inline-flex items-center gap-1">
          ← 返回岗位列表
        </a>
      </div>

      {/* Job Header */}
      <Card className="mb-6">
        <div className="flex justify-between items-center flex-wrap gap-3">
          <div>
            <h1 className="text-[24px] font-medium leading-tight">{job.title}</h1>
            <p className="text-sm text-[#666] mt-1">
              {job.dept} <span className="text-[#888]">|</span> {job.salary} <span className="text-[#888]">|</span> {job.location}
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="primary" size="sm" onClick={() => router.push(`/upload?jd=${job.id}`)}>
              + 新建简历筛选任务
            </Button>
          </div>
        </div>
      </Card>

      {/* JD Details Card */}
      <Card className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium">JD 详细信息</h2>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => router.push(`/jd/${job.id}/edit`)}>
              编辑JD
            </Button>
            <Button variant="danger" size="sm" onClick={() => setDeleteJobConfirm(true)}>
              删除
            </Button>
          </div>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
          {[
            { label: '所属部门', value: job.dept },
            { label: '工作地点', value: job.location },
            { label: '薪资范围', value: job.salary },
            { label: '简历数量', value: job.resumeCount || `${job.resumes.total}份` },
            { label: '创建时间', value: job.created || job.report.time },
            { label: '推荐阈值', value: '≥ 80分' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 py-2 border-b border-[#F0F0F0] last:border-b-0">
              <span className="text-xs text-[#888] min-w-[80px] flex-shrink-0">{item.label}</span>
              <span className="text-sm font-medium text-[#1A1A1A]">{item.value}</span>
            </div>
          ))}
        </div>

        <hr className="border-t border-[#C3EBDD] my-4" />

        {/* Job Description */}
        <div className="mb-4">
          <h3 className="text-base font-medium mb-3">岗位描述</h3>
          <p className="text-sm leading-relaxed text-[#666]">
            {job.desc || job.brief}
          </p>
        </div>

        {/* Requirements / Bonuses / Dimensions */}
        <div className="mt-4 flex flex-col gap-2">
          {/* Requirements accordion */}
          {job.requirements && (
            <details className="border border-[#F0F0F0] rounded-lg overflow-hidden hover:shadow-sm transition-shadow">
              <summary className="flex items-center gap-2 w-full px-4 py-3.5 bg-white cursor-pointer text-sm font-medium text-[#1A1A1A] hover:bg-gray-50 [&::-webkit-details-marker]:hidden">
                <span className="flex-1">📋 必要要求</span>
                <span className="text-xs text-[#888] bg-gray-50 px-2 py-0.5 rounded-full font-normal">{job.requirements.length}项</span>
                <svg className="text-[#888] flex-shrink-0 transition-transform" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 6l4 4 4-4"/>
                </svg>
              </summary>
              <div className="px-4 pb-4">
                <div className="flex gap-2 flex-wrap">
                  {job.requirements.map((r) => (
                    <TagPill key={r} variant="success">{r}</TagPill>
                  ))}
                </div>
              </div>
            </details>
          )}

          {/* Bonuses accordion */}
          {job.bonuses && (
            <details className="border border-[#F0F0F0] rounded-lg overflow-hidden hover:shadow-sm transition-shadow">
              <summary className="flex items-center gap-2 w-full px-4 py-3.5 bg-white cursor-pointer text-sm font-medium text-[#1A1A1A] hover:bg-gray-50 [&::-webkit-details-marker]:hidden">
                <span className="flex-1">⭐ 加分项</span>
                <span className="text-xs text-[#888] bg-gray-50 px-2 py-0.5 rounded-full font-normal">{job.bonuses.length}项</span>
                <svg className="text-[#888] flex-shrink-0 transition-transform" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 6l4 4 4-4"/>
                </svg>
              </summary>
              <div className="px-4 pb-4">
                <div className="flex gap-2 flex-wrap">
                  {job.bonuses.map((b) => (
                    <TagPill key={b} variant="success">{b}</TagPill>
                  ))}
                </div>
              </div>
            </details>
          )}

          {/* Dimensions accordion */}
          {job.dimensions && (
            <details className="border border-[#F0F0F0] rounded-lg overflow-hidden hover:shadow-sm transition-shadow">
              <summary className="flex items-center gap-2 w-full px-4 py-3.5 bg-white cursor-pointer text-sm font-medium text-[#1A1A1A] hover:bg-gray-50 [&::-webkit-details-marker]:hidden">
                <span className="flex-1">📊 评估维度</span>
                <svg className="text-[#888] flex-shrink-0 transition-transform" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 6l4 4 4-4"/>
                </svg>
              </summary>
              <div className="px-4 pb-4 flex flex-col gap-2">
                {job.dimensions.map((d) => (
                  <div key={d.name} className="flex items-center gap-3 py-1.5">
                    <span className="text-xs text-[#666] min-w-[90px]">{d.name}</span>
                    <div className="flex-1 h-2 bg-[#E1F5EE] rounded-full overflow-hidden">
                      <div className="h-full bg-[#7FD1AE] rounded-full transition-all" style={{ width: `${d.weight}%` }} />
                    </div>
                    <span className="text-xs font-semibold text-[#1A1A1A] min-w-[36px] text-right">{d.weight}%</span>
                  </div>
                ))}
              </div>
            </details>
          )}
        </div>
      </Card>

      {/* Task List */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <div>
            <h2 className="text-lg font-medium">筛选任务列表</h2>
            <p className="text-xs text-[#888] mt-0.5">每次上传为独立任务，可查看报告和简历清单</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onViewReport={handleViewReport}
              onViewResumes={handleViewResumes}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>
      </div>

      <DeleteConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        taskName={deleteTarget ? `筛选任务 #${deleteTarget.id.slice(0, 8)}` : ''}
      />

      <DeleteConfirmModal
        open={deleteJobConfirm}
        onClose={() => setDeleteJobConfirm(false)}
        onConfirm={handleDeleteJob}
        taskName={job.title}
      />

      <ResumeListModal
        open={!!resumeTarget}
        onClose={() => setResumeTarget(null)}
        taskName={resumeTarget ? `筛选任务 #${resumeTarget.id.slice(0, 8)}` : ''}
        resumes={resumeList}
      />
    </AppLayout>
  );
}
