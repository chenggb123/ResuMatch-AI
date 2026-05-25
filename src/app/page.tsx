'use client';

import { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import StatCard from '@/components/jd/StatCard';
import JobCard from '@/components/jd/JobCard';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { getJobs } from '@/services/data';
import type { Job } from '@/types';

export default function HomePage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    getJobs().then(setJobs);
  }, []);

  const totalJobs = jobs.length;
  const totalAnalyzed = jobs.reduce((s, j) => s + j.resumes.analyzed, 0);
  const totalReports = jobs.reduce((s, j) => s + j.report.candidates, 0);

  return (
    <AppLayout
      currentPath="/"
      breadcrumbs={[
        { label: '首页', href: '/' },
        { label: '岗位管理' },
      ]}
      headerActions={
        <Button variant="primary" size="sm" onClick={() => router.push('/jd/create')}>
          + 新建JD
        </Button>
      }
    >
      {/* Page title */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-[24px] font-medium leading-tight">岗位管理</h1>
          <p className="text-sm text-[#666] mt-1">管理所有招聘岗位，追踪简历匹配进度与分析报告</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6 max-md:grid-cols-1">
        <StatCard icon="📋" number={totalJobs} label="活跃岗位" iconBg="bg-gradient-to-br from-[#C3EBDD] to-[#F0FBF6]" />
        <StatCard icon="📄" number={totalAnalyzed} label="已分析简历" iconBg="bg-gradient-to-br from-[#D6EFFB] to-[#EBF5FF]" />
        <StatCard icon="📊" number={totalReports} label="分析报告" iconBg="bg-gradient-to-br from-[#F5E6FF] to-[#F9F0FF]" />
      </div>

      {/* Job list */}
      <div className="flex flex-col gap-3">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </AppLayout>
  );
}
