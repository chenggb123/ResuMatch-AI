'use client';

interface StatCardProps {
  icon: string;
  number: string | number;
  label: string;
  iconBg?: string;
}

export default function StatCard({
  icon,
  number,
  label,
  iconBg,
}: StatCardProps) {
  return (
    <div className="bg-white border border-[#F0F0F0] rounded-xl p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
      <div
        className={
          iconBg ??
          'w-12 h-12 rounded-lg flex items-center justify-center text-xl flex-shrink-0 bg-gradient-to-br from-[#7FD1AE] to-[#C3EBDD]'
        }
      >
        {icon}
      </div>
      <div>
        <div className="text-2xl font-semibold leading-tight text-[#1A1A1A]">
          {number}
        </div>
        <div className="text-sm text-[#888] mt-0.5">{label}</div>
      </div>
    </div>
  );
}
