'use client';

interface StatsOverviewProps {
  stats: number[];
}

const LABELS = [
  { label: '总简历', bg: 'bg-[#E1F5EE]' },
  { label: '推荐', bg: 'bg-[#E1F5EE]' },
  { label: '待定', bg: 'bg-[#FFF8E1]' },
  { label: '不推荐', bg: 'bg-[#FCEBEB]' },
  { label: '异常', bg: 'bg-[#F0F0F0]' },
];

export default function StatsOverview({ stats }: StatsOverviewProps) {
  return (
    <div className="grid grid-cols-5 gap-3 mb-6 max-md:grid-cols-3 max-sm:grid-cols-2">
      {stats.map((value, i) => (
        <div key={LABELS[i].label} className={`${LABELS[i].bg} rounded-xl p-4`}>
          <div className="text-xs text-[#888]">{LABELS[i].label}</div>
          <div className="text-2xl font-medium text-[#085041]">{value}</div>
        </div>
      ))}
    </div>
  );
}
