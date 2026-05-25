'use client';

import { Suspense, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getReportByJobId } from '@/services/data';
import AppLayout from '@/components/layout/AppLayout';
import ReportHeader from '@/components/report/ReportHeader';
import StatsOverview from '@/components/report/StatsOverview';
import CandidateRanking from '@/components/report/CandidateRanking';
import AiConclusion from '@/components/report/AiConclusion';
import RadarChart, { type RadarCandidate } from '@/components/report/RadarChart';
import ScoreDistribution from '@/components/report/ScoreDistribution';
import DimensionTable from '@/components/report/DimensionTable';
import type { Candidate, AnalysisReport } from '@/types';

const DIMENSION_LABELS = ['技能', '经验', '项目', '学历', '软技能'];

function ReportContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const jdId = searchParams.get('jd') || '1';
  const [report, setReport] = useState<AnalysisReport | undefined>(undefined);

  useEffect(() => {
    getReportByJobId(jdId).then(setReport);
  }, [jdId]);

  if (!report) {
    return (
      <AppLayout currentPath="/">
        <div className="text-center py-16 text-[#888]">报告数据未找到</div>
      </AppLayout>
    );
  }

  const { title, dept, salary, location, time, duration, stats, analysis, candidates } = report;
  const validCandidates = candidates.filter((c) => c.grade !== 'error' && c.score > 0);
  const radarCandidates: RadarCandidate[] = validCandidates
    .filter((c) => c.grade === 'recommended' && c.scores && c.scores.length > 0)
    .slice(0, 3)
    .map((c, i) => ({
      name: c.name,
      color: ['#7FD1AE', '#378ADD', '#EF9F27'][i] || '#888',
      scores: c.scores!.slice(0, 5),
    }));
  const allScores = candidates.filter((c) => c.score > 0).map((c) => c.score);

  return (
    <AppLayout
      currentPath="/report"
      breadcrumbs={[
        { label: '首页', href: '/' },
        { label: '岗位管理', href: '/' },
        { label: '分析报告' },
      ]}
    >
      <ReportHeader
        title={title}
        dept={dept}
        salary={salary}
        location={location}
        time={time}
        duration={duration}
        total={stats[0]}
        recommended={stats[1]}
        reportId={`task_${jdId}`}
        onExport={() => {}}
        onBack={() => router.back()}
      />

      <StatsOverview stats={stats} />
      <CandidateRanking candidates={candidates} />
      <AiConclusion analysis={analysis} />

      {radarCandidates.length > 0 && (
        <div className="mb-6 bg-white rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-5">
          <h3 className="text-lg font-medium mb-4">候选人评分对比</h3>
          <RadarChart candidates={radarCandidates} dimensions={DIMENSION_LABELS} width={500} height={320} />
        </div>
      )}

      <ScoreDistribution scores={allScores} />
      <DimensionTable candidates={candidates} />
    </AppLayout>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="text-center py-16 text-[#888]">加载中...</div>}>
      <ReportContent />
    </Suspense>
  );
}
