# ResuMatch AI 数据库设计

MySQL 8.0+，数据库名 `resumatch`，编码 `utf8mb4`。

## ER 概览

```
jd_jobs (1) ──→ (N) analysis_tasks (1) ──→ (N) resumes (1) ──→ (N) resume_scores
                                                                    ──→ (N) resume_keywords
                         (1) ──→ (N) analysis_logs
                         (1) ──→ (N) task_dimensions

evaluation_templates (1) ──→ (N) template_dimensions
```

## 表结构

### 1. jd_jobs — JD 岗位表

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | varchar(32) | PK | UUID |
| title | varchar(255) | NOT NULL | 岗位名称 |
| department | varchar(100) | nullable | 所属部门 |
| location | varchar(200) | nullable | 工作地点 |
| salary_min | int | nullable | 薪资下限(K) |
| salary_max | int | nullable | 薪资上限(K) |
| description | text | nullable | 岗位描述 |
| requirements | json | nullable | 必要要求(`string[]`) |
| nice_to_have | json | nullable | 加分项(`string[]`) |
| recommend_threshold | int | NOT NULL DEFAULT 80 | 推荐阈值 |
| pass_threshold | int | NOT NULL DEFAULT 60 | 及格阈值 |
| dimensions | json | DEFAULT '[]' | 评估维度(`{name,weight}[]`) |
| created_at | varchar(30) | NOT NULL DEFAULT now() | 创建时间(UTC) |
| updated_at | varchar(30) | NOT NULL DEFAULT now() | 更新时间(UTC) |

> `dimensions` 列直接存储 JSON 作为默认维度配置，创建任务时会快照到 `task_dimensions` 表。

---

### 2. evaluation_templates — 评估模板表

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | varchar(32) | PK | UUID |
| name | varchar(100) | NOT NULL | 模板名称 |
| icon | varchar(10) | NOT NULL DEFAULT '📋' | 图标 |
| is_preset | boolean | NOT NULL DEFAULT false | 是否预设模板 |
| created_at | varchar(30) | NOT NULL DEFAULT now() | 创建时间 |

---

### 3. template_dimensions — 模板维度表

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | varchar(32) | PK | UUID |
| template_id | varchar(32) | NOT NULL, FK→evaluation_templates.id ON DELETE CASCADE | 所属模板 |
| dimension_name | varchar(100) | NOT NULL | 维度名称 |
| weight | float | NOT NULL | 权重百分比 |
| display_order | int | NOT NULL DEFAULT 0 | 排序 |

索引：`idx_template_dimensions_template_id` on (template_id)

---

### 4. analysis_tasks — 分析任务表

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | varchar(32) | PK | UUID |
| jd_id | varchar(32) | NOT NULL, FK→jd_jobs.id ON DELETE CASCADE | 关联岗位 |
| status | enum('pending','running','completed','failed','completed_with_errors') | NOT NULL DEFAULT 'pending' | 任务状态 |
| resume_count | int | NOT NULL DEFAULT 0 | 简历总数 |
| recommend_count | int | NOT NULL DEFAULT 0 | 推荐人数 |
| maybe_count | int | NOT NULL DEFAULT 0 | 待定人数 |
| not_recommend_count | int | NOT NULL DEFAULT 0 | 淘汰人数 |
| error_count | int | NOT NULL DEFAULT 0 | 异常人数 |
| report_path | text | nullable | 报告路径 |
| duration_seconds | int | nullable | 耗时(秒) |
| created_at | varchar(30) | NOT NULL DEFAULT now() | 创建时间(UTC) |
| completed_at | varchar(30) | nullable | 完成时间(UTC) |

索引：`idx_analysis_tasks_jd_id` on (jd_id)

> 每次上传简历创建一条任务记录，状态流转：`pending` → `running` → `completed` / `completed_with_errors` / `failed`。

---

### 5. task_dimensions — 任务评估维度快照表

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | varchar(32) | PK | UUID |
| task_id | varchar(32) | NOT NULL, FK→analysis_tasks.id ON DELETE CASCADE | 所属任务 |
| dimension_name | varchar(100) | NOT NULL | 维度名称 |
| weight | float | NOT NULL | 权重百分比 |
| display_order | int | NOT NULL DEFAULT 0 | 排序 |

索引：`idx_task_dimensions_task_id` on (task_id)

> 任务创建时从 JD 的 `dimensions` 或默认维度快照而来，保证历史任务使用当时的评估标准。

---

### 6. resumes — 简历表

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | varchar(32) | PK | UUID |
| task_id | varchar(32) | NOT NULL, FK→analysis_tasks.id ON DELETE CASCADE | 所属任务 |
| file_name | varchar(255) | NOT NULL | 原始文件名 |
| file_path | text | NOT NULL | 服务器存储路径 |
| file_size | int | nullable | 文件大小(字节) |
| raw_text | text | nullable | 提取的纯文本 |
| parsed_info | json | nullable | 结构化解析结果 |
| status | enum('uploading','parsing','parsed','parse_failed','analyzing','analyzed','analysis_failed') | NOT NULL DEFAULT 'uploading' | 处理状态 |
| overall_score | int | nullable | 综合评分(0-100) |
| recommendation | enum('recommend','maybe','not_recommend') | nullable | 推荐结论 |
| ai_comment | text | nullable | AI 评语 |
| interview_suggestions | text | nullable | 面试建议 |
| strengths | json | nullable | 优势列表(`string[]`) |
| weaknesses | json | nullable | 不足列表(`string[]`) |
| uploaded_at | varchar(30) | NOT NULL DEFAULT now() | 上传时间(UTC) |
| parsed_at | varchar(30) | nullable | 解析完成时间 |
| analyzed_at | varchar(30) | nullable | 分析完成时间 |

索引：`idx_resumes_task_id` on (task_id)

> `parsed_info` 结构：
> ```ts
> {
>   name: string;          // 候选人姓名
>   phone?: string;        // 电话
>   email?: string;        // 邮箱
>   education?: string;    // 教育背景
>   experienceYears?: number; // 工作年限
>   companies?: string[];  // 公司列表
>   skills?: string[];     // 技能列表
>   projects?: Array<{ name: string; role: string; description: string }>; // 项目经验
>   summary?: string;      // 总结
> }
> ```

状态流转：`uploading` → `parsing` → `parsed` → `analyzing` → `analyzed`
异常分支：`parsing` → `parse_failed`，`analyzing` → `analysis_failed`

---

### 7. resume_scores — 简历维度评分表

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | varchar(32) | PK | UUID |
| resume_id | varchar(32) | NOT NULL, FK→resumes.id ON DELETE CASCADE | 所属简历 |
| dimension_name | varchar(100) | NOT NULL | 维度名称 |
| score | int | NOT NULL | 评分(0-100) |
| evidence | text | nullable | 评分依据 |
| gap | text | nullable | 差距说明 |

索引：`idx_resume_scores_resume_id` on (resume_id)

---

### 8. resume_keywords — 简历关键词匹配表

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | varchar(32) | PK | UUID |
| resume_id | varchar(32) | NOT NULL, FK→resumes.id ON DELETE CASCADE | 所属简历 |
| keyword | varchar(100) | NOT NULL | 关键词 |
| matched | boolean | NOT NULL | 是否匹配 |
| source | enum('requirement','nice_to_have') | NOT NULL | 来源(必要要求/加分项) |

索引：`idx_resume_keywords_resume_id` on (resume_id)

---

### 9. llm_configs — LLM 配置表

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | varchar(32) | PK | UUID |
| api_url | varchar(500) | NOT NULL DEFAULT 'https://api.deepseek.com/v1' | API 地址 |
| model | varchar(100) | NOT NULL DEFAULT 'deepseek-v4-pro' | 模型名称 |
| api_key | text | nullable | API Key |
| temperature | float | NOT NULL DEFAULT 0.3 | 温度参数 |
| max_concurrency | int | NOT NULL DEFAULT 5 | 最大并发数 |
| timeout | int | NOT NULL DEFAULT 60 | 超时时间(秒) |
| is_active | boolean | NOT NULL DEFAULT true | 是否启用 |
| updated_at | varchar(30) | NOT NULL DEFAULT now() | 更新时间 |

> 系统当前使用 DeepSeek V4 Pro 模型，API 通过 `https` 模块调用。

---

### 10. analysis_logs — AI 分析日志表

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | varchar(32) | PK | UUID |
| task_id | varchar(32) | NOT NULL, FK→analysis_tasks.id ON DELETE CASCADE | 所属任务 |
| step | varchar(50) | NOT NULL | 步骤编号 |
| message | text | NOT NULL | 日志内容 |
| level | enum('info','warn','error','success') | NOT NULL DEFAULT 'info' | 日志级别 |
| created_at | varchar(30) | NOT NULL DEFAULT now() | 创建时间 |

索引：`idx_analysis_logs_task_id` on (task_id)

---

## 级联删除关系

删除 `analysis_tasks` 时级联删除：
- `resumes` → 进一步级联 `resume_scores`、`resume_keywords`
- `analysis_logs`
- `task_dimensions`

删除 `evaluation_templates` 时级联删除：
- `template_dimensions`

> 应用层（API Route）在删除任务时也显式按顺序清理相关表：`resume_scores` → `resume_keywords` → `resumes` → `analysis_logs` → `task_dimensions` → `analysis_tasks`，双重保障。

## 索引汇总

| 索引 | 表 | 列 |
|------|----|----|
| idx_analysis_tasks_jd_id | analysis_tasks | jd_id |
| idx_task_dimensions_task_id | task_dimensions | task_id |
| idx_resumes_task_id | resumes | task_id |
| idx_resume_scores_resume_id | resume_scores | resume_id |
| idx_resume_keywords_resume_id | resume_keywords | resume_id |
| idx_analysis_logs_task_id | analysis_logs | task_id |
| idx_template_dimensions_template_id | template_dimensions | template_id |
