'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import AppLayout from '@/components/layout/AppLayout';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { Input, Select, Textarea } from '@/components/ui/Input';
import TagInput from '@/components/ui/TagInput';
import CriteriaForm from '@/components/jd/CriteriaForm';
import { getJobById, updateJob } from '@/services/data';
import { useToast } from '@/components/ui/Toast';
import type { Dimension } from '@/types';

function parseSalary(salary: string): { min: string; max: string } {
  const parts = salary.replace(/k/gi, 'K').split('-');
  return {
    min: parts[0]?.trim()?.replace(/[^0-9]/g, '') || '',
    max: parts[1]?.trim()?.replace(/[^0-9]/g, '') || '',
  };
}

export default function JdEditPage() {
  const params = useParams();
  const router = useRouter();
  const { addToast: toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form fields
  const [title, setTitle] = useState('');
  const [dept, setDept] = useState('');
  const [location, setLocation] = useState('');
  const [salaryMin, setSalaryMin] = useState('');
  const [salaryMax, setSalaryMax] = useState('');
  const [description, setDescription] = useState('');
  const [reqTags, setReqTags] = useState<string[]>([]);
  const [bonusTags, setBonusTags] = useState<string[]>([]);
  const [dimensions, setDimensions] = useState<Dimension[]>([]);
  const [jobId, setJobId] = useState<string>('');

  useEffect(() => {
    getJobById(params.id as string).then((job) => {
      if (!job) return;
      setJobId(job.id);
      setTitle(job.title);
      setDept(job.dept);
      setLocation(job.location);
      const sal = parseSalary(job.salary);
      setSalaryMin(sal.min);
      setSalaryMax(sal.max);
      setDescription(job.desc || job.brief || '');
      setReqTags(job.requirements ?? []);
      setBonusTags(job.bonuses ?? []);
      setDimensions(job.dimensions ?? [
        { name: '技能匹配度', weight: 40 },
        { name: '工作经验', weight: 25 },
        { name: '项目经验', weight: 20 },
        { name: '学历背景', weight: 5 },
        { name: '软技能', weight: 10 },
      ]);
      setLoading(false);
    });
  }, [params.id]);

  const handleSave = async () => {
    if (!title.trim() || saving) return;
    setSaving(true);
    try {
      const salary = salaryMin || salaryMax ? `${salaryMin || '?'}k-${salaryMax || '?'}k` : '';
      await updateJob(jobId, {
        title: title.trim(),
        dept,
        location,
        salary,
        desc: description || undefined,
        brief: description?.slice(0, 100) || '',
        requirements: reqTags,
        bonuses: bonusTags,
        dimensions,
        tags: reqTags.slice(0, 5),
      });
      toast('JD 已更新', 'success');
      router.push(`/jd/${jobId}`);
    } catch {
      toast('保存失败，请重试', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AppLayout currentPath="/">
        <div className="text-center py-16 text-[#888]">加载中...</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      currentPath={`/jd/${jobId}`}
      breadcrumbs={[
        { label: '首页', href: '/' },
        { label: '岗位管理', href: '/' },
        { label: title, href: `/jd/${jobId}` },
        { label: '编辑JD' },
      ]}
    >
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-[24px] font-medium leading-tight">编辑JD</h1>
          <p className="text-sm text-[#666] mt-1">{title} — 修改岗位信息并更新 AI 评估标准</p>
        </div>
      </div>

      <div className="max-w-[800px] mx-auto">
        <Card className="p-6 sm:p-8 !rounded-xl">
          <div className="flex flex-col gap-7">
            {/* Section 1: 基本信息 */}
            <section>
              <h2 className="text-base font-semibold text-[#1A1A1A] flex items-center gap-2 mb-5">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#7FD1AE" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="16" height="14" rx="2"/><path d="M7 2v4M13 2v4M2 8h16"/>
                </svg>
                岗位基本信息
              </h2>
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#1A1A1A]">职位名称</label>
                    <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="如：高级前端工程师" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#1A1A1A]">所属部门</label>
                    <Select value={dept} onChange={(e) => setDept(e.target.value)}>
                      <option value="">请选择部门</option>
                      <option>技术部</option>
                      <option>产品部</option>
                      <option>设计部</option>
                      <option>市场部</option>
                      <option>运营部</option>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#1A1A1A]">工作地点</label>
                    <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="如：北京市朝阳区" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#1A1A1A]">薪资范围</label>
                    <div className="grid grid-cols-[1fr_auto_1fr] gap-2 items-end">
                      <Input value={salaryMin} onChange={(e) => setSalaryMin(e.target.value)} placeholder="最低 如 15k" />
                      <span className="pb-3 text-[#888] font-light">—</span>
                      <Input value={salaryMax} onChange={(e) => setSalaryMax(e.target.value)} placeholder="最高 如 30k" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#1A1A1A]">岗位描述</label>
                  <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="请详细描述岗位职责、团队情况、发展前景…" />
                  <div className="text-xs text-[#888] text-right">{description.length} 字</div>
                </div>
              </div>
            </section>

            {/* Section 2: 标签要求 */}
            <section>
              <h2 className="text-base font-semibold text-[#1A1A1A] flex items-center gap-2 mb-5">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#7FD1AE" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h5l8 8-5 5-8-8V4z"/><circle cx="7" cy="7" r="1" fill="currentColor"/>
                </svg>
                标签要求
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#7FD1AE]/15 text-[#7FD1AE] font-medium ml-1">技能关键词</span>
              </h2>
              <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#1A1A1A]">
                    必要要求
                    <span className="text-xs text-[#888] font-normal ml-1">输入后按回车添加</span>
                  </label>
                  <TagInput tags={reqTags} onTagsChange={setReqTags} placeholder="输入技能后按回车…" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#1A1A1A]">
                    加分项
                    <span className="text-xs text-[#888] font-normal ml-1">输入后按回车添加</span>
                  </label>
                  <TagInput tags={bonusTags} onTagsChange={setBonusTags} placeholder="输入加分技能…" />
                </div>
              </div>
            </section>

            {/* Section 3: 评估标准 */}
            <section>
              <h2 className="text-base font-semibold text-[#1A1A1A] flex items-center gap-2 mb-5">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#7FD1AE" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="10" cy="10" r="7"/><path d="M10 6v4l3 2"/>
                </svg>
                评估标准
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#7FD1AE]/15 text-[#7FD1AE] font-medium ml-1">AI 评分权重</span>
              </h2>
              <CriteriaForm dimensions={dimensions} onDimensionsChange={setDimensions} />
            </section>

            {/* Section 4: 阈值配置 */}
            <section>
              <h2 className="text-base font-semibold text-[#1A1A1A] flex items-center gap-2 mb-5">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#7FD1AE" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 16h16M4 12l4-6 4 4 4-8"/>
                </svg>
                阈值配置
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#7FD1AE]/15 text-[#7FD1AE] font-medium ml-1">录取标准</span>
              </h2>
              <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
                {[
                  { label: '🔵 推荐阈值', desc: '分数 ≥ 此值时标记为「推荐」', defaultVal: 80 },
                  { label: '🟡 通过阈值', desc: '分数 ≥ 此值且 < 推荐阈值为「待定」', defaultVal: 60 },
                ].map((item) => (
                  <div key={item.label} className="bg-[#F0FBF6] rounded-xl p-5">
                    <div className="text-sm font-medium text-[#1A1A1A] mb-2">{item.label}</div>
                    <div className="text-xs text-[#888] mb-3">{item.desc}</div>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        defaultValue={item.defaultVal}
                        className="flex-1 h-2.5 accent-[#7FD1AE] cursor-pointer"
                      />
                      <span className="text-lg font-bold text-[#7FD1AE] min-w-[52px] text-center tabular-nums tracking-tight">
                        {item.defaultVal}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Bottom actions */}
          <div className="flex items-center justify-between mt-6">
            <div></div>
            <div className="flex items-center gap-2 ml-auto">
              <Button variant="secondary" onClick={() => router.back()}>
                取消
              </Button>
              <Button variant="primary" disabled={!title.trim() || saving} onClick={handleSave}>
                {saving ? '保存中...' : '更新JD'}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
