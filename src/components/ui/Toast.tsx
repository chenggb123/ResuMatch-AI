'use client';

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from 'react';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
  exiting?: boolean;
}

interface ToastContextValue {
  addToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a <ToastProvider>');
  }
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counterRef = useRef(0);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, exiting: true } : t)),
    );
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 250);
  }, []);

  const addToast = useCallback(
    (message: string, type: ToastType = 'info') => {
      const id = `toast-${++counterRef.current}`;
      setToasts((prev) => [...prev, { id, message, type }]);

      const duration = type === 'error' ? 5000 : 3000;
      setTimeout(() => {
        removeToast(id);
      }, duration);
    },
    [removeToast],
  );

  const typeStyles: Record<ToastType, string> = {
    success: 'bg-[#F0FBF6] border-l-[3px] border-[#7FD1AE]',
    error: 'bg-[#FFF5F5] border-l-[3px] border-[#E24B4A]',
    warning: 'bg-[#FFFBF0] border-l-[3px] border-[#EF9F27]',
    info: 'bg-[#F0F7FF] border-l-[3px] border-[#378ADD]',
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed top-4 right-4 z-[1000] flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center gap-2.5 p-3 px-4 rounded-lg shadow-lg text-sm pointer-events-auto min-w-[280px] max-w-[400px] ${
              toast.exiting
                ? 'animate-[toast-out_250ms_ease-out]'
                : 'animate-[toast-in_250ms_ease-out]'
            } ${typeStyles[toast.type]}`}
          >
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="bg-none border-none text-[#888] cursor-pointer text-base p-0.5 shrink-0 hover:text-[#1A1A1A] transition-colors leading-none"
              aria-label="Dismiss"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
