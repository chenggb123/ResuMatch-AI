'use client';

import CandidateCard from '@/components/report/CandidateCard';
import type { Candidate } from '@/types';

interface CandidateRankingProps {
  candidates: Candidate[];
}

export default function CandidateRanking({ candidates }: CandidateRankingProps) {
  return (
    <div className="mb-6 bg-white rounded-xl border border-[#F0F0F0] p-5">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg font-medium">候选人排名</h3>
          <p className="text-xs text-[#888] mt-0.5">按综合匹配分降序排列</p>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {candidates.map((c, i) => (
          <CandidateCard key={`${c.name}-${i}`} candidate={c} rank={i + 1} />
        ))}
      </div>
    </div>
  );
}
