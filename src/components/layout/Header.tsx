'use client';

import Breadcrumbs, { type BreadcrumbItem } from './Breadcrumbs';

interface HeaderProps {
  breadcrumbs: BreadcrumbItem[];
  onMenuClick?: () => void;
  children?: React.ReactNode;
}

export default function Header({ breadcrumbs, onMenuClick, children }: HeaderProps) {
  return (
    <header className="flex items-center justify-between h-14 px-6 bg-white border-b border-[#C3EBDD]">
      <div className="flex items-center gap-2">
        <button
          onClick={onMenuClick}
          className="md:hidden w-8 h-8 flex items-center justify-center border-none bg-transparent text-[#666]"
          aria-label="Toggle menu"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <Breadcrumbs items={breadcrumbs} />
      </div>
      {children && <div>{children}</div>}
    </header>
  );
}
