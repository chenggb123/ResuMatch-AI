'use client';

interface CandidateKeyword {
  keyword: string;
  matched: boolean;
  source: 'requirement' | 'nice_to_have';
}

interface KeywordMatchProps {
  keywords: CandidateKeyword[];
}

export default function KeywordMatch({ keywords }: KeywordMatchProps) {
  if (!keywords || keywords.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 mt-1.5">
      {keywords.map((kw, i) => (
        <span
          key={i}
          className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full ${
            kw.matched
              ? 'bg-[#E1F5EE] text-[#0F6E56]'
              : 'bg-[#FCEBEB] text-[#C53030]'
          }`}
        >
          {kw.matched ? '✓' : '✗'} {kw.keyword}
        </span>
      ))}
    </div>
  );
}
