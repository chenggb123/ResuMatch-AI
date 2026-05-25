'use client';

interface EvaluationSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function EvaluationSection({ title, children }: EvaluationSectionProps) {
  return (
    <div className="bg-[#F9FAFB] rounded-lg p-3 px-4">
      <div className="text-sm font-medium text-[#0F6E56] mb-1.5">{title}</div>
      {children}
    </div>
  );
}
