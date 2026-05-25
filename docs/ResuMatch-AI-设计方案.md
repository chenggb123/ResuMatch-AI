# ResuMatch AI - HR智能简历筛选平台 设计方案

> 版本：v2.0 | 日期：2026-05-24 | 风格参考：Duolingo + Notion  
> 基于 UI设计需求说明 v2.0 和 Brand Spec 全面对齐

---

## 一、产品概述

### 1.1 核心价值

- **效率提升**：将HR人工逐份阅读筛选的流程，升级为AI批量自动分析，节省80%+初筛时间
- **标准化评估**：基于HR自定义的评估标准，消除主观偏差，确保评估一致性
- **智能推荐**：LLM多维度打分 + 综合排序，精准定位最优候选人
- **可视化报告**：HTML格式分析报告，一键分享、存档

### 1.2 目标用户

| 角色 | 核心诉求 |
|------|---------|
| HR招聘专员 | 快速筛选大量简历，找到最匹配候选人 |
| HRBP/招聘经理 | 纵观全局，对比候选人，做决策依据 |
| 业务面试官 | 查看AI分析报告，快速了解候选人匹配情况 |

### 1.3 设计风格

| 属性 | 规范 |
|------|------|
| **风格关键词** | 简约清新、Duolingo + Notion 风格结合 |
| **主色调** | 薄荷绿 `#7FD1AE`（`--mint-400`） |
| **辅助色** | 米白 `#FAFBF9`（`--cream`）、深薄荷 `#0F6E56`（`--mint-600`）、浅薄荷 `#E1F5EE`（`--mint-200`） |
| **警示色** | 琥珀 `#EF9F27`（`--warning`）、珊瑚红 `#E24B4A`（`--danger`） |
| **信息色** | 链接蓝 `#378ADD`（`--info`） |
| **文字色** | 主文字 `#1A1A1A`、次文字 `#666666`、提示 `#888888` |
| **字体** | SF Pro Display / 思源黑体 (Source Han Sans SC / Noto Sans SC) |
| **圆角** | 标签6px / 按钮8px / 卡片12px / 弹窗16px / Pill标签9999px |
| **阴影** | xs `0 1px 2px rgba(0,0,0,0.03)` / sm `0 1px 3px rgba(0,0,0,0.04)` / md `0 2px 12px rgba(0,0,0,0.06)` / lg `0 4px 24px rgba(0,0,0,0.08)` |
| **间距** | 基础单位 `4px`，常用梯度 4/8/12/16/20/24/32/40px |
| **Logo** | 薄荷绿渐变（`#7FD1AE → #3EAA86`）圆角方块，内嵌神经网络节点（3个白色圆点 + 神经连接线），右上角AI星芒。32×32px |

### 1.4 Design Token 完整定义

```css
:root {
  /* ===== 主色 - 薄荷绿 ===== */
  --mint-50:  #F0FBF6;   /* 页面底色、大面积背景 */
  --mint-100: #E1F5EE;   /* 卡片悬浮底色、统计卡背景、标签底色 */
  --mint-200: #C3EBDD;   /* 分割线、浅边框 */
  --mint-400: #7FD1AE;   /* 主色调：主按钮、链接、进度条、选中态、滑块填充色 */
  --mint-500: #5BBF97;   /* 按钮hover态、活跃指示器 */
  --mint-600: #0F6E56;   /* 标题强调、图标着色、推荐标签文字 */
  --mint-800: #085041;   /* 深色文字强调、品牌标识 */

  /* ===== 辅助色 ===== */
  --cream:     #FAFBF9;   /* 内容区底色（米白） */
  --warm-gray: #F5F4F1;   /* 输入框底色、hover底色 */
  --surface:   #FFFFFF;   /* 卡片、弹窗、下拉面板 */
  --sidebar-bg: #FFFFFF;  /* 侧栏背景 */

  /* ===== 语义色 ===== */
  --success: #7FD1AE;     /* 推荐状态、解析成功、得分高 */
  --warning: #EF9F27;     /* 待定状态、分析中、得分中 */
  --danger:  #E24B4A;     /* 不推荐、解析失败、得分低、删除操作 */
  --info:    #378ADD;     /* 链接、帮助提示、已分析简历统计 */

  /* ===== 文字色 ===== */
  --text-primary:   #1A1A1A;  /* 标题、正文 */
  --text-secondary: #666666;  /* 副标题、描述文字 */
  --text-tertiary:  #888888;  /* 时间戳、提示文字 */
  --text-inverse:   #FFFFFF;  /* 按钮内文字、深色背景文字 */

  /* ===== 字体 ===== */
  --font-sans: 'SF Pro Display', 'Source Han Sans SC', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'SF Mono', 'Fira Code', 'Consolas', monospace;

  /* ===== 圆角 ===== */
  --radius-sm:   6px;     /* 标签、小按钮、Badge */
  --radius-md:   8px;     /* 按钮、输入框、下拉框 */
  --radius-lg:  12px;     /* 卡片、面板 */
  --radius-xl:  16px;     /* 弹窗、大面板、上传区域 */
  --radius-full: 9999px;  /* 头像、圆形按钮、Pill标签 */

  /* ===== 阴影 ===== */
  --shadow-xs: 0 1px 2px rgba(0,0,0,0.03);
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.04);
  --shadow-md: 0 2px 12px rgba(0,0,0,0.06);
  --shadow-lg: 0 4px 24px rgba(0,0,0,0.08);

  /* ===== 间距 ===== */
  --space-1:  4px;   /* 图标与文字间距 */
  --space-2:  8px;   /* 紧凑元素间距 */
  --space-3: 12px;   /* 卡片间距、列表项间距 */
  --space-4: 16px;   /* 卡片内边距 */
  --space-5: 20px;   /* 区块间距 */
  --space-6: 24px;   /* 大区块间距 */
  --space-8: 32px;   /* 页面边距 */
  --space-10: 40px;  /* 区段分隔 */
}

/* ===== 动效 ===== */
/* 过渡时长: 150ms（快速）/ 250ms（常规） */
/* 缓动函数: cubic-bezier(0.4, 0, 0.2, 1) */
/* 弹出动画: scale(0.95) → scale(1) + opacity 0→1 */
/* 列表进入: translateY(8px) → translateY(0) + opacity 0→1 */
/* AI分析脉冲: 三步圆点呼吸闪烁 + 边缘薄荷色光晕 */
```

---

## 二、功能模块设计

### 2.1 模块总览

```
ResuMatch AI
├── ✦ AI智能筛选        -- 选择岗位→上传简历→四步AI分析→弹窗报告（侧栏第1位）
├── 📋 岗位管理          -- 岗位概览+创建/编辑/详情+筛选任务管理
└── ⚙️ 系统设置          -- LLM配置、评估模板管理
```

> **v2.0变更**：侧栏导航重新排序（AI智能筛选→岗位管理→系统设置），移除"分析报告"独立导航项（报告改为弹窗模式），移除侧栏折叠切换按钮。

### 2.2 AI智能筛选（原"简历上传"，v2.0升级）

**页面路由**：`/upload?jd=[id]`

**核心功能**：
- 选择目标岗位（下拉选择器，支持URL参数预选）
- 拖拽/点击上传简历（PDF、DOCX，单次最多50份）
- 后台自动解析：提取文本→结构化信息
- 已上传文件列表（最大高度260px，超出自带薄荷色滚动条）
- **四步AI分析沉浸式体验**（v2.0新增）：
  1. 🔍 解析简历文档
  2. 🧠 深度学习岗位画像
  3. ⚡ AI 语义匹配评分
  4. 📊 生成多维分析报告
- AI分析过程卡：渐变薄荷色头部 + 三步脉冲动画 + 分步指示器 + AI日志控制台（实时时间戳）
- 分析完成：自动切换回操作按钮组 → "查看分析报告"弹窗 + "返回岗位详情"

**AI分析动画效果**：
- 三步脉冲动画：三个白色圆点持续呼吸闪烁
- 整体卡片边缘薄荷色呼吸光晕（`box-shadow` 动画）
- 实时日志控制台：逐条显示带时间戳的日志，关键步骤高亮
- 完成后自动切换回操作按钮组

### 2.3 岗位管理

**核心功能**：
- **主面板**（`/`）：3格顶部统计（活跃岗位/已分析简历/分析报告）+ 增强岗位卡片列表
- **JD创建/编辑**（`/jd/new`, `/jd/[id]/edit`）：双列信息布局 + 评估标准配置
- **JD详情**（`/jd/[id]`）：JD信息卡片 + 折叠区(Accordion) + 筛选任务列表 + 简历清单弹窗

#### 2.3.1 增强岗位卡片（v2.0重构）

```
┌─────────────────────────────────────────────────────────┐
│▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔│ ← 渐变顶条
│                                                        │
│  高级前端工程师                          💰 25k-40k    │ ← 标题 + 薪资标签
│                                                        │
│  🏢 技术部  📍 北京  🕐 2026-05-24                    │ ← 元数据行
│                                                        │
│  负责公司核心产品的前端架构设计与开发，主导…               │ ← 岗位简介(双行截断)
│                                                        │
│  [React] [TypeScript] [3年+]       [查看详情]           │ ← 标签 + 按钮
│                                                        │
│  📊 推荐 8人  ·  待定 4人  ·  已分析 12人              │ ← 简历统计条
└─────────────────────────────────────────────────────────┘
```

- **渐变顶条**：4px高度，从 `--mint-400` 到 `--mint-200` 线性渐变
- **薪资标签**：右侧 `--text-secondary` 色文字
- **元数据行**：部门、地点、创建时间
- **岗位简介**：双行截断
- **技能标签**：背景 `#F0F0F0`，文字 `#555`，圆角6px，字号10px
- **简历统计条**：12px `--text-tertiary`，底部浅色分隔线
- **无岗位状态标签**（v2.0移除"招聘中/分析中"等Badge）

#### 2.3.2 JD详情页重构（v2.0）

**JD信息卡片**（默认可见）：
- 标题行右侧"编辑JD"按钮（白色背景，薄荷绿边框 `1px solid var(--mint-200)`，`--mint-600` 文字）
- 信息网格：部门/地点/薪资/创建时间/简历数量/推荐阈值
- 岗位描述区域

**折叠区**（Accordion，默认收起，点击展开/收起，平滑 `max-height` 过渡动画）：
- 📋 必要要求（右侧数量Badge）
- ⭐ 加分项（右侧数量Badge）
- 📊 评估维度（展开后与jd-create完全一致的维度行）

**筛选任务列表**（v2.0新增）：
- 每次分析为独立任务，互不覆盖
- 任务卡片使用渐变顶条（同岗位卡片）
- 操作按钮：📥 简历清单 / 📊 查看报告（弹窗） / 🗑 删除（二次确认弹窗）
- 空状态："暂无筛选记录，上传简历后点击新建简历筛选任务"

**简历清单弹窗**（v2.0新增）：
- 宽度 `min(95vw, 900px)`（`.modal-wide` 类）
- 6列表格（#、姓名、公司、年限、分数、等级、状态、操作）
- **无手机号和邮箱**（简历清单仅展示基础信息）
- 每行含独立下载按钮 + 底部打包下载全部
- 操作栏含每个候选人的独立下载按钮

**删除确认弹窗**：
- 宽度 400px，确认按钮使用 danger 样式（红色边框）
- 提示文字："删除后该任务的报告和所有简历数据将被永久清除，无法恢复。"

### 2.4 评估标准配置（v2.0统一设计）

> JD创建页和JD详情页共享完全一致的评估维度行 `dimension-row` 风格

**独立淡色背景区块**（`--mint-50`），与基本信息区视觉分离

**标题区**："评估标准" + "使用模板"下拉按钮（技术岗/管理岗/通用岗）

**评估维度行**：
```
┌────────────────────────────────────────────────────┐
│  技能匹配度    ██████████████░░░░  40%          ✕   │
│  工作经验      ██████████░░░░░░░░  25%          ✕   │
│  项目经验      ██████████░░░░░░░░  20%          ✕   │
│  学历背景      ██████░░░░░░░░░░░░   5%          ✕   │
│  软技能        ██████████░░░░░░░░  10%          ✕   │
└────────────────────────────────────────────────────┘
```

- **进度条**：`border-radius: 99px`，背景 `--mint-100`，填充色 `--mint-400`
- **覆盖式滑块**：进度条上方覆盖透明 `range input`（`opacity: 0`），可直接在进度条上拖动调整权重
- **右侧百分比数值**：13px/500 `--mint-600`
- **维度名称**：可编辑 inline，hover 显示编辑边框，focus 薄荷色聚焦环
- **删除按钮**：右侧 ✕ 圆按钮

**预设模板**：

| 模板 | 维度及权重 |
|------|-----------|
| 💻 技术岗 | 技能40% + 经验25% + 项目20% + 学历5% + 软技能10% |
| 👥 管理岗 | 领导力30% + 经验25% + 战略思维20% + 学历10% + 行业15% |
| 📋 通用岗 | 技能30% + 经验25% + 项目20% + 学历10% + 软技能15% |

**权重分布条**（底部）：
- 彩色堆叠条（每种维度颜色不同），总权重100%时显示薄荷色，不为100%显示红色
- 不合规时保存按钮置灰禁用 + 红色提示

**阈值配置**（双列卡片布局）：
```
┌──────────────────────┐ ┌──────────────────────┐
│ 推荐阈值              │ │ 通过阈值              │
│ ──●──────── 80分      │ │ ──●──────── 60分      │
│ ≥80 分 → 推荐         │ │ ≥60 分 → 待定         │
│                      │ │ <60 分 → 不推荐       │
└──────────────────────┘ └──────────────────────┘
```
- 每列独立白底圆角卡片，大号数值展示（H2字号）
- 使用 `accent-color: var(--accent)` 原生滑块，轨道左侧薄荷绿填充

### 2.5 分析报告（v2.0弹窗模式优先）

> **v2.0核心变更**：报告从独立页面改为弹窗模式（`showReportModal(jdId)`），独立页面 `report.html?jd=X` 保留后向兼容

**报告查看方式**：
1. **弹窗模式**（默认）：从AI智能筛选页或岗位管理页点击「查看报告」，调用 `showReportModal(jdId)` 弹出宽屏报告弹窗
2. **独立页面**：直接从 `report.html?jd=X` 访问，向后兼容

**弹窗规格**：
- 宽度 `min(95vw, 1200px)`，最大高度 `92vh`
- 粘性头部 + 内部滚动内容区
- 圆角 `--radius-xl`，阴影 `--shadow-lg`

**报告内容结构**（7大板块，与v1.1一致）：

```
┌─────────────────────────────────────────────┐
│  ① 报告头                                   │
│  ResuMatch AI 岗位筛选分析报告               │
│  高级前端工程师 | 技术部 | 2026-05-24        │
│  分析简历: 12份 | 推荐人数: 3人              │
│  [📥 导出报告] [🔄 重新分析]                 │
├─────────────────────────────────────────────┤
│  ② 总览统计（5格）                          │
│  ┌──────┬──────┬──────┬──────┬──────┐      │
│  │总简历│ 推荐 │ 待定 │不推荐 │ 异常 │      │
│  │  12  │  3   │  5   │  3   │  1   │      │
│  └──────┴──────┴──────┴──────┴──────┘      │
├─────────────────────────────────────────────┤
│  ③ AI推荐排名（核心）                        │
│  ┌─ ① 张明远 92分 ★推荐 ──────────────┐    │
│  │ 🔑 匹配: React ✓ TypeScript ✓ 微前端✓│    │
│  │ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐│ │
│  │ │技能95│ │经验90│ │项目93│ │学历88│ │软91 ││ │
│  │ └─────┘ └─────┘ └─────┘ └─────┘ └─────┘│ │
│  │ AI评语: React/TS深度匹配...         │    │
│  │ 面试建议: 重点考察系统设计...        │    │
│  └─────────────────────────────────────┘    │
├─────────────────────────────────────────────┤
│  ④ 综合分析结论（AI生成）                    │
│  整体评估 / 人才洞察 / 招聘建议 / JD调整建议 │
├─────────────────────────────────────────────┤
│  ⑤ 评分对比雷达图                            │
├─────────────────────────────────────────────┤
│  ⑥ 评分分布图                                │
├─────────────────────────────────────────────┤
│  ⑦ 各维度对比表                              │
└─────────────────────────────────────────────┘
```

**报告特性**：
- 独立HTML文件导出，可离线查看和转发，文件名格式 `ResuMatch报告_[岗位名]_[日期].html`
- Canvas雷达图/柱状图（Recharts）
- 支持打印友好（@media print），适合存档
- 报告持久化存储，绑定到分析任务（非JD），历史可追溯、可对比

### 2.5.1 分析任务模型（AnalysisTask）

> **设计原则**：每次分析是一个独立任务，报告绑定在任务上而非JD上。同一JD可多次分析，每次生成独立的报告，互不覆盖。

```json
{
  "id": "task_001",
  "jd_id": "jd_001",
  "status": "completed",
  "resume_count": 12,
  "recommend_count": 3,
  "maybe_count": 5,
  "not_recommend_count": 3,
  "error_count": 1,
  "report_path": "/reports/task_001.html",
  "created_at": "2026-05-24T17:00:00Z",
  "completed_at": "2026-05-24T17:08:30Z",
  "duration_seconds": 510
}
```

**任务状态流转**：
```
pending → running → completed
                  → failed（整体失败）
                  → completed_with_errors（部分简历分析失败）
```

**错误处理策略**：
- 单份简历LLM调用失败 → 标记为 `error`，报告板块③中显示 ⚠️ 异常卡片，不影响整体报告生成
- LLM综合分析调用失败 → 任务状态标记为 `failed`，HR可重试
- 支持对单个失败简历重新分析

### 2.6 候选人看板（Phase 2）

> 🏗️ 此模块归入 Phase 2 开发，MVP阶段不包含

---

## 三、数据库设计

### 3.1 技术选型

| 项目 | 选择 | 理由 |
|------|------|------|
| **数据库** | SQLite | 轻量、零配置、单文件部署 |
| **ORM** | Drizzle ORM | 类型安全、轻量、SQLite原生支持、迁移工具完善 |
| **驱动** | better-sqlite3 | 同步API、性能优异 |

### 3.2 ER关系图

```
┌──────────────┐       ┌──────────────────┐       ┌──────────────────┐
│   jd_jobs    │       │ analysis_tasks    │       │    resumes       │
├──────────────┤       ├──────────────────┤       ├──────────────────┤
│ id (PK)      │──┐    │ id (PK)          │──┐    │ id (PK)          │
│ title        │  │    │ jd_id (FK)       │  │    │ task_id (FK)     │
│ department    │  │    │ status           │  │    │ file_name        │
│ location      │  │    │ resume_count     │  │    │ file_path        │
│ salary_min    │  │    │ recommend_count  │  │    │ raw_text         │
│ salary_max    │  │    │ maybe_count      │  │    │ parsed_info (JSON)│
│ description   │  │    │ not_recommend_count│ │    │ status           │
│ requirements  │  │    │ error_count      │  │    │ uploaded_at      │
│ nice_to_have  │  │    │ report_path      │  │    │ parsed_at        │
│ recommend_threshold│  │ duration_seconds │  │    └──────────────────┘
│ pass_threshold│  │    │ created_at       │  │              │
│ created_at    │  │    │ completed_at     │  │              │ 1:N
│ updated_at    │  │    └──────────────────┘  │              ▼
└──────────────┘  │              │ 1:N         │    ┌──────────────────┐
                 │              ▼             │    │ resume_scores    │
                 │    ┌──────────────────┐   │    ├──────────────────┤
                 │    │ task_dimensions   │   │    │ id (PK)          │
                 │    ├──────────────────┤   │    │ resume_id (FK)   │
                 │    │ id (PK)          │   │    │ dimension_name   │
                 │    │ task_id (FK)     │   │    │ score            │
                 │    │ dimension_name   │   │    │ evidence         │
                 │    │ weight           │   │    │ gap              │
                 │    │ display_order    │   │    └──────────────────┘
                 │    └──────────────────┘   │
                 │                           │    ┌──────────────────┐
                 │                           │    │ resume_keywords  │
                 │                           │    ├──────────────────┤
                 │                           │    │ id (PK)          │
                 │                           │    │ resume_id (FK)   │
                 │                           │    │ keyword          │
                 │                           │    │ matched          │
                 │                           │    │ source           │
                 │                           │    └──────────────────┘
                 │                           │
                 │    ┌──────────────────┐   │    ┌──────────────────┐
                 │    │ evaluation_templates│  │    │ llm_configs      │
                 │    ├──────────────────┤   │    ├──────────────────┤
                 │    │ id (PK)          │   │    │ id (PK)          │
                 │    │ name             │   │    │ api_url          │
                 │    │ icon             │   │    │ model            │
                 │    │ is_preset        │   │    │ api_key          │
                 │    │ created_at       │   │    │ temperature      │
                 │    └──────────────────┘   │    │ max_concurrency  │
                 │              │ 1:N         │    │ timeout          │
                 │              ▼             │    │ is_active        │
                 │    ┌──────────────────┐   │    │ updated_at       │
                 │    │ template_dimensions│  │    └──────────────────┘
                 │    ├──────────────────┤   │
                 │    │ id (PK)          │   │
                 │    │ template_id (FK)  │   │
                 │    │ dimension_name    │   │
                 │    │ weight           │   │
                 │    │ display_order    │   │
                 │    └──────────────────┘   │
                 │                           │
                 └───────────────────────────┘
```

### 3.3 完整 Schema 定义（Drizzle ORM）

```typescript
// src/lib/db/schema.ts
import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

// ==================== JD岗位表 ====================
export const jdJobs = sqliteTable('jd_jobs', {
  id: text('id').primaryKey(),               // nanoid生成
  title: text('title').notNull(),             // 职位名称
  department: text('department'),             // 所属部门
  location: text('location'),                // 工作地点
  salaryMin: integer('salary_min'),           // 最低薪资(千/月)
  salaryMax: integer('salary_max'),           // 最高薪资(千/月)
  description: text('description'),           // 岗位描述
  requirements: text('requirements', {        // 必要要求(JSON数组)
    mode: 'json'
  }).$type<string[]>(),
  niceToHave: text('nice_to_have', {          // 加分项(JSON数组)
    mode: 'json'
  }).$type<string[]>(),
  recommendThreshold: integer('recommend_threshold').notNull().default(80),  // 推荐阈值
  passThreshold: integer('pass_threshold').notNull().default(60),            // 通过阈值
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`),
});

// ==================== 评估模板表 ====================
export const evaluationTemplates = sqliteTable('evaluation_templates', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),               // 模板名称
  icon: text('icon').notNull().default('📋'),  // 模板图标emoji
  isPreset: integer('is_preset', { mode: 'boolean' }).notNull().default(false), // 是否预设模板
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
});

// ==================== 模板维度表 ====================
export const templateDimensions = sqliteTable('template_dimensions', {
  id: text('id').primaryKey(),
  templateId: text('template_id').notNull().references(() => evaluationTemplates.id, { onDelete: 'cascade' }),
  dimensionName: text('dimension_name').notNull(), // 维度名称
  weight: real('weight').notNull(),                // 权重(0~1)
  displayOrder: integer('display_order').notNull().default(0), // 显示顺序
});

// ==================== 分析任务表 ====================
export const analysisTasks = sqliteTable('analysis_tasks', {
  id: text('id').primaryKey(),
  jdId: text('jd_id').notNull().references(() => jdJobs.id, { onDelete: 'cascade' }),
  status: text('status', {
    enum: ['pending', 'running', 'completed', 'failed', 'completed_with_errors']
  }).notNull().default('pending'),
  resumeCount: integer('resume_count').notNull().default(0),
  recommendCount: integer('recommend_count').notNull().default(0),
  maybeCount: integer('maybe_count').notNull().default(0),
  notRecommendCount: integer('not_recommend_count').notNull().default(0),
  errorCount: integer('error_count').notNull().default(0),
  reportPath: text('report_path'),              // 生成的HTML报告文件路径
  durationSeconds: integer('duration_seconds'),  // 分析耗时(秒)
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
  completedAt: text('completed_at'),
});

// ==================== 任务评估维度表 ====================
// 每个分析任务独立保存当时的评估维度快照（防止修改JD后影响历史报告）
export const taskDimensions = sqliteTable('task_dimensions', {
  id: text('id').primaryKey(),
  taskId: text('task_id').notNull().references(() => analysisTasks.id, { onDelete: 'cascade' }),
  dimensionName: text('dimension_name').notNull(),
  weight: real('weight').notNull(),              // 权重(0~1)
  displayOrder: integer('display_order').notNull().default(0),
});

// ==================== 简历表 ====================
export const resumes = sqliteTable('resumes', {
  id: text('id').primaryKey(),
  taskId: text('task_id').notNull().references(() => analysisTasks.id, { onDelete: 'cascade' }),
  fileName: text('file_name').notNull(),         // 原始文件名
  filePath: text('file_path').notNull(),         // 服务器存储路径
  fileSize: integer('file_size'),                 // 文件大小(bytes)
  rawText: text('raw_text'),                     // 原始提取文本
  parsedInfo: text('parsed_info', {              // 结构化解析信息(JSON)
    mode: 'json'
  }).$type<{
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
  status: text('status', {
    enum: ['uploading', 'parsing', 'parsed', 'parse_failed', 'analyzing', 'analyzed', 'analysis_failed']
  }).notNull().default('uploading'),
  overallScore: integer('overall_score'),         // 综合匹配分(0-100)
  recommendation: text('recommendation', {        // 推荐等级
    enum: ['recommend', 'maybe', 'not_recommend']
  }),
  aiComment: text('ai_comment'),                  // AI评语
  interviewSuggestions: text('interview_suggestions'), // 面试建议
  strengths: text('strengths', { mode: 'json' }).$type<string[]>(),     // 优势列表
  weaknesses: text('weaknesses', { mode: 'json' }).$type<string[]>(),   // 不足列表
  uploadedAt: text('uploaded_at').notNull().default(sql`(datetime('now'))`),
  parsedAt: text('parsed_at'),
  analyzedAt: text('analyzed_at'),
});

// ==================== 简历维度评分表 ====================
export const resumeScores = sqliteTable('resume_scores', {
  id: text('id').primaryKey(),
  resumeId: text('resume_id').notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  dimensionName: text('dimension_name').notNull(), // 维度名称
  score: integer('score').notNull(),                // 维度得分(0-100)
  evidence: text('evidence'),                       // 得分依据
  gap: text('gap'),                                 // 不足之处
});

// ==================== 简历关键词匹配表 ====================
export const resumeKeywords = sqliteTable('resume_keywords', {
  id: text('id').primaryKey(),
  resumeId: text('resume_id').notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  keyword: text('keyword').notNull(),               // 关键词
  matched: integer('matched', { mode: 'boolean' }).notNull(), // 是否匹配
  source: text('source', {                          // 来源: requirement/nice_to_have
    enum: ['requirement', 'nice_to_have']
  }).notNull(),
});

// ==================== LLM配置表 ====================
export const llmConfigs = sqliteTable('llm_configs', {
  id: text('id').primaryKey(),
  apiUrl: text('api_url').notNull().default('https://api.deepseek.com/v1'),
  model: text('model').notNull().default('deepseek-v4-pro'),
  apiKey: text('api_key'),                        // 加密存储
  temperature: real('temperature').notNull().default(0.3),
  maxConcurrency: integer('max_concurrency').notNull().default(5),
  timeout: integer('timeout').notNull().default(60),  // 秒
  isActive: integer('is_active', { mode: 'boolean' }).notNull().default(true),
  updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`),
});

// ==================== AI分析日志表 ====================
export const analysisLogs = sqliteTable('analysis_logs', {
  id: text('id').primaryKey(),
  taskId: text('task_id').notNull().references(() => analysisTasks.id, { onDelete: 'cascade' }),
  step: text('step').notNull(),                   // 分析步骤
  message: text('message').notNull(),             // 日志消息
  level: text('level', {                          // 日志级别
    enum: ['info', 'warn', 'error', 'success']
  }).notNull().default('info'),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
});
```

### 3.4 数据库字段总览

| 表名 | 用途 | 关键字段 |
|------|------|---------|
| `jd_jobs` | JD岗位信息 | id, title, department, location, salary_min/max, description, requirements(JSON), nice_to_have(JSON), recommend_threshold, pass_threshold |
| `evaluation_templates` | 评估模板 | id, name, icon, is_preset |
| `template_dimensions` | 模板维度配置 | id, template_id(FK), dimension_name, weight, display_order |
| `analysis_tasks` | 分析任务 | id, jd_id(FK), status(enum), resume_count, recommend/maybe/not_recommend/error_count, report_path, duration_seconds |
| `task_dimensions` | 任务维度快照 | id, task_id(FK), dimension_name, weight, display_order |
| `resumes` | 简历数据 | id, task_id(FK), file_name, file_path, raw_text, parsed_info(JSON), status(enum), overall_score, recommendation(enum), ai_comment, interview_suggestions, strengths(JSON), weaknesses(JSON) |
| `resume_scores` | 维度评分 | id, resume_id(FK), dimension_name, score, evidence, gap |
| `resume_keywords` | 关键词匹配 | id, resume_id(FK), keyword, matched(bool), source(enum) |
| `llm_configs` | LLM配置 | id, api_url, model, api_key, temperature, max_concurrency, timeout, is_active |
| `analysis_logs` | AI分析日志 | id, task_id(FK), step, message, level(enum) |

### 3.5 数据关系说明

| 关系 | 类型 | 说明 |
|------|------|------|
| jd_jobs → analysis_tasks | 1:N | 一个JD可多次分析，每次生成独立任务 |
| analysis_tasks → resumes | 1:N | 每次分析任务关联其分析的所有简历 |
| analysis_tasks → task_dimensions | 1:N | 任务快照维度（不受后续JD修改影响） |
| resumes → resume_scores | 1:N | 每份简历各维度评分 |
| resumes → resume_keywords | 1:N | 每份简历的关键词匹配结果 |
| evaluation_templates → template_dimensions | 1:N | 模板包含的维度配置 |
| analysis_tasks → analysis_logs | 1:N | 分析过程的实时日志 |
| jd_jobs ↔ evaluation_templates | 引用 | 创建JD时可选模板填充维度 |

---

## 四、技术架构

### 4.1 技术栈选型

| 层级 | 技术选择 | 理由 |
|------|---------|------|
| **框架** | Next.js 15 (App Router) | 前后端一体，Server Actions + Route Handlers |
| **语言** | TypeScript | 全栈类型安全 |
| **UI库** | Tailwind CSS + shadcn/ui | 薄荷绿主题定制 + 高质量组件基础 |
| **数据库** | SQLite + Drizzle ORM | 轻量起步，类型安全ORM，一键迁移 |
| **文件解析** | pdf-parse + mammoth | 纯JS方案，PDF/DOCX文本提取 |
| **LLM调用** | OpenAI SDK (兼容) | 对接DeepSeek API，流式响应 |
| **文件上传** | next.js Route Handlers + formidable | 原生API Routes处理上传 |
| **报告渲染** | React Server Components → HTML | 复用组件生成报告，无需模板引擎 |
| **图表** | Recharts | React原生图表，报告和服务端均可渲染 |
| **状态管理** | Zustand | 客户端交互状态，轻量TS友好 |

### 4.2 LLM调用配置

```json
{
  "api_url": "https://api.deepseek.com/v1",
  "model": "deepseek-v4-pro",
  "temperature": 0.3,
  "max_tokens": 2000,
  "concurrency": 5,
  "timeout": 60
}
```

> API密钥通过环境变量 `DEEPSEEK_API_KEY` 注入，不硬编码

### 4.3 API设计

**Route Handlers** (`app/api/`):
```
POST   /api/jd                              创建JD
GET    /api/jd                              获取JD列表
GET    /api/jd/[id]                         获取JD详情
PUT    /api/jd/[id]                         更新JD
DELETE /api/jd/[id]                         删除JD

POST   /api/jd/[jdId]/resumes              批量上传简历
GET    /api/jd/[jdId]/resumes              获取简历列表
GET    /api/resume/[id]                    获取简历详情
DELETE /api/resume/[id]                    删除简历

POST   /api/jd/[jdId]/analyze              触发批量分析（创建分析任务，返回taskId）
GET    /api/jd/[jdId]/tasks                获取该JD的分析任务历史列表

GET    /api/analysis/[taskId]              获取分析任务详情及状态
GET    /api/analysis/[taskId]/report       获取该次分析的HTML整体报告
GET    /api/analysis/[taskId]/report/download  下载报告HTML文件
POST   /api/analysis/[taskId]/resumes/[resumeId]/retry  重试单份失败简历
DELETE /api/analysis/[taskId]              删除分析任务及关联数据

GET    /api/analysis/[taskId]/logs         获取分析日志(SSE流式)
GET    /api/analysis/[taskId]/resumes      获取任务简历清单（简历清单弹窗数据源）

GET    /api/templates                       获取评估模板列表
POST   /api/templates                       创建评估模板
PUT    /api/templates/[id]                  更新模板
DELETE /api/templates/[id]                  删除模板

GET    /api/settings                        获取系统设置
PUT    /api/settings                        更新系统设置
```

**Server Actions** (`app/actions/`):
```typescript
'use server'
export async function createJD(data: JDFormData) { ... }
export async function updateJD(id: string, data: JDFormData) { ... }
export async function uploadResumes(jdId: string, files: File[]) { ... }
export async function triggerAnalysis(jdId: string): Promise<{ taskId: string }> { ... }
export async function deleteAnalysisTask(taskId: string) { ... }
export async function retryResumeAnalysis(taskId: string, resumeId: string) { ... }
export async function exportReport(taskId: string): Promise<string> { ... }
```

### 4.4 项目目录结构

```
resumatch-ai/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # 全局布局(薄荷绿主题 + 侧栏 + Header)
│   │   ├── page.tsx                  # 主面板 — 岗位管理
│   │   ├── upload/
│   │   │   └── page.tsx             # AI智能筛选（侧栏第1位）
│   │   ├── jd/
│   │   │   ├── new/page.tsx          # 创建JD
│   │   │   └── [id]/
│   │   │       ├── page.tsx          # JD详情（含折叠区+筛选任务列表+简历清单弹窗）
│   │   │       ├── edit/page.tsx     # 编辑JD
│   │   │       └── upload/page.tsx   # 简历上传（同AI智能筛选）
│   │   ├── analysis/
│   │   │   └── [taskId]/
│   │   │       └── report/page.tsx   # 分析报告（独立页面，后向兼容）
│   │   ├── settings/page.tsx         # 系统设置
│   │   └── api/                      # Route Handlers
│   │       ├── jd/
│   │       │   ├── route.ts          # GET列表 / POST创建
│   │       │   └── [id]/route.ts     # GET/PUT/DELETE详情
│   │       ├── jd/[jdId]/
│   │       │   ├── resumes/route.ts   # POST上传 / GET列表
│   │       │   ├── analyze/route.ts   # POST触发分析（创建任务，返回taskId）
│   │       │   └── tasks/route.ts     # GET该JD的分析任务历史
│   │       ├── resume/[id]/
│   │       │   ├── route.ts          # GET详情 / DELETE
│   │       │   └── analyze/route.ts  # POST单份重新分析
│   │       ├── analysis/[taskId]/
│   │       │   ├── route.ts          # GET任务详情及状态
│   │       │   ├── report/route.ts    # GET该次分析报告 / GET下载
│   │       │   ├── resumes/route.ts  # GET任务简历清单
│   │       │   ├── logs/route.ts     # GET分析日志(SSE流式)
│   │       │   └── resumes/[resumeId]/retry/route.ts  # POST重试单份失败
│   │       ├── templates/
│   │       │   ├── route.ts          # GET列表 / POST创建
│   │       │   └── [id]/route.ts     # PUT/DELETE
│   │       └── settings/route.ts     # GET/PUT设置
│   ├── components/
│   │   ├── ui/                       # shadcn/ui 基础组件
│   │   ├── layout/                   # Sidebar / Header / Breadcrumb
│   │   ├── jd/                       # JD管理组件
│   │   │   ├── JobCard.tsx           # 增强岗位卡片（渐变顶条+简历统计）
│   │   │   ├── JdInfoCard.tsx        # JD详情信息卡片
│   │   │   ├── JdAccordion.tsx       # JD折叠区
│   │   │   └── DimensionRow.tsx      # 评估维度行（创建/详情共用）
│   │   ├── analysis/                  # 分析相关组件
│   │   │   ├── ScreeningTaskCard.tsx # 筛选任务卡片
│   │   │   ├── ResumeListModal.tsx   # 简历清单弹窗
│   │   │   ├── AnalysisProcessCard.tsx # AI分析过程卡（四步+日志）
│   │   │   ├── DeleteConfirmModal.tsx # 删除确认弹窗
│   │   │   └── AnalysisLogConsole.tsx # AI日志控制台
│   │   ├── report/                   # 报告展示组件
│   │   │   ├── ReportModal.tsx       # 分析报告弹窗（v2.0主入口）
│   │   │   ├── ReportHeader.tsx      # 报告头
│   │   │   ├── StatsOverview.tsx     # 总览统计（5格）
│   │   │   ├── CandidateRanking.tsx  # AI推荐排名
│   │   │   ├── CandidateCard.tsx     # 候选人卡片（推荐/待定/不推荐/异常）
│   │   │   ├── AiConclusion.tsx      # 综合分析结论
│   │   │   ├── RadarChart.tsx        # 雷达图
│   │   │   ├── ScoreDistribution.tsx # 评分分布图
│   │   │   └── DimensionTable.tsx    # 各维度对比表
│   │   ├── common/                   # 通用组件
│   │   │   ├── KeywordMatch.tsx      # JD关键词匹配与高亮
│   │   │   ├── WeightBar.tsx         # 权重分布条
│   │   │   ├── ThresholdSlider.tsx   # 阈值滑块
│   │   │   └── EvaluationSection.tsx # 评估标准区块（mint-50背景）
│   │   └── shared/
│   │       ├── Sidebar.tsx           # 侧栏（固定展开，无折叠按钮）
│   │       └── AppLogo.tsx           # Logo（神经网络节点图案）
│   ├── lib/
│   │   ├── db/
│   │   │   ├── index.ts              # Drizzle 客户端
│   │   │   ├── schema.ts             # 数据表定义（10张表）
│   │   │   └── migrations/           # 数据库迁移
│   │   ├── llm/
│   │   │   ├── client.ts             # LLM调用封装
│   │   │   └── prompts.ts            # Prompt模板
│   │   ├── parsers/
│   │   │   ├── pdf.ts                # PDF文本提取
│   │   │   └── docx.ts               # DOCX文本提取
│   │   ├── analyzer.ts               # 分析引擎核心
│   │   ├── report-generator.ts       # HTML报告生成
│   │   ├── keyword-matcher.ts        # JD关键词匹配与高亮
│   │   └── utils.ts                  # 工具函数
│   ├── stores/                       # Zustand客户端状态
│   │   ├── analysis-store.ts         # 分析任务状态
│   │   └── ui-store.ts              # UI状态（弹窗显隐等）
│   ├── types/                        # TypeScript类型定义
│   └── styles/
│       └── globals.css               # Design Tokens + Tailwind + 打印样式
├── uploads/                          # 上传文件存储
├── reports/                          # 生成的HTML报告文件
├── public/                           # 静态资源
├── drizzle.config.ts                 # Drizzle ORM配置
├── next.config.ts                    # Next.js配置
├── tailwind.config.ts                # Tailwind配置(薄荷绿主题)
├── tsconfig.json
├── package.json
└── Dockerfile                        # 容器化部署
```

---

## 五、页面设计与交互

### 5.1 页面清单

| 页面 | 路由 | 侧栏导航 | 说明 |
|------|------|---------|------|
| AI智能筛选 | `/upload?jd=[id]` | ✦ 第1位 | 选择岗位→上传简历→四步AI分析→弹窗报告 |
| 岗位管理 | `/` | 📋 第2位 | 3格统计+增强岗位卡片列表 |
| JD详情 | `/jd/[id]` | — | JD信息+折叠区+筛选任务列表+简历清单弹窗 |
| 新建JD | `/jd/new` | — | 双列信息+评估标准+权重分布条+阈值配置 |
| 编辑JD | `/jd/[id]/edit` | — | 同新建，预填数据 |
| 分析报告 | `/analysis/[taskId]/report` | — | 独立页面后向兼容，主入口为弹窗 |
| 系统设置 | `/settings` | ⚙️ 第3位 | LLM配置+模板管理 |

### 5.2 全局布局

**侧栏 Sidebar（v2.0）**：
- 宽度 240px，固定展开，**无折叠切换按钮**
- 背景 `#FFFFFF`，右边框 `1px solid #E1F5EE`
- 顶部 Logo：薄荷绿渐变圆角方块（32×32px）+ 神经网络节点 + AI星芒
- 导航项顺序：✦ AI智能筛选 → 📋 岗位管理 → ⚙️ 系统设置
- **分析报告已从侧栏移除**，报告通过弹窗访问
- 当前页高亮：左侧 3px 薄荷绿竖条 + 文字变 `--mint-600` + 背景 `--mint-100`
- hover态：背景 `--mint-50`
- 图标尺寸 20×20px，`stroke-width: 1.5`，图标与文字间距 10px
- 每项高度 44px，左padding 16px

**顶部 Header**：
- 高度 56px，背景 `#FFFFFF`，底边框 `1px solid #E1F5EE`
- 左侧：汉堡菜单（移动端）+ 面包屑导航
- 右侧：页面级操作按钮

**响应式适配**：
| 断点 | 行为 |
|------|------|
| ≥1024px | 侧栏展开 + 内容区正常 |
| 768-1023px | 侧栏展开 + 内容区正常 |
| <768px | 侧栏隐藏（汉堡菜单+遮罩层）+ 内容区全宽 + 卡片单列 |

### 5.3 关键交互设计

**AI分析流程**（v2.0四步沉浸式）：
1. 用户选择目标JD → 上传简历（滚动列表，max-height 260px）
2. 点击"AI 分析" → 四步动画过程：
   - 🔍 解析简历文档
   - 🧠 深度学习岗位画像
   - ⚡ AI 语义匹配评分
   - 📊 生成多维分析报告
3. 三步脉冲动画 + 边缘薄荷色光晕 + AI日志控制台
4. 完成后：✓ AI 分析完成 → "📊 查看分析报告"（弹窗）+ "返回岗位详情"

**报告查看**（v2.0弹窗优先）：
- 主入口：`showReportModal(jdId)` 弹窗模式
- 弹窗规格：宽度 `min(95vw, 1200px)`，最大高度 `92vh`，粘性头部 + 内部滚动
- 独立页面后向兼容：`/analysis/[taskId]/report`

**权重校验**：
- 总和≠100%时保存按钮置灰 + 红色提示
- 权重分布条：总权重100%时薄荷色，非100%时红色

**JD详情折叠区**：
- 默认收起，点击展开/收起
- 平滑 `max-height` 过渡动画
- 必要要求/加分项右侧显示数量Badge

**筛选任务删除**：
- 二次确认弹窗（400px），确认按钮 danger 样式
- 删除后该任务的报告和所有简历数据永久清除

---

## 六、开发计划

### Phase 1 - MVP（2周）

| 任务 | 优先级 | 预计时间 |
|------|--------|---------|
| Next.js脚手架 + Drizzle Schema（10张表） | P0 | 1天 |
| JD CRUD + 评估标准配置（折叠区+权重分布条+阈值配置） | P0 | 1.5天 |
| 简历上传 + pdf-parse/mammoth提取 + 文件列表（滚动条） | P0 | 1天 |
| 分析任务管理 + LLM分析服务（核心） | P0 | 2.5天 |
| AI四步分析流程 + 日志控制台 + 脉冲动画 | P0 | 1.5天 |
| JD关键词匹配 + 报告HTML生成 (RSC) | P0 | 1天 |
| 主面板 + 侧栏布局（固定展开，无折叠按钮） | P0 | 1天 |
| 岗位管理页面（增强卡片+渐变顶条+简历统计条） | P0 | 1天 |
| JD详情页（信息卡片+折叠区+筛选任务列表+简历清单弹窗+删除确认） | P0 | 1.5天 |
| 分析报告弹窗 + 独立报告页（7板块） | P0 | 1.5天 |
| 系统设置（LLM配置+模板管理） | P1 | 0.5天 |
| 联调测试 | P0 | 1天 |

### Phase 2 - 优化（1周）

- 候选人看板（拖拽状态流转）
- 报告导出PDF（含图表SVG快照）
- 批量重试与错误处理优化
- 分析任务对比功能
- 报告打印样式优化

### Phase 3 - 增强

- 企微集成（消息通知）
- 多人协作（多HR）
- 历史数据统计分析
- 简历去重检测

---

## 七、版本变更记录

| 版本 | 日期 | 变更内容 |
|------|------|----------|
| v1.0 | 2026-05-24 | 初始设计方案 |
| v1.1 | 2026-05-24 | 新增AnalysisTask实体、报告板块顺序优化、候选人卡片增强（联系方式+关键词高亮+异常卡片）、权重校验、打印样式增强 |
| v2.0 | 2026-05-24 | 基于UI设计需求说明v2.0全面对齐：侧栏重新排序+移除折叠按钮+报告改为弹窗模式、岗位卡片增强（渐变顶条+薪资+简历统计条+移除状态Badge）、JD详情页重构（折叠区+筛选任务列表+简历清单弹窗+删除确认弹窗）、四步AI分析沉浸式体验+日志控制台、评估标准独立淡色背景区+覆盖式滑块+维度名可编辑、数据库Schema扩展至10张表（新增evaluation_templates/template_dimensions/analysis_logs/resume_keywords）、Logo神经网络图案 |
