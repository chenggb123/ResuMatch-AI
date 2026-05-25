import { create } from 'zustand';

interface UiState {
  reportModalOpen: boolean;
  reportModalJdId: string | null;
  deleteConfirmOpen: boolean;
  deleteTargetId: string | null;
  deleteTargetName: string;
  resumeModalOpen: boolean;
  resumeModalTaskId: string | null;
  resumeModalTaskName: string;
  sidebarOpen: boolean;

  openReportModal: (jdId: string) => void;
  closeReportModal: () => void;
  openDeleteConfirm: (taskId: string, taskName: string) => void;
  closeDeleteConfirm: () => void;
  openResumeModal: (taskId: string, taskName: string) => void;
  closeResumeModal: () => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  reportModalOpen: false,
  reportModalJdId: null,
  deleteConfirmOpen: false,
  deleteTargetId: null,
  deleteTargetName: '',
  resumeModalOpen: false,
  resumeModalTaskId: null,
  resumeModalTaskName: '',
  sidebarOpen: false,

  openReportModal: (jdId) => set({ reportModalOpen: true, reportModalJdId: jdId }),
  closeReportModal: () => set({ reportModalOpen: false, reportModalJdId: null }),
  openDeleteConfirm: (taskId, taskName) =>
    set({ deleteConfirmOpen: true, deleteTargetId: taskId, deleteTargetName: taskName }),
  closeDeleteConfirm: () =>
    set({ deleteConfirmOpen: false, deleteTargetId: null, deleteTargetName: '' }),
  openResumeModal: (taskId, taskName) =>
    set({ resumeModalOpen: true, resumeModalTaskId: taskId, resumeModalTaskName: taskName }),
  closeResumeModal: () =>
    set({ resumeModalOpen: false, resumeModalTaskId: null, resumeModalTaskName: '' }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
