/* ═══════════════════════════════════════════════════
   ResuMatch AI — Shared TypeScript Types
   ═══════════════════════════════════════════════════ */

// ─── Evaluation ───────────────────────────────────
export interface Dimension {
  name: string;
  weight: number;
}

export interface CriteriaTemplate {
  name: string;
  dimensions: Dimension[];
}

// ─── Resume stats ─────────────────────────────────
export interface ResumeStats {
  total: number;
  analyzed: number;
  recommended: number;
  pending: number;
  rejected: number;
}

// ─── Job / JD ─────────────────────────────────────
export interface Job {
  id: string;
  title: string;
  dept: string;
  location: string;
  salary: string;
  brief: string;
  desc?: string;
  tags: string[];
  requirements?: string[];
  bonuses?: string[];
  dimensions?: Dimension[];
  resumes: ResumeStats;
  report: {
    time: string;
    candidates: number;
    recommended: number;
  };
  created?: string;
  status?: string;
  resumeCount?: string;
}

// ─── Candidate ────────────────────────────────────
export interface CandidateKeyword {
  n: string;
  m: boolean;
}

export type CandidateGrade = 'recommended' | 'pending' | 'rejected' | 'error';

export interface Candidate {
  name: string;
  brief: string;
  score: number;
  phone?: string;
  email?: string;
  comment: string;
  advice?: string;
  keywords?: CandidateKeyword[];
  scores?: number[];
  grade: CandidateGrade;
  status?: string;
}

// ─── Analysis report ──────────────────────────────
export interface AnalysisReport {
  title: string;
  dept: string;
  salary: string;
  location: string;
  time: string;
  duration: string;
  stats: number[];
  analysis: {
    overall: string;
    insights: string[];
    advice: string[];
    jdAdjust: string;
  };
  candidates: Candidate[];
}

// ─── Screening task ───────────────────────────────
export interface ScreeningTask {
  id: string;
  date: string;
  status: string;
  stats: {
    resumes: number;
    recommended: number;
    pending: number;
    rejected: number;
    error?: number;
    duration: string;
  };
  candidates?: Candidate[];
}

// ─── Nav items ────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

// ─── Toast ────────────────────────────────────────
export type ToastType = 'success' | 'error' | 'warning' | 'info';

// ─── File item ────────────────────────────────────
export type FileStatus = 'pending' | 'parsing' | 'parsed' | 'analyzing' | 'analyzed' | 'error' | 'failed';

export interface FileItem {
  name: string;
  status: FileStatus;
  score?: number;
}
