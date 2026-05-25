'use client';

import Link from 'next/link';
import AppLogo from '@/components/shared/AppLogo';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string;
}

const navItems = [
  {
    label: 'AI智能筛选',
    href: '/upload',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="flex-shrink-0"
      >
        <path d="M12 2l1.5 6.5L20 9l-5 4.5 1.5 7L12 16l-5.5 4.5L8 13.5 3 9l6.5-.5z" />
        <path d="M18 2v3" />
        <path d="M16.5 3.5h3" />
      </svg>
    ),
  },
  {
    label: '岗位管理',
    href: '/',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="flex-shrink-0"
      >
        <rect x="8" y="2" width="8" height="4" rx="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="M9 14h6" />
        <path d="M9 18h4" />
        <path d="M9 10h6" />
      </svg>
    ),
  },
  {
    label: '系统设置',
    href: '/settings',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="flex-shrink-0"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
  },
];

export default function Sidebar({ isOpen, onClose, currentPath }: SidebarProps) {

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-[100] bg-white border-r border-[#C3EBDD] transition-all duration-200 overflow-hidden ${
          isOpen ? 'translate-x-0 w-[240px]' : '-translate-x-full w-[240px]'
        } md:sticky md:translate-x-0 md:w-[240px]`}
      >
        {/* Brand section */}
        <div className="flex items-center h-14 px-4 border-b border-[#C3EBDD] gap-2.5">
          <AppLogo />
          <span className="text-base font-semibold text-[#085041]">ResuMatch AI</span>
        </div>

        {/* Navigation items */}
        <nav className="flex flex-col gap-0.5 p-3">
          {navItems.map((item) => {
            const isActive = currentPath === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`relative flex items-center h-11 rounded-lg text-sm transition-colors duration-150 px-4 ${
                  isActive
                    ? 'bg-[#E1F5EE] text-[#0F6E56] font-medium'
                    : 'text-[#666] hover:bg-[#F0FBF6] hover:text-[#1A1A1A]'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#7FD1AE] rounded-r" />
                )}
                <span>{item.icon}</span>
                <span className="ml-2.5">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/30 z-[90] md:hidden" onClick={onClose} />
      )}
    </>
  );
}
