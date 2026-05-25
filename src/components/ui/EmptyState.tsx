import type { ReactNode } from 'react';

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-5 text-center">
      {icon && <div className="mb-4">{icon}</div>}
      <h3 className="text-base font-semibold text-[#1A1A1A] mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-[#666] max-w-sm">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
