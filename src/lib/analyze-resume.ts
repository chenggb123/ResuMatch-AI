import { db, schema } from '@/lib/db';
import { eq, asc } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';
import { extractText } from './parse-resume';
import https from 'https';

interface LlmConfig {
  apiUrl: string;
  model: string;
  apiKey: string;
  temperature: number;
  maxConcurrency: number;
  timeout: number;
}

interface JdInfo {
  title: string;
  department: string | null;
  description: string | null;
  requirements: string[];
  niceToHave: string[];
  dimensions: { name: string; weight: number }[];
}

interface LlmResult {
  overallScore: number;
  scores: Record<string, number>;
  recommendation: 'recommend' | 'maybe' | 'not_recommend';
  aiComment: string;
  interviewSuggestions: string;
  strengths: string[];
  weaknesses: string[];
  matchedKeywords: string[];
  unmatchedKeywords: string[];
}

function buildPrompt(jd: JdInfo, resumeText: string): string {
  let prompt = `你是一个专业的 AI 简历筛选助手。请严格根据以下岗位描述，对候选人的简历进行多维度评分和分析。

## 岗位信息
- 岗位名称：${jd.title}
- 所属部门：${jd.department ?? '未指定'}

## 岗位描述
${jd.description ?? '无'}

## 必要要求（关键词需要逐项核对匹配情况）
${jd.requirements.map((r) => `- ${r}`).join('\n')}

## 加分项
${jd.niceToHave.map((r) => `- ${r}`).join('\n')}

## 评估维度与权重
${jd.dimensions.map((d) => `- ${d.name}：${d.weight}%`).join('\n')}

---
## 简历内容
${resumeText.slice(0, 8000)}

---
请按以下步骤分析：
1. 提取候选人姓名、工作年限、教育背景、技能关键词
2. 对照必要要求和加分项，逐项标记匹配/不匹配
3. 按评估维度分别打分（0-100分），加权计算综合得分
4. 给出推荐结论和综合评价

请严格按以下 JSON 格式返回，不要包含其他内容：
{
  "name": "候选人姓名",
  "overallScore": <0-100 综合评分>,
  "scores": { "维度名": <0-100 分数> },
  "recommendation": "recommend" | "maybe" | "not_recommend",
  "aiComment": "综合评价（30字以内）",
  "interviewSuggestions": "面试建议（30字以内）",
  "strengths": ["优势1", "优势2"],
  "weaknesses": ["不足1", "不足2"],
  "matchedKeywords": ["匹配的必要要求关键词"],
  "unmatchedKeywords": ["不匹配的必要要求关键词"]
}`;
  return prompt;
}

function parseLlmResponse(text: string): LlmResult {
  // Try to extract JSON from the response (handle markdown code blocks)
  let jsonStr = text.trim();
  const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) {
    jsonStr = jsonMatch[1].trim();
  }
  const data = JSON.parse(jsonStr);
  return {
    overallScore: data.overallScore ?? 0,
    scores: data.scores ?? {},
    recommendation: data.recommendation ?? 'maybe',
    aiComment: data.aiComment ?? '',
    interviewSuggestions: data.interviewSuggestions ?? '',
    strengths: data.strengths ?? [],
    weaknesses: data.weaknesses ?? [],
    matchedKeywords: data.matchedKeywords ?? [],
    unmatchedKeywords: data.unmatchedKeywords ?? [],
  };
}

async function callLlm(config: LlmConfig, prompt: string): Promise<string> {
  const baseUrl = config.apiUrl.replace(/\/+$/, '');
  const url = new URL(`${baseUrl}/chat/completions`);

  const body = JSON.stringify({
    model: config.model,
    messages: [{ role: 'user', content: prompt }],
    temperature: config.temperature ?? 0.3,
    max_tokens: 2048,
  });

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: url.hostname,
        port: Number(url.port) || 443,
        path: url.pathname + url.search,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${config.apiKey}`,
          'Content-Length': Buffer.byteLength(body),
        },
        timeout: (config.timeout || 120) * 1000,
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
            try {
              const parsed = JSON.parse(data);
              const content = parsed?.choices?.[0]?.message?.content ?? '';
              if (!content) reject(new Error('LLM 返回为空'));
              else resolve(content);
            } catch {
              reject(new Error(`LLM 返回解析失败: ${data.slice(0, 200)}`));
            }
          } else {
            reject(new Error(`LLM API error (${res.statusCode}): ${data.slice(0, 200)}`));
          }
        });
      },
    );

    req.on('error', (err) => reject(new Error(`LLM 请求失败: ${err.message}`)));
    req.on('timeout', () => { req.destroy(); reject(new Error('LLM 请求超时')); });
    req.write(body);
    req.end();
  });
}

async function log(taskId: string, step: string, message: string, level: 'info' | 'warn' | 'error' | 'success' = 'info') {
  await db.insert(schema.analysisLogs).values({
    id: uuidv4().replace(/-/g, '').slice(0, 32),
    taskId,
    step,
    message,
    level,
  });
}

async function processSingleResume(
  resumeId: string,
  filePath: string,
  jd: JdInfo,
  config: LlmConfig,
  taskId: string,
  index: number,
  total: number,
): Promise<void> {
  // Update status to analyzing
  await db.update(schema.resumes).set({ status: 'analyzing' }).where(eq(schema.resumes.id, resumeId));

  await log(taskId, '3', `(${index}/${total}) 正在解析简历文件...`);

  // Extract text
  let resumeText: string;
  try {
    resumeText = await extractText(filePath);
  } catch (err: any) {
    await db.update(schema.resumes).set({ status: 'analysis_failed' }).where(eq(schema.resumes.id, resumeId));
    await log(taskId, '3', `(${index}/${total}) 文件解析失败: ${err.message}`, 'error');
    return;
  }

  await log(taskId, '3', `(${index}/${total}) 文本提取完成，正在请求 AI 评分...`);

  // Build prompt and call LLM
  const prompt = buildPrompt(jd, resumeText);
  let llmResult: LlmResult;
  try {
    const response = await callLlm(config, prompt);
    llmResult = parseLlmResponse(response);
  } catch (err: any) {
    await db.update(schema.resumes).set({ status: 'analysis_failed' }).where(eq(schema.resumes.id, resumeId));
    await log(taskId, '3', `(${index}/${total}) AI 评分失败: ${err.message}`, 'error');
    return;
  }

  await log(taskId, '3', `(${index}/${total}) 评分完成: ${llmResult.overallScore}分`);

  // Determine recommendation value
  let recommendation: 'recommend' | 'maybe' | 'not_recommend' | null = llmResult.recommendation;

  // Save results
  await db.update(schema.resumes).set({
    status: 'analyzed',
    overallScore: llmResult.overallScore,
    recommendation,
    aiComment: llmResult.aiComment,
    interviewSuggestions: llmResult.interviewSuggestions,
    strengths: llmResult.strengths,
    weaknesses: llmResult.weaknesses,
    analyzedAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
  }).where(eq(schema.resumes.id, resumeId));

  // Save dimension scores
  for (const [dimName, score] of Object.entries(llmResult.scores)) {
    await db.insert(schema.resumeScores).values({
      id: uuidv4().replace(/-/g, '').slice(0, 32),
      resumeId,
      dimensionName: dimName,
      score: Math.round(score),
    });
  }

  // Save keyword matches (requirements)
  for (const kw of llmResult.matchedKeywords) {
    await db.insert(schema.resumeKeywords).values({
      id: uuidv4().replace(/-/g, '').slice(0, 32),
      resumeId,
      keyword: kw,
      matched: true,
      source: 'requirement',
    });
  }
  for (const kw of llmResult.unmatchedKeywords) {
    await db.insert(schema.resumeKeywords).values({
      id: uuidv4().replace(/-/g, '').slice(0, 32),
      resumeId,
      keyword: kw,
      matched: false,
      source: 'requirement',
    });
  }
}

export async function runAnalysis(taskId: string, jdId: string): Promise<void> {
  // Mark task as running
  await db.update(schema.analysisTasks).set({ status: 'running' }).where(eq(schema.analysisTasks.id, taskId));

  try {
    await log(taskId, '1', 'AI 分析引擎启动，加载配置...');

    // Read JD info
    const jdRows = await db.select().from(schema.jdJobs).where(eq(schema.jdJobs.id, jdId));
    if (!jdRows.length) throw new Error('岗位不存在');
    const jdRow = jdRows[0];

    await log(taskId, '1', `岗位: ${jdRow.title}`);

    // Read task dimensions
    const dimRows = await db
      .select()
      .from(schema.taskDimensions)
      .where(eq(schema.taskDimensions.taskId, taskId))
      .orderBy(asc(schema.taskDimensions.displayOrder));

    // If no task dimensions, use defaults
    const dimensions = dimRows.length > 0
      ? dimRows.map((d) => ({ name: d.dimensionName, weight: d.weight }))
      : [
        { name: '技能匹配度', weight: 40 },
        { name: '工作经验', weight: 25 },
        { name: '项目经验', weight: 20 },
        { name: '学历背景', weight: 5 },
        { name: '软技能', weight: 10 },
      ];

    const jd: JdInfo = {
      title: jdRow.title,
      department: jdRow.department,
      description: jdRow.description,
      requirements: (jdRow.requirements ?? []) as string[],
      niceToHave: (jdRow.niceToHave ?? []) as string[],
      dimensions,
    };

    await log(taskId, '2', `岗位画像加载完成: ${dimensions.length} 个评估维度`);

    // Read LLM config
    const configRows = await db.select().from(schema.llmConfigs).where(eq(schema.llmConfigs.isActive, true));
    const configRow = configRows[0];
    const config: LlmConfig = {
      apiUrl: configRow?.apiUrl ?? 'https://api.deepseek.com/v1',
      model: configRow?.model ?? 'deepseek-v4-pro',
      apiKey: configRow?.apiKey ?? '',
      temperature: configRow?.temperature ?? 0.3,
      maxConcurrency: configRow?.maxConcurrency ?? 5,
      timeout: configRow?.timeout ?? 60,
    };

    await log(taskId, '2', `LLM 配置就绪: ${config.model} | 并发数: ${config.maxConcurrency}`);

    // Read all parsed resumes
    const allResumes = await db
      .select()
      .from(schema.resumes)
      .where(eq(schema.resumes.taskId, taskId));

    const toAnalyze = allResumes.filter((r) => r.status === 'parsed' || r.status === 'analyzing' || r.status === 'analyzed');

    await log(taskId, '3', `开始分析 ${toAnalyze.length} 份简历 (并发 ${config.maxConcurrency})...`);

    // Process with concurrency control
    const startTime = Date.now();
    const queue = [...toAnalyze];
    let completed = 0;
    const errors: string[] = [];

    async function worker() {
      while (queue.length > 0) {
        const resume = queue.shift()!;
        const idx = toAnalyze.length - queue.length;
        try {
          await processSingleResume(
            resume.id,
            resume.filePath,
            jd,
            config,
            taskId,
            idx,
            toAnalyze.length,
          );
          completed++;
        } catch (err: any) {
          errors.push(`${resume.fileName}: ${err.message}`);
          completed++;
        }
      }
    }

    // Start workers up to concurrency limit
    const workerCount = Math.min(config.maxConcurrency, toAnalyze.length);
    const workers = Array.from({ length: workerCount }, () => worker());
    await Promise.all(workers);

    const duration = Math.round((Date.now() - startTime) / 1000);

    // Calculate stats
    const analyzedResumes = await db
      .select()
      .from(schema.resumes)
      .where(eq(schema.resumes.taskId, taskId));

    let recommendCount = 0;
    let maybeCount = 0;
    let notRecommendCount = 0;
    let errorCount = 0;

    for (const r of analyzedResumes) {
      if (r.status === 'analysis_failed') errorCount++;
      else if (r.recommendation === 'recommend') recommendCount++;
      else if (r.recommendation === 'maybe') maybeCount++;
      else if (r.recommendation === 'not_recommend') notRecommendCount++;
    }

    // Update task status
    const status = errors.length > 0 && completed > errors.length ? 'completed_with_errors' : 'completed';
    await db.update(schema.analysisTasks).set({
      status,
      recommendCount,
      maybeCount,
      notRecommendCount,
      errorCount,
      durationSeconds: duration,
      completedAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
    }).where(eq(schema.analysisTasks.id, taskId));

    await log(taskId, '4', `分析完成: 推荐 ${recommendCount} 人 · 待定 ${maybeCount} 人 · 不推荐 ${notRecommendCount} 人 · 异常 ${errorCount} 人`, 'success');
    await log(taskId, '4', `总耗时 ${duration} 秒`, 'success');

    if (errors.length > 0) {
      for (const err of errors) {
        await log(taskId, '3', `处理异常: ${err}`, 'warn');
      }
    }
  } catch (err: any) {
    await db.update(schema.analysisTasks).set({ status: 'failed' }).where(eq(schema.analysisTasks.id, taskId));
    await log(taskId, '0', `分析失败: ${err.message}`, 'error');
  }
}
