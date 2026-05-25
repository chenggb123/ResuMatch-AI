'use client';

import BarChart from '@/components/report/BarChart';

interface ScoreDistributionProps {
  scores: number[];
}

export default function ScoreDistribution({ scores }: ScoreDistributionProps) {
  if (!scores || scores.length === 0) return null;

  return (
    <div className="mb-6 bg-white rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-5">
      <h3 className="text-lg font-medium mb-4">评分分布</h3>
      <BarChart scores={scores} width={500} height={220} />
    </div>
  );
}
