import {
  mysqlTable,
  varchar,
  text,
  int,
  float,
  boolean,
  json,
  index,
  uniqueIndex,
  mysqlEnum,
} from 'drizzle-orm/mysql-core';
import { sql } from 'drizzle-orm';

// ==================== JD岗位表 ====================
export const jdJobs = mysqlTable('jd_jobs', {
  id: varchar('id', { length: 32 }).primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  department: varchar('department', { length: 100 }),
  location: varchar('location', { length: 200 }),
  salaryMin: int('salary_min'),
  salaryMax: int('salary_max'),
  description: text('description'),
  requirements: json('requirements').$type<string[]>(),
  niceToHave: json('nice_to_have').$type<string[]>(),
  recommendThreshold: int('recommend_threshold').notNull().default(80),
  passThreshold: int('pass_threshold').notNull().default(60),
  dimensions: json('dimensions').$type<{ name: string; weight: number }[]>().default([]),
  createdAt: varchar('created_at', { length: 30 }).notNull().default(sql`(now())`),
  updatedAt: varchar('updated_at', { length: 30 }).notNull().default(sql`(now())`),
});

// ==================== 评估模板表 ====================
export const evaluationTemplates = mysqlTable('evaluation_templates', {
  id: varchar('id', { length: 32 }).primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  icon: varchar('icon', { length: 10 }).notNull().default('📋'),
  isPreset: boolean('is_preset').notNull().default(false),
  createdAt: varchar('created_at', { length: 30 }).notNull().default(sql`(now())`),
});

// ==================== 模板维度表 ====================
export const templateDimensions = mysqlTable('template_dimensions', {
  id: varchar('id', { length: 32 }).primaryKey(),
  templateId: varchar('template_id', { length: 32 }).notNull().references(() => evaluationTemplates.id, { onDelete: 'cascade' }),
  dimensionName: varchar('dimension_name', { length: 100 }).notNull(),
  weight: float('weight').notNull(),
  displayOrder: int('display_order').notNull().default(0),
}, (table) => [
  index('idx_template_dimensions_template_id').on(table.templateId),
]);

// ==================== 分析任务表 ====================
export const analysisTasks = mysqlTable('analysis_tasks', {
  id: varchar('id', { length: 32 }).primaryKey(),
  jdId: varchar('jd_id', { length: 32 }).notNull().references(() => jdJobs.id, { onDelete: 'cascade' }),
  status: mysqlEnum('status', ['pending', 'running', 'completed', 'failed', 'completed_with_errors']).notNull().default('pending'),
  resumeCount: int('resume_count').notNull().default(0),
  recommendCount: int('recommend_count').notNull().default(0),
  maybeCount: int('maybe_count').notNull().default(0),
  notRecommendCount: int('not_recommend_count').notNull().default(0),
  errorCount: int('error_count').notNull().default(0),
  reportPath: text('report_path'),
  durationSeconds: int('duration_seconds'),
  createdAt: varchar('created_at', { length: 30 }).notNull().default(sql`(now())`),
  completedAt: varchar('completed_at', { length: 30 }),
}, (table) => [
  index('idx_analysis_tasks_jd_id').on(table.jdId),
]);

// ==================== 任务评估维度快照表 ====================
export const taskDimensions = mysqlTable('task_dimensions', {
  id: varchar('id', { length: 32 }).primaryKey(),
  taskId: varchar('task_id', { length: 32 }).notNull().references(() => analysisTasks.id, { onDelete: 'cascade' }),
  dimensionName: varchar('dimension_name', { length: 100 }).notNull(),
  weight: float('weight').notNull(),
  displayOrder: int('display_order').notNull().default(0),
}, (table) => [
  index('idx_task_dimensions_task_id').on(table.taskId),
]);

// ==================== 简历表 ====================
export const resumes = mysqlTable('resumes', {
  id: varchar('id', { length: 32 }).primaryKey(),
  taskId: varchar('task_id', { length: 32 }).notNull().references(() => analysisTasks.id, { onDelete: 'cascade' }),
  fileName: varchar('file_name', { length: 255 }).notNull(),
  filePath: text('file_path').notNull(),
  fileSize: int('file_size'),
  rawText: text('raw_text'),
  parsedInfo: json('parsed_info').$type<{
    name: string;
    phone?: string;
    email?: string;
    education?: string;
    experienceYears?: number;
    companies?: string[];
    skills?: string[];
    projects?: Array<{ name: string; role: string; description: string }>;
    summary?: string;
  }>(),
  status: mysqlEnum('status', ['uploading', 'parsing', 'parsed', 'parse_failed', 'analyzing', 'analyzed', 'analysis_failed']).notNull().default('uploading'),
  overallScore: int('overall_score'),
  recommendation: mysqlEnum('recommendation', ['recommend', 'maybe', 'not_recommend']),
  aiComment: text('ai_comment'),
  interviewSuggestions: text('interview_suggestions'),
  strengths: json('strengths').$type<string[]>(),
  weaknesses: json('weaknesses').$type<string[]>(),
  uploadedAt: varchar('uploaded_at', { length: 30 }).notNull().default(sql`(now())`),
  parsedAt: varchar('parsed_at', { length: 30 }),
  analyzedAt: varchar('analyzed_at', { length: 30 }),
}, (table) => [
  index('idx_resumes_task_id').on(table.taskId),
]);

// ==================== 简历维度评分表 ====================
export const resumeScores = mysqlTable('resume_scores', {
  id: varchar('id', { length: 32 }).primaryKey(),
  resumeId: varchar('resume_id', { length: 32 }).notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  dimensionName: varchar('dimension_name', { length: 100 }).notNull(),
  score: int('score').notNull(),
  evidence: text('evidence'),
  gap: text('gap'),
}, (table) => [
  index('idx_resume_scores_resume_id').on(table.resumeId),
]);

// ==================== 简历关键词匹配表 ====================
export const resumeKeywords = mysqlTable('resume_keywords', {
  id: varchar('id', { length: 32 }).primaryKey(),
  resumeId: varchar('resume_id', { length: 32 }).notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  keyword: varchar('keyword', { length: 100 }).notNull(),
  matched: boolean('matched').notNull(),
  source: mysqlEnum('source', ['requirement', 'nice_to_have']).notNull(),
}, (table) => [
  index('idx_resume_keywords_resume_id').on(table.resumeId),
]);

// ==================== LLM配置表 ====================
export const llmConfigs = mysqlTable('llm_configs', {
  id: varchar('id', { length: 32 }).primaryKey(),
  apiUrl: varchar('api_url', { length: 500 }).notNull().default('https://api.deepseek.com/v1'),
  model: varchar('model', { length: 100 }).notNull().default('deepseek-v4-pro'),
  apiKey: text('api_key'),
  temperature: float('temperature').notNull().default(0.3),
  maxConcurrency: int('max_concurrency').notNull().default(5),
  timeout: int('timeout').notNull().default(60),
  isActive: boolean('is_active').notNull().default(true),
  updatedAt: varchar('updated_at', { length: 30 }).notNull().default(sql`(now())`),
});

// ==================== AI分析日志表 ====================
export const analysisLogs = mysqlTable('analysis_logs', {
  id: varchar('id', { length: 32 }).primaryKey(),
  taskId: varchar('task_id', { length: 32 }).notNull().references(() => analysisTasks.id, { onDelete: 'cascade' }),
  step: varchar('step', { length: 50 }).notNull(),
  message: text('message').notNull(),
  level: mysqlEnum('level', ['info', 'warn', 'error', 'success']).notNull().default('info'),
  createdAt: varchar('created_at', { length: 30 }).notNull().default(sql`(now())`),
}, (table) => [
  index('idx_analysis_logs_task_id').on(table.taskId),
]);
