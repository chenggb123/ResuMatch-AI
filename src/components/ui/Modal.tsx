'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  wide?: boolean;
  reportStyle?: boolean;
}

export default function Modal({
  open,
  onClose,
  title,
  children,
  wide,
  reportStyle,
}: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div
      ref={overlayRef}
      className="fixed inset-0 bg-black/30 z-[900] grid place-items-center animate-[fade-in_150ms_ease-out]"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      <div
        className={`bg-white rounded-xl shadow-lg animate-[modal-in_250ms_ease-out] ${
          reportStyle
            ? 'w-[min(95vw,1200px)] max-h-[92vh] overflow-y-auto p-0'
            : `p-6 ${wide ? 'w-[min(90vw,900px)]' : 'w-[400px]'}`
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {reportStyle ? (
          <>
            <div className="sticky top-0 z-[2] bg-white flex justify-between items-start p-5 px-6 border-b border-[#F0F0F0] rounded-t-xl">
              {title && (
                <h2 className="text-lg font-semibold text-[#1A1A1A]">
                  {title}
                </h2>
              )}
              <button
                type="button"
                onClick={() => onClose()}
                className="w-9 h-9 border-none bg-transparent rounded-full text-lg cursor-pointer flex items-center justify-center text-[#888] hover:bg-[#F0F0F0] hover:text-[#1A1A1A] transition-all shrink-0"
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>
            <div className="p-6">{children}</div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              {title && (
                <h2 className="text-lg font-semibold text-[#1A1A1A]">
                  {title}
                </h2>
              )}
              <button
                type="button"
                onClick={() => onClose()}
                className="w-8 h-8 border-none bg-transparent rounded-full text-lg cursor-pointer flex items-center justify-center text-[#888] hover:bg-[#F0F0F0] hover:text-[#1A1A1A] transition-all shrink-0"
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>
            {children}
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
