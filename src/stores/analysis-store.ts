import { create } from 'zustand';
import type { FileItem, FileStatus } from '@/types';

export type UploadPhase = 'idle' | 'uploading' | 'analyzing' | 'done';

interface AnalysisState {
  phase: UploadPhase;
  files: FileItem[];
  selectedJd: string;
  progress: { evaluated: number; total: number };
  stats: { recommended: number; pending: number; rejected: number; error: number };

  setPhase: (phase: UploadPhase) => void;
  addFiles: (newFiles: FileItem[]) => void;
  removeFile: (fileName: string) => void;
  setFiles: (files: FileItem[]) => void;
  updateFileStatus: (fileName: string, status: FileStatus, score?: number) => void;
  setSelectedJd: (jd: string) => void;
  setProgress: (progress: { evaluated: number; total: number }) => void;
  setStats: (stats: { recommended: number; pending: number; rejected: number; error: number }) => void;
  reset: () => void;
}

const initialState = {
  phase: 'idle' as UploadPhase,
  files: [],
  selectedJd: '',
  progress: { evaluated: 0, total: 0 },
  stats: { recommended: 0, pending: 0, rejected: 0, error: 0 },
};

export const useAnalysisStore = create<AnalysisState>((set) => ({
  ...initialState,

  setPhase: (phase) => set({ phase }),
  addFiles: (newFiles) => set((s) => ({ files: [...s.files, ...newFiles] })),
  removeFile: (fileName) => set((s) => ({ files: s.files.filter((f) => f.name !== fileName) })),
  setFiles: (files) => set({ files }),
  updateFileStatus: (fileName, status, score) =>
    set((s) => ({
      files: s.files.map((f) => (f.name === fileName ? { ...f, status, score } : f)),
    })),
  setSelectedJd: (jd) => set({ selectedJd: jd }),
  setProgress: (progress) => set({ progress }),
  setStats: (stats) => set({ stats }),
  reset: () => set(initialState),
}));
