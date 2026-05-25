'use client';

import { Suspense, useState, useCallback, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import AppLayout from '@/components/layout/AppLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Dropzone from '@/components/screening/Dropzone';
import FileList from '@/components/screening/FileList';
import EvaluationProgress from '@/components/screening/EvaluationProgress';
import ReportModal from '@/components/report/ReportModal';
import { useAnalysisStore } from '@/stores/analysis-store';
import { getJobs, uploadFiles, createTask, getTaskLogs, getTaskStatus, getTaskResumes } from '@/services/data';
import type { Job, FileStatus, Candidate } from '@/types';

interface LogLine {
  time: string;
  message: string;
}

function UploadContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const jdIdFromUrl = searchParams.get('jd');

  const [jobs, setJobs] = useState<Job[]>([]);

  const {
    phase, files, selectedJd, progress, stats,
    setPhase, setFiles, removeFile, setSelectedJd, setProgress, setStats, reset, updateFileStatus,
  } = useAnalysisStore();

  useEffect(() => {
    if (jdIdFromUrl) {
      setSelectedJd(jdIdFromUrl);
    }
  }, [jdIdFromUrl, setSelectedJd]);

  useEffect(() => {
    getJobs().then(setJobs);
  }, []);

  const currentJob = selectedJd ? jobs.find((j) => j.id === selectedJd) : null;

  const [showUploadProgress, setShowUploadProgress] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [showReportModal, setShowReportModal] = useState(false);
  const pollingRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (pollingRef.current !== undefined) {
        clearInterval(pollingRef.current);
      }
    };
  }, []);

  const statusToFileStatus: Record<string, FileStatus> = {
    pending: 'pending',
    parsing: 'parsing',
    parsed: 'parsed',
    analyzing: 'analyzing',
    analyzed: 'analyzed',
    analysis_failed: 'error',
  };

  const pollStatus = useCallback(async (tId: string) => {
    try {
      const [logEntries, status, resumeList] = await Promise.all([
        getTaskLogs(tId),
        getTaskStatus(tId),
        getTaskResumes(tId).catch(() => [] as Candidate[]),
      ]);

      setLogs(
        logEntries.map((l) => ({
          time: l.createdAt ? l.createdAt.slice(11, 19) : '',
          message: l.message,
        })),
      );

      const evaluated = (status.recommendCount ?? 0) + (status.maybeCount ?? 0)
        + (status.notRecommendCount ?? 0) + (status.errorCount ?? 0);
      setProgress({ evaluated, total: status.resumeCount });

      setStats({
        recommended: status.recommendCount ?? 0,
        pending: status.maybeCount ?? 0,
        rejected: status.notRecommendCount ?? 0,
        error: status.errorCount ?? 0,
      });

      // Update per-resume status in the file list
      for (const r of resumeList) {
        const mapped = statusToFileStatus[r.status ?? ''] ?? 'pending';
        // Use fileName (original upload name) for matching in the file list;
        // fall back to name for backward compat with tasks that don't have fileName.
        const matchName = (r as { fileName?: string }).fileName || r.name;
        updateFileStatus(matchName, mapped, r.score > 0 ? r.score : undefined);
      }

      if (['completed', 'completed_with_errors', 'failed'].includes(status.status)) {
        if (pollingRef.current !== undefined) {
          clearInterval(pollingRef.current);
          pollingRef.current = undefined;
        }
        setPhase('done');
      }
    } catch {
      // ignore polling errors
    }
  }, [setProgress, setStats, setPhase, updateFileStatus]);

  const handleFilesSelected = useCallback(async (fileList: FileList) => {
    const targetJd = selectedJd.trim();
    if (!targetJd) {
      alert('请先选择目标岗位');
      return;
    }

    setPhase('uploading');
    setShowUploadProgress(true);
    setUploadProgress(0);

    try {
      const filesArray = Array.from(fileList);
      const result = await uploadFiles(targetJd, filesArray);
      setUploadProgress(100);

      setFiles([
        ...files,
        ...result.resumes.map((r) => ({ name: r.name, status: 'parsed' as const })),
      ]);

      setTaskId(result.taskId);
      setPhase('idle');
    } catch (err: any) {
      alert(err.message ?? '上传失败');
      setPhase('idle');
    }
  }, [selectedJd, files, setPhase, setFiles]);

  const handleDelete = useCallback((fileName: string) => {
    removeFile(fileName);
  }, [removeFile]);

  const handleRetry = useCallback((_fileName: string) => {
    // re-upload logic
  }, []);

  const handleStartAnalysis = async () => {
    const targetJd = selectedJd.trim();
    if (!targetJd) {
      alert('请先选择目标岗位');
      return;
    }

    setPhase('analyzing');
    setLogs([{ time: new Date().toLocaleTimeString(), message: 'AI 分析引擎启动...' }]);

    try {
      const analysisResult = await createTask(targetJd);
      const tId = analysisResult.id;
      setTaskId(tId);

      if (pollingRef.current !== undefined) {
        clearInterval(pollingRef.current);
      }
      pollingRef.current = window.setInterval(() => pollStatus(tId), 2000);
      pollStatus(tId);
    } catch (err: any) {
      alert('启动分析失败: ' + (err.message ?? ''));
      setPhase('idle');
    }
  };

  const handleReset = () => {
    if (pollingRef.current !== undefined) {
      clearInterval(pollingRef.current);
      pollingRef.current = undefined;
    }
    reset();
    setLogs([]);
    setTaskId(null);
    setShowUploadProgress(false);
    setUploadProgress(0);
  };

  const handleBackToJob = () => {
    if (selectedJd) {
      router.push(`/jd/${selectedJd}`);
    } else {
      router.push('/');
    }
  };

  const showIdleContent = phase === 'idle' || phase === 'uploading';

  return (
    <AppLayout
      currentPath="/upload"
      breadcrumbs={[
        { label: '首页', href: '/' },
        { label: 'AI 智能筛选' },
      ]}
    >
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-[24px] font-medium leading-tight">AI 智能筛选</h1>
          <p className="text-sm text-[#666] mt-1">选择岗位，上传简历，AI 自动匹配筛选</p>
        </div>
      </div>

      {/* ── Idle / Uploading phase ── */}
      {showIdleContent && (
        <>
          {/* Position selector */}
          <Card className="mb-4">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#0F6E56" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="16" height="14" rx="2" /><path d="M2 8h16" /><path d="M7 4V2" /><path d="M13 4V2" />
                </svg>
                <span className="text-sm font-medium text-[#1A1A1A] whitespace-nowrap">目标岗位 <span className="text-[#E24B4A]">*</span></span>
              </div>
              <div className="flex-1 min-w-[200px]">
                <select
                  value={selectedJd}
                  onChange={(e) => setSelectedJd(e.target.value)}
                  disabled={phase === 'uploading'}
                  className="bg-[#FAFBF9] border border-[#E0E0E0] rounded-lg px-3 h-[38px] w-full text-sm focus:border-[#7FD1AE] focus:shadow-[0_0_0_3px_rgba(127,209,174,0.15)] focus:outline-none appearance-none disabled:opacity-60"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M3 5l3 3 3-3' stroke='%23888' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '12px',
                    backgroundPosition: 'right 12px center',
                  }}
                >
                  <option value="">请选择岗位</option>
                  {jobs.map((job) => (
                    <option key={job.id} value={job.id}>{job.title}</option>
                  ))}
                </select>
              </div>
              <span className="text-[11px] text-[#888]">AI 将根据所选岗位的 JD 和评估标准进行评分</span>
            </div>
          </Card>

          {/* Dropzone */}
          <Card>
            <Dropzone onFilesSelected={handleFilesSelected} />
          </Card>

          {/* Upload progress */}
          {showUploadProgress && (
            <div className="mt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">上传进度</span>
                <span className="text-xs text-[#888]">{uploadProgress}%</span>
              </div>
              <div className="h-2 bg-[#F0F0F0] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#7FD1AE] rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* File list + action bar */}
          {files.length > 0 && (
            <div className="mt-4 flex flex-col gap-4">
              <Card>
                <FileList files={files} onDelete={handleDelete} onRetry={handleRetry} />
              </Card>

              <Card borderedAccent>
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F6E56" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
                    </svg>
                    <div>
                      <div className="text-sm font-medium text-[#085041]">简历已就绪</div>
                      <div className="text-xs text-[#888]">
                        共 {files.length} 份文件{selectedJd ? ` · 目标岗位: ${currentJob?.title ?? ''}` : ' · 请先选择目标岗位'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="ghost" size="sm" onClick={handleReset}>
                      清除全部
                    </Button>
                    <Button
                      variant="primary"
                      size="lg"
                      disabled={!selectedJd}
                      onClick={handleStartAnalysis}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5">
                        <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992z" />
                        <path d="M17 17a5 5 0 0 0-10 0" />
                      </svg>
                      AI 分析
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </>
      )}

      {/* ── Analyzing phase ── */}
      {phase === 'analyzing' && (
        <div className="flex flex-col gap-4">
          <EvaluationProgress
            total={progress.total}
            evaluated={progress.evaluated}
            stats={stats}
            logs={logs}
            isComplete={false}
          />
          {files.length > 0 && (
            <Card>
              <FileList files={files} onDelete={() => {}} onRetry={() => {}} />
            </Card>
          )}
        </div>
      )}

      {/* ── Done phase ── */}
      {phase === 'done' && (
        <div>
          <EvaluationProgress
            total={progress.total}
            evaluated={progress.evaluated}
            stats={stats}
            logs={logs}
            isComplete
          />

          {files.length > 0 && (
            <Card className="mt-4">
              <FileList files={files} onDelete={() => {}} onRetry={() => {}} />
            </Card>
          )}

          <Card className="mt-4" borderedAccent>
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F6E56" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
                </svg>
                <div>
                  <div className="text-sm font-medium text-[#085041]">AI 分析已完成</div>
                  <div className="text-xs text-[#888]">
                    共评估 {progress.total} 份 · 推荐 {stats.recommended} · 待定 {stats.pending} · 淘汰 {stats.rejected}{stats.error > 0 ? ` · 异常 ${stats.error}` : ''}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="primary" size="lg" onClick={() => setShowReportModal(true)}>
                  查看分析报告
                </Button>
                <Button variant="secondary" size="lg" onClick={handleBackToJob}>
                  {selectedJd ? '返回岗位详情' : '返回首页'}
                </Button>
                <Button variant="ghost" size="sm" onClick={handleReset}>
                  重新筛选
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Report Modal */}
      <ReportModal
        open={showReportModal}
        onClose={() => setShowReportModal(false)}
        jdId={selectedJd}
        taskId={taskId}
      />
    </AppLayout>
  );
}

export default function UploadPage() {
  return (
    <Suspense fallback={<div className="text-center py-16 text-[#888]">加载中...</div>}>
      <UploadContent />
    </Suspense>
  );
}
