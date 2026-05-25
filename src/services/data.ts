import type { Job, AnalysisReport, ScreeningTask, Candidate } from '@/types';

const BASE = '';

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(`${BASE}${url}`);
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);
  return res.json();
}

export async function getJobs(): Promise<Job[]> {
  return fetchJson<Job[]>('/api/jd');
}

export async function getJobById(id: string): Promise<Job | undefined> {
  try {
    return await fetchJson<Job>(`/api/jd/${id}`);
  } catch {
    return undefined;
  }
}

export async function getReportByJobId(jdId: string): Promise<AnalysisReport | undefined> {
  try {
    return await fetchJson<AnalysisReport>(`/api/jd/${jdId}/report`);
  } catch {
    return undefined;
  }
}

export async function getReportByTaskId(taskId: string): Promise<AnalysisReport | undefined> {
  try {
    return await fetchJson<AnalysisReport>(`/api/analysis/${taskId}/report`);
  } catch {
    return undefined;
  }
}

export async function getTasksByJobId(jdId: string): Promise<ScreeningTask[]> {
  return fetchJson<ScreeningTask[]>(`/api/jd/${jdId}/tasks`);
}

export async function getTaskResumes(taskId: string): Promise<Candidate[]> {
  return fetchJson<Candidate[]>(`/api/analysis/${taskId}/resumes`);
}

export async function createJob(data: Partial<Job>): Promise<{ id: string }> {
  const res = await fetch('/api/jd', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create job');
  return res.json();
}

export async function updateJob(id: string, data: Partial<Job>): Promise<void> {
  await fetch(`/api/jd/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function deleteJob(id: string): Promise<void> {
  await fetch(`/api/jd/${id}`, { method: 'DELETE' });
}

export async function getLLMConfig(): Promise<Record<string, unknown>> {
  return fetchJson('/api/settings');
}

export async function saveLLMConfig(data: Record<string, unknown>): Promise<void> {
  const res = await fetch('/api/settings', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`保存失败: ${res.status}`);
}

export async function testLLMConfig(data: {
  apiUrl: string;
  model: string;
  apiKey: string;
  temperature: number;
}): Promise<{ ok: boolean; message: string }> {
  const res = await fetch('/api/settings/test', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function createTask(jdId: string): Promise<{ id: string }> {
  const res = await fetch(`/api/jd/${jdId}/analyze`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to create task');
  return res.json();
}

export async function deleteTask(taskId: string): Promise<void> {
  await fetch(`/api/analysis/${taskId}`, { method: 'DELETE' });
}

// ─── Templates ──────────────────────────────────────
export interface TemplateData {
  id: string;
  name: string;
  icon: string;
  isPreset: boolean;
  dimensions: { name: string; weight: number }[];
}

export async function getTemplates(): Promise<TemplateData[]> {
  return fetchJson<TemplateData[]>('/api/templates');
}

export async function createTemplate(
  data: { name: string; icon: string; dimensions: { name: string; weight: number }[] },
): Promise<{ id: string }> {
  const res = await fetch('/api/templates', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create template');
  return res.json();
}

export async function updateTemplate(
  id: string,
  data: { name: string; icon: string; dimensions: { name: string; weight: number }[] },
): Promise<void> {
  await fetch(`/api/templates/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function deleteTemplate(id: string): Promise<void> {
  await fetch(`/api/templates/${id}`, { method: 'DELETE' });
}

// ─── Upload & Analysis ──────────────────────────────
export interface UploadResult {
  ok: boolean;
  taskId: string;
  resumes: { id: string; name: string; status: string }[];
}

export async function uploadFiles(jdId: string, files: File[]): Promise<UploadResult> {
  const formData = new FormData();
  formData.append('jdId', jdId);
  for (const f of files) {
    formData.append('files', f);
  }
  const res = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: '上传失败' }));
    throw new Error(err.message ?? '上传失败');
  }
  return res.json();
}

export interface LogEntry {
  id: string;
  taskId: string;
  step: string;
  message: string;
  level: string;
  createdAt: string;
}

export async function getTaskLogs(taskId: string): Promise<LogEntry[]> {
  return fetchJson<LogEntry[]>(`/api/analysis/${taskId}/logs`);
}

export interface TaskStatus {
  id: string;
  status: string;
  resumeCount: number;
  recommendCount: number;
  maybeCount: number;
  notRecommendCount: number;
  errorCount: number;
  durationSeconds: number | null;
}

export async function getTaskStatus(taskId: string): Promise<TaskStatus> {
  return fetchJson<TaskStatus>(`/api/analysis/${taskId}`);
}
