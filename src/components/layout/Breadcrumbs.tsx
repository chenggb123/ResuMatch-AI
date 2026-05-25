'use client';

import Link from 'next/link';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (!items.length) return null;

  return (
    <nav className="flex items-center gap-1.5 text-xs text-[#888]">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {item.href ? (
            <Link href={item.href} className="text-[#0F6E56] hover:underline">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#1A1A1A] truncate">{item.label}</span>
          )}
          {i < items.length - 1 && <span className="text-[#888]">/</span>}
        </span>
      ))}
    </nav>
  );
}
