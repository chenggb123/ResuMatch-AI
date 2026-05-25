'use client';

import { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import TemplateEditModal from '@/components/settings/TemplateEditModal';
import { getLLMConfig, saveLLMConfig, testLLMConfig, getTemplates, createTemplate, updateTemplate, deleteTemplate } from '@/services/data';
import type { TemplateData } from '@/services/data';

export default function SettingsPage() {
  const { addToast: toast } = useToast();

  // LLM Config state
  const [apiKey, setApiKey] = useState('');
  const [hasApiKey, setHasApiKey] = useState(false);
  const [model, setModel] = useState('deepseek-v4-pro');
  const [baseUrl, setBaseUrl] = useState('');
  const [temperature, setTemperature] = useState(0.3);
  const [maxConcurrency, setMaxConcurrency] = useState(5);
  const [timeout, setTimeout_] = useState(60);
  const [configLoaded, setConfigLoaded] = useState(false);

  // Test connection state
  const [testState, setTestState] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [testMessage, setTestMessage] = useState('');

  // Templates state
  const [templates, setTemplates] = useState<TemplateData[]>([]);
  const [editTarget, setEditTarget] = useState<TemplateData | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TemplateData | null>(null);

  // Load LLM config and templates
  useEffect(() => {
    getLLMConfig().then((cfg: any) => {
      setBaseUrl(cfg.apiUrl ?? '');
      setModel(cfg.model ?? 'deepseek-v4-pro');
      setApiKey(cfg.apiKey ?? '');
      setHasApiKey(cfg.hasApiKey ?? false);
      setTemperature(cfg.temperature ?? 0.3);
      setMaxConcurrency(cfg.maxConcurrency ?? 5);
      setTimeout_(cfg.timeout ?? 60);
      setConfigLoaded(true);
    });
    getTemplates().then(setTemplates);
  }, []);

  const handleSaveLLM = async () => {
    try {
      await saveLLMConfig({
        apiUrl: baseUrl,
        model,
        apiKey,
        temperature,
        maxConcurrency,
        timeout,
      });
      toast('LLM 配置已保存', 'success');
    } catch {
      toast('保存失败，请重试', 'error');
    }
  };

  const handleTest = async () => {
    setTestState('testing');
    setTestMessage('');
    const result = await testLLMConfig({ apiUrl: baseUrl, model, apiKey, temperature });
    setTestState(result.ok ? 'success' : 'error');
    setTestMessage(result.message);
    if (!result.ok) toast(result.message, 'error');
  };

  // Template CRUD
  const handleCreate = async (data: { name: string; icon: string; dimensions: { name: string; weight: number }[] }) => {
    await createTemplate(data);
    toast('模板已创建', 'success');
    getTemplates().then(setTemplates);
  };

  const handleEdit = async (data: { name: string; icon: string; dimensions: { name: string; weight: number }[] }) => {
    if (!editTarget) return;
    await updateTemplate(editTarget.id, data);
    toast('模板已更新', 'success');
    setEditTarget(null);
    getTemplates().then(setTemplates);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteTemplate(deleteTarget.id);
    toast('模板已删除', 'success');
    setDeleteTarget(null);
    getTemplates().then(setTemplates);
  };

  const openEdit = (tpl: TemplateData) => {
    setEditTarget(tpl);
    setShowEditModal(true);
  };

  const openCreate = () => {
    setEditTarget(null);
    setShowEditModal(true);
  };

  return (
    <AppLayout
      currentPath="/settings"
      breadcrumbs={[
        { label: '首页', href: '/' },
        { label: '系统设置' },
      ]}
      headerActions={
        <Button variant="primary" size="sm" onClick={handleSaveLLM} disabled={!configLoaded}>
          保存设置
        </Button>
      }
    >
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-[24px] font-medium leading-tight">系统设置</h1>
          <p className="text-sm text-[#666] mt-1">配置LLM参数和管理评估模板</p>
        </div>
      </div>

      <div className="max-w-[800px] flex flex-col gap-6">
        {/* LLM Configuration */}
        <Card className="p-6">
          <h2 className="text-lg font-medium mb-5">LLM配置</h2>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-[#1A1A1A]">API地址</label>
              <Input
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                placeholder="https://api.deepseek.com/v1"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-[#1A1A1A]">模型</label>
              <Input
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="deepseek-chat / gpt-4o / claude-sonnet-4-6"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-[#1A1A1A] flex items-center gap-2">
                API Key
                {hasApiKey && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#0F6E56] bg-[#F0FBF6] px-2 py-0.5 rounded-full font-medium">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5"/>
                    </svg>
                    已设置
                  </span>
                )}
              </label>
              <Input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={hasApiKey ? "输入新密钥以替换当前密钥" : "sk-..."}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-[#1A1A1A]">Temperature</label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="flex-1 h-2.5 accent-[#7FD1AE] cursor-pointer"
                />
                <span className="text-lg font-bold text-[#7FD1AE] min-w-[36px] text-center tabular-nums">
                  {temperature.toFixed(1)}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[#1A1A1A]">最大并发数</label>
                <Input
                  type="number"
                  value={maxConcurrency}
                  onChange={(e) => setMaxConcurrency(Number(e.target.value))}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[#1A1A1A]">超时时间 (s)</label>
                <Input
                  type="number"
                  value={timeout}
                  onChange={(e) => setTimeout_(Number(e.target.value))}
                />
              </div>
            </div>

            {/* Test Connection */}
            <div className="flex items-center gap-3 pt-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleTest}
                disabled={testState === 'testing' || (!apiKey && !hasApiKey) || !baseUrl}
              >
                {testState === 'testing' ? '测试中...' : '测试连接'}
              </Button>
              {testState === 'testing' && (
                <span className="text-xs text-[#888] animate-pulse">正在请求模型...</span>
              )}
              {testState === 'success' && (
                <div className="flex items-center gap-1.5 text-xs text-[#0F6E56]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                  {testMessage}
                </div>
              )}
              {testState === 'error' && (
                <span className="text-xs text-[#E24B4A] max-w-[400px] truncate">{testMessage}</span>
              )}
            </div>
          </div>
        </Card>

        {/* Scoring Templates */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-lg font-medium">评估模板管理</h2>
              <p className="text-sm text-[#888] mt-0.5">管理 AI 评估维度和权重模板</p>
            </div>
            <Button variant="secondary" size="sm" onClick={openCreate}>
              + 新建模板
            </Button>
          </div>

          <div className="flex flex-col gap-3">
            {templates.length === 0 && (
              <p className="text-sm text-[#888] text-center py-8">暂无模板，点击「新建模板」创建</p>
            )}
            {templates.map((tpl) => (
              <div
                key={tpl.id}
                className="border-l-[3px] border-l-[#7FD1AE] bg-white border border-[#F0F0F0] rounded-xl p-4 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{tpl.icon || '📋'}</span>
                    <div>
                      <div className="text-sm font-medium text-[#1A1A1A]">
                        {tpl.name}
                      </div>
                      <div className="text-xs text-[#888] mt-0.5">
                        {tpl.dimensions.map((d, i) => (
                          <span key={d.name}>
                            {i > 0 && <span className="mx-1">·</span>}
                            {d.name} {d.weight}%
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button variant="ghost" size="sm" onClick={() => openEdit(tpl)}>
                      编辑
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(tpl)}>
                      删除
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Template Edit/Create Modal */}
      <TemplateEditModal
        open={showEditModal}
        onClose={() => { setShowEditModal(false); setEditTarget(null); }}
        onSave={editTarget ? handleEdit : handleCreate}
        initial={editTarget ?? undefined}
      />

      {/* Delete Confirmation Modal */}
      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="确认删除">
        <div className="flex flex-col gap-4">
          <p className="text-sm leading-relaxed text-[#666]">
            确定要删除模板 <strong>{deleteTarget?.name}</strong> 吗？此操作不可撤销。
          </p>
          <div className="flex justify-end gap-2 mt-2">
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
              取消
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              确认删除
            </Button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
