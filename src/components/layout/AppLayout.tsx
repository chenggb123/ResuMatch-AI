'use client';

import { useState, useCallback } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import type { BreadcrumbItem } from './Breadcrumbs';

interface AppLayoutProps {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  headerActions?: React.ReactNode;
  currentPath?: string;
}

export default function AppLayout({
  children,
  breadcrumbs = [],
  headerActions,
  currentPath = '/',
}: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleMenuClick = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  const handleSidebarClose = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  return (
    <div className="flex min-h-screen">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={handleSidebarClose}
        currentPath={currentPath}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header breadcrumbs={breadcrumbs} onMenuClick={handleMenuClick}>
          {headerActions}
        </Header>

        <main className="flex-1 p-6 overflow-y-auto flex flex-col items-center">
          <div className="w-full max-w-[960px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
