import mysql from 'mysql2/promise';
import { drizzle } from 'drizzle-orm/mysql2';
import * as schema from './schema';

const pool = mysql.createPool({
  host: '127.0.0.1',
  port: 3307,
  user: 'resumatch',
  password: 'resumatch123',
  database: 'resumatch',
  waitForConnections: true,
  connectionLimit: 5,
});

const db = drizzle(pool, { schema, mode: 'default' });

function parseSalary(salary: string): { min: number; max: number } {
  const parts = salary.replace('k', 'K').split('-');
  return {
    min: parseInt(parts[0]) || 0,
    max: parseInt(parts[1]) || 0,
  };
}

function gradeToRecommendation(grade: string): 'recommend' | 'maybe' | 'not_recommend' | null {
  switch (grade) {
    case 'recommended': return 'recommend';
    case 'pending': return 'maybe';
    case 'rejected': return 'not_recommend';
    default: return null;
  }
}

function gradeToStatus(grade: string): string {
  if (grade === 'error') return 'analysis_failed';
  return 'analyzed';
}

async function seed() {
  console.log('🧹 清空已有数据...');
  await db.delete(schema.analysisLogs);
  await db.delete(schema.resumeKeywords);
  await db.delete(schema.resumeScores);
  await db.delete(schema.resumes);
  await db.delete(schema.taskDimensions);
  await db.delete(schema.analysisTasks);
  await db.delete(schema.templateDimensions);
  await db.delete(schema.evaluationTemplates);
  await db.delete(schema.llmConfigs);
  await db.delete(schema.jdJobs);

  // ─── 1. JD Jobs ──────────────────────────────────
  console.log('📋 插入岗位数据...');
  const jobsData = [
    {
      id: '1', title: '高级前端工程师', department: '技术部', location: '北京',
      salaryMin: 25, salaryMax: 40,
      description: '负责公司核心产品 Web 前端架构设计与开发，带领前端团队推进技术栈升级与工程化建设。参与技术选型与框架搭建，确保产品在高并发场景下保持优秀性能。',
      requirements: ['React', 'TypeScript', '3年+ 前端经验', '微前端架构', 'Webpack/Vite'],
      niceToHave: ['Node.js 全栈能力', '开源项目贡献', '性能优化经验'],
      recommendThreshold: 80, passThreshold: 60,
      createdAt: '2026-05-21 10:00:00',
    },
    {
      id: '2', title: '资深后端工程师', department: '技术部', location: '北京',
      salaryMin: 30, salaryMax: 50,
      description: '负责高并发微服务架构设计与研发，主导核心业务系统重构。',
      requirements: ['Go', '微服务', 'K8s', 'MySQL', 'Redis'],
      niceToHave: ['Service Mesh', '分布式事务经验'],
      recommendThreshold: 80, passThreshold: 60,
      createdAt: '2026-05-20 09:00:00',
    },
    {
      id: '3', title: '高级产品经理', department: '产品部', location: '上海',
      salaryMin: 25, salaryMax: 40,
      description: '负责AI方向产品的规划与落地，制定产品路线图并推动跨团队协作。',
      requirements: ['AI产品', '数据分析', '用户增长', '竞品分析'],
      niceToHave: ['技术背景', '英语流利'],
      recommendThreshold: 80, passThreshold: 60,
      createdAt: '2026-05-19 14:00:00',
    },
    {
      id: '4', title: 'UI/UX 设计师', department: '设计部', location: '杭州',
      salaryMin: 20, salaryMax: 35,
      description: '负责产品视觉与交互设计，构建并维护设计系统。',
      requirements: ['Figma', '设计系统', '用户研究', '动效'],
      niceToHave: ['动效设计', '3D渲染'],
      recommendThreshold: 80, passThreshold: 60,
      createdAt: '2026-05-18 11:00:00',
    },
    {
      id: '5', title: '测试开发工程师', department: '质量部', location: '北京',
      salaryMin: 20, salaryMax: 35,
      description: '负责自动化测试框架搭建与维护，推动CI/CD流程优化。',
      requirements: ['自动化', 'Python', 'CI/CD', '性能测试', 'Selenium'],
      niceToHave: ['混沌工程', '全链路压测'],
      recommendThreshold: 80, passThreshold: 60,
      createdAt: '2026-05-17 16:00:00',
    },
  ];

  for (const j of jobsData) {
    await db.insert(schema.jdJobs).values(j);
  }
  console.log(`  ✓ 插入 ${jobsData.length} 个岗位`);

  // ─── 2. Evaluation Templates ─────────────────────
  console.log('📝 插入评估模板...');
  const templates: { id: string; name: string; icon: string; isPreset: boolean; dimensions: { name: string; weight: number }[] }[] = [
    { id: 'tpl_tech', name: '技术岗模板', icon: '💻', isPreset: true, dimensions: [{ name: '技能匹配度', weight: 40 }, { name: '工作经验', weight: 25 }, { name: '项目经验', weight: 20 }, { name: '学历背景', weight: 5 }, { name: '软技能', weight: 10 }] },
    { id: 'tpl_mgmt', name: '管理岗模板', icon: '👥', isPreset: true, dimensions: [{ name: '领导力', weight: 30 }, { name: '工作经验', weight: 25 }, { name: '战略思维', weight: 20 }, { name: '学历背景', weight: 10 }, { name: '行业认知', weight: 15 }] },
    { id: 'tpl_general', name: '通用岗模板', icon: '📋', isPreset: true, dimensions: [{ name: '技能匹配度', weight: 30 }, { name: '工作经验', weight: 25 }, { name: '项目经验', weight: 20 }, { name: '学历背景', weight: 10 }, { name: '软技能', weight: 15 }] },
  ];

  for (const tpl of templates) {
    await db.insert(schema.evaluationTemplates).values({
      id: tpl.id, name: tpl.name, icon: tpl.icon, isPreset: tpl.isPreset,
    });
    for (let i = 0; i < tpl.dimensions.length; i++) {
      const d = tpl.dimensions[i];
      await db.insert(schema.templateDimensions).values({
        id: `${tpl.id}_dim_${i + 1}`,
        templateId: tpl.id,
        dimensionName: d.name,
        weight: d.weight,
        displayOrder: i + 1,
      });
    }
  }
  console.log(`  ✓ 插入 ${templates.length} 个评估模板`);

  // ─── 3. Analysis Tasks ──────────────────────────
  console.log('📊 插入分析任务...');
  // Map: task id -> job id
  const taskJobMap: Record<number, string> = { 3: '1', 2: '2', 1: '5' };

  const rawTasks = [
    { id: 3, date: '2026-05-24 17:00:00', status: 'completed' as const, stats: { resumes: 12, recommended: 3, pending: 5, rejected: 3, error: 1, duration: '8分' } },
    { id: 2, date: '2026-05-20 10:30:00', status: 'completed' as const, stats: { resumes: 8, recommended: 2, pending: 3, rejected: 3, duration: '5分' } },
    { id: 1, date: '2026-05-18 14:00:00', status: 'failed' as const, stats: { resumes: 5, recommended: 0, pending: 0, rejected: 0, error: 2, duration: '3分' } },
  ];

  for (const t of rawTasks) {
    const jdId = taskJobMap[t.id];
    const durSeconds = parseInt(t.stats.duration) * 60;
    await db.insert(schema.analysisTasks).values({
      id: String(t.id),
      jdId,
      status: t.status === 'failed' ? 'failed' : 'completed',
      resumeCount: t.stats.resumes,
      recommendCount: t.stats.recommended ?? 0,
      maybeCount: t.stats.pending ?? 0,
      notRecommendCount: t.stats.rejected ?? 0,
      errorCount: t.stats.error ?? 0,
      durationSeconds: durSeconds,
      createdAt: t.date,
      completedAt: t.date,
    });
  }
  console.log(`  ✓ 插入 ${rawTasks.length} 个分析任务`);

  // ─── 4. Task Dimensions (snapshot) ──────────────
  console.log('📐 插入任务维度快照...');
  const defaultDims = [
    { name: '技能匹配度', weight: 40 },
    { name: '工作经验', weight: 25 },
    { name: '项目经验', weight: 20 },
    { name: '学历背景', weight: 5 },
    { name: '软技能', weight: 10 },
  ];

  for (const t of rawTasks) {
    for (let i = 0; i < defaultDims.length; i++) {
      await db.insert(schema.taskDimensions).values({
        id: `td_${t.id}_${i + 1}`,
        taskId: String(t.id),
        dimensionName: defaultDims[i].name,
        weight: defaultDims[i].weight,
        displayOrder: i + 1,
      });
    }
  }

  // ─── 5. Resumes + Scores + Keywords ────────────
  console.log('📄 插入简历数据...');
  const reportCandidates: Record<string, any[]> = {
    '3': [
      { name: '张明远', brief: '阿里巴巴 / 5年', score: 92, grade: 'recommended', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: true }, { n: '微前端', m: true }, { n: 'Node.js', m: false }], scores: [95, 90, 93, 88, 91] },
      { name: '王浩', brief: '腾讯 / 6年', score: 88, grade: 'recommended', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: true }, { n: '微前端', m: false }, { n: 'Node.js', m: true }], scores: [90, 92, 85, 90, 85] },
      { name: '李雪', brief: '字节跳动 / 4年', score: 85, grade: 'recommended', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: false }, { n: '微前端', m: true }, { n: 'Node.js', m: false }], scores: [86, 82, 88, 85, 84] },
      { name: '陈芳', brief: '字节跳动 / 4年', score: 75, grade: 'pending', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: true }, { n: '微前端', m: false }], scores: [72, 70, 78, 80, 75] },
      { name: '赵思远', brief: '京东 / 3年', score: 68, grade: 'pending', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: false }, { n: '微前端', m: false }], scores: [70, 62, 68, 75, 65] },
      { name: '刘洋', brief: '美团 / 5年', score: 72, grade: 'pending', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: true }, { n: '微前端', m: false }], scores: [75, 68, 72, 78, 70] },
      { name: '孙悦', brief: '拼多多 / 4年', score: 60, grade: 'pending', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: false }], scores: [62, 58, 60, 70, 58] },
      { name: '周鹏', brief: '某小公司 / 1年', score: 42, grade: 'rejected', keywords: [{ n: 'React', m: false }], scores: [40, 35, 42, 60, 38] },
      { name: '吴凯', brief: '某小公司 / 2年', score: 38, grade: 'rejected', keywords: [], scores: [35, 32, 38, 55, 35] },
      { name: '郑晓', brief: '某小公司 / 1年', score: 35, grade: 'rejected', keywords: [], scores: [32, 30, 35, 50, 32] },
      { name: '马涛', brief: '未知', score: 0, grade: 'error', keywords: [] },
      { name: '黄丽', brief: '未知', score: 0, grade: 'error', keywords: [] },
    ],
    '2': [
      { name: '林建国', brief: '华为 / 7年', score: 91, grade: 'recommended', keywords: [{ n: 'Go', m: true }, { n: '微服务', m: true }, { n: 'K8s', m: true }], scores: [93, 90, 92, 86, 90] },
      { name: '何晓明', brief: '腾讯 / 5年', score: 87, grade: 'recommended', keywords: [{ n: 'Go', m: true }, { n: '微服务', m: true }, { n: 'MySQL', m: true }], scores: [89, 86, 84, 88, 85] },
      { name: '钱芳', brief: '携程 / 4年', score: 73, grade: 'pending', keywords: [{ n: 'Java', m: true }, { n: '微服务', m: true }], scores: [75, 70, 72, 80, 72] },
      { name: '许文强', brief: '网易 / 3年', score: 65, grade: 'pending', keywords: [{ n: 'Java', m: true }, { n: 'MySQL', m: true }], scores: [67, 62, 64, 72, 63] },
      { name: '冯磊', brief: '某金融科技 / 2年', score: 55, grade: 'rejected', keywords: [{ n: 'Java', m: true }], scores: [57, 52, 54, 65, 52] },
      { name: '唐婉', brief: '某初创 / 2年', score: 48, grade: 'rejected', keywords: [], scores: [50, 45, 46, 60, 45] },
      { name: '沈浩', brief: '某初创 / 1年', score: 32, grade: 'rejected', keywords: [], scores: [34, 30, 32, 50, 30] },
      { name: '韩冰', brief: '某外包 / 1年', score: 28, grade: 'rejected', keywords: [], scores: [30, 25, 28, 45, 26] },
    ],
    '1': [
      { name: '蔡明', brief: '某银行 / 4年', score: 62, grade: 'pending', keywords: [], scores: [64, 58, 60, 72, 60] },
      { name: '丁宁', brief: '某外包 / 3年', score: 45, grade: 'rejected', keywords: [], scores: [47, 42, 44, 60, 42] },
      { name: '叶秋', brief: '未知', score: 0, grade: 'error', keywords: [] },
      { name: '魏然', brief: '未知', score: 0, grade: 'error', keywords: [] },
      { name: '任飞', brief: '某小公司 / 2年', score: 52, grade: 'rejected', keywords: [], scores: [54, 48, 50, 65, 48] },
    ],
  };

  let totalResumes = 0;
  let totalScores = 0;
  let totalKeywords = 0;

  for (const taskIdStr of Object.keys(reportCandidates)) {
    const candidates = reportCandidates[taskIdStr];
    for (let ci = 0; ci < candidates.length; ci++) {
      const c = candidates[ci];
      const resumeId = `res_${taskIdStr}_${ci + 1}`;

      await db.insert(schema.resumes).values({
        id: resumeId,
        taskId: taskIdStr,
        fileName: `${c.name}.pdf`,
        filePath: `/uploads/${taskIdStr}/${resumeId}.pdf`,
        fileSize: Math.floor(Math.random() * 500000) + 100000,
        parsedInfo: { name: c.name, summary: c.comment || '' } as any,
        status: c.grade === 'error' ? 'analysis_failed' : 'analyzed',
        overallScore: c.score > 0 ? c.score : null,
        recommendation: gradeToRecommendation(c.grade),
        aiComment: c.comment || '',
        strengths: [],
        weaknesses: [],
      });
      totalResumes++;

      // Scores
      if (c.scores && c.scores.length > 0) {
        const dimNames = ['技能匹配度', '工作经验', '项目经验', '学历背景', '软技能'];
        for (let si = 0; si < c.scores.length; si++) {
          await db.insert(schema.resumeScores).values({
            id: `rs_${resumeId}_${si + 1}`,
            resumeId,
            dimensionName: dimNames[si] || `dim_${si}`,
            score: c.scores[si],
          });
          totalScores++;
        }
      }

      // Keywords
      if (c.keywords && c.keywords.length > 0) {
        for (const kw of c.keywords) {
          await db.insert(schema.resumeKeywords).values({
            id: `rk_${resumeId}_${totalKeywords + 1}`,
            resumeId,
            keyword: kw.n,
            matched: kw.m,
            source: 'requirement',
          });
          totalKeywords++;
        }
      }
    }
  }
  console.log(`  ✓ 插入 ${totalResumes} 份简历, ${totalScores} 条评分, ${totalKeywords} 条关键词`);

  // ─── 6. LLM Config ─────────────────────────────
  console.log('⚙️ 插入LLM配置...');
  await db.insert(schema.llmConfigs).values({
    id: 'llm_default',
    apiUrl: 'https://api.deepseek.com/v1',
    model: 'deepseek-v4-pro',
    apiKey: '',
    temperature: 0.3,
    maxConcurrency: 5,
    timeout: 60,
    isActive: true,
  });

  // ─── 7. Analysis Logs ──────────────────────────
  console.log('📝 插入分析日志...');
  const logMessages: { step: string; message: string; level: 'info' | 'success' }[] = [
    { step: '1', message: 'AI 分析引擎就绪，模型版本: ResuMatch-LLM v4.2', level: 'info' },
    { step: '1', message: 'PDF 文本提取完成，结构化字段识别中', level: 'info' },
    { step: '2', message: '岗位画像向量 (384-dim) 构建完成', level: 'info' },
    { step: '3', message: '语义相似度计算完成 · 综合排名生成中', level: 'info' },
    { step: '4', message: 'AI 评语生成 · 每条候选人评价已写入', level: 'info' },
    { step: '4', message: '—— AI 筛选流程全部完成 ——', level: 'success' },
  ];

  for (const t of rawTasks) {
    if (t.status === 'completed') {
      for (const log of logMessages) {
        await db.insert(schema.analysisLogs).values({
          id: `log_${t.id}_${log.step}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          taskId: String(t.id),
          step: log.step,
          message: log.message,
          level: log.level,
        });
      }
    }
  }

  console.log('\n✅ 种子数据导入完成!');
  await pool.end();
}

seed().catch((err) => {
  console.error('❌ 种子数据导入失败:', err);
  process.exit(1);
});
