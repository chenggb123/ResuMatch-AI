# ResuMatch AI — 前端开发指南

## 项目介绍

ResuMatch AI 是一个 AI 驱动的简历智能筛选平台。系统通过 AI 大模型对简历进行语义分析和岗位匹配评分，帮助招聘团队高效筛选候选人。前端基于 Next.js (App Router) + Tailwind CSS v4 构建，设计风格参考 Duolingo + Notion，以薄荷绿为主色调。

## 前端目录结构

```
src/
├── app/                          # Next.js App Router 页面
│   ├── layout.tsx                # 根布局（HTML/body + ToastProvider）
│   ├── page.tsx                  # 首页 - 岗位管理
│   ├── jd/
│   │   ├── create/page.tsx       # 新建JD
│   │   └── [id]/page.tsx         # JD详情
│   ├── upload/page.tsx           # AI智能筛选
│   ├── report/page.tsx           # 分析报告独立页
│   ├── settings/page.tsx         # 系统设置
│   └── design-system/page.tsx    # 设计系统预览（仅开发环境）
├── components/
│   ├── layout/                   # 全局布局组件
│   │   ├── AppLayout.tsx         # 主布局壳（Sidebar + Header + 内容区）
│   │   ├── Sidebar.tsx           # 侧栏导航
│   │   ├── Header.tsx            # 顶部栏（面包屑 + 操作按钮）
│   │   └── Breadcrumbs.tsx       # 面包屑导航
│   ├── ui/                       # 通用 UI 原子组件
│   │   ├── Button.tsx            # 按钮（primary/secondary/ghost/danger）
│   │   ├── Card.tsx              # 卡片容器
│   │   ├── Badge.tsx             # 徽章（success/warning/danger/neutral）
│   │   ├── Tag.tsx               # 标签 / Pill 标签
│   │   ├── Input.tsx             # 输入框 / 下拉框 / 文本域
│   │   ├── TagInput.tsx          # 标签输入组件
│   │   ├── Modal.tsx             # 弹窗
│   │   ├── Toast.tsx             # Toast 通知（Context + Hook）
│   │   ├── ProgressBar.tsx       # 进度条
│   │   └── EmptyState.tsx        # 空状态
│   ├── jd/                       # 岗位管理相关组件
│   │   ├── JobCard.tsx           # 岗位卡片
│   │   ├── StatCard.tsx          # 统计卡片
│   │   ├── DimensionRow.tsx      # 评估维度行
│   │   ├── TaskCard.tsx          # 筛选任务卡片
│   │   └── CriteriaForm.tsx      # 评估标准配置表单
│   ├── screening/                # AI筛选相关组件
│   │   ├── Dropzone.tsx          # 文件上传区
│   │   ├── FileRow.tsx           # 文件列表行
│   │   ├── FileList.tsx          # 文件列表容器
│   │   └── AnalysisSteps.tsx     # AI 分析步骤指示器
│   └── report/                   # 分析报告相关组件
│       ├── CandidateCard.tsx     # 候选人卡片
│       ├── ReportsModal.tsx      # 报告弹窗
│       ├── RadarChart.tsx        # 雷达图（Canvas）
│       └── BarChart.tsx          # 柱状图（Canvas）
├── data/                         # 模拟数据
│   ├── jobs.ts                   # 岗位数据
│   └── reports.ts                # 报告与任务数据
├── types/                        # TypeScript 类型定义
│   └── index.ts
└── app/globals.css               # 设计 Token + 全局样式
```

## 设计系统架构

### 设计 Token（定义在 `globals.css` 的 `:root` + `@theme` 中）

| 分类 | Token 示例 | Tailwind 类名 |
|------|-----------|---------------|
| Mint色板 | `--mint-50` ~ `--mint-800` | `bg-mint-100`, `text-mint-600` |
| 语义色 | `--success`, `--warning`, `--danger`, `--info` | `bg-success`, `text-danger` |
| 中性色 | `--cream`, `--warm-gray`, `--surface` | `bg-cream`, `bg-warm-gray` |
| 文字色 | `--text-primary/secondary/tertiary/inverse` | `text-text-primary` |
| 圆角 | `--radius-sm/md/lg/xl/full` | `rounded-sm/md/lg/xl/full` |
| 阴影 | `--shadow-xs/sm/md/lg` | `shadow-xs/sm/md/lg` |
| 间距 | `--space-1` ~ `--space-10` | `p-1` ~ `p-10`（4px 网格） |
| 字体 | `--font-sans`, `--font-mono` | `font-sans`, `font-mono` |

### 组件层级

```
页面 → 组合组件（jd/screening/report）→ 原子组件（ui/）→ 设计 Token
```

## 组件复用规范

### 核心原则

1. **优先复用已有组件**：开发新页面时，先检查 `components/ui/` 和 `components/*/` 中是否有可用的组件
2. **扩展而非重建**：如果已有组件可以通过 props、variant、className 等方式满足需求，优先扩展而非创建新组件
3. **最后才新增**：只有在现有组件经过评估确实无法满足需求时，才创建新组件

### 使用指南

| 需求 | 使用组件 | 扩展方式 |
|------|---------|---------|
| 按钮 | `<Button variant="primary\|secondary\|ghost\|danger" size="sm\|md\|lg">` | variant + size + className |
| 卡片 | `<Card hoverable borderedAccent>` | props 组合 |
| 徽章 | `<Badge variant="success\|warning\|danger\|neutral">` | variant |
| 标签 | `<Tag>TEXT</Tag>` 或 `<TagPill variant="success\|fail">` | variant |
| 输入框 | `<Input>` / `<Select>` / `<Textarea>` | className 覆盖 |
| 弹窗 | `<Modal open onClose title>` | wide/reportStyle props |
| Toast | `const { toast } = useToast(); toast({ type: 'success', message: '...' })` | type + message |

### 设计规范速查

- **颜色**：薄荷绿主色 #7FD1AE（mint-400），禁用操作使用 danger 红 #E24B4A
- **圆角**：按钮/输入框 8px（md），卡片 12px（lg），弹窗 16px（xl）
- **阴影**：卡片悬浮用 `shadow-md`，弹窗用 `shadow-lg`
- **字体**：中文使用系统字体栈，字号体系 h1=24px, h2=18px, h3=15px, body=14px, small=13px, caption=12px, micro=11px
- **间距**：4px 网格体系
- **响应式**：断点 768px（单列/多列切换），1024px（侧栏宽度变化）

## 后续开发注意事项

1. **替换模拟数据**：`src/data/` 下的 .ts 文件目前使用硬编码数据，后续接入 API 时只需替换 data 层的导出函数即可，组件无需改动
2. **NEXT_PUBLIC**_ 环境变量**：涉及后端 URL 等配置，使用 next.config.ts 的 runtimeConfig 或 NEXT_PUBLIC_ 前缀
3. **国际化**：目前所有文案为中文，如需国际化，建议使用 `next-intl` 并集中管理文案
4. **性能优化**：报告页的 Canvas 图表（RadarChart / BarChart）已使用 useRef + useEffect，避免不必要的重绘
5. **字体**：设计稿使用 SF Pro Display 和 Source Han Sans SC，如果本地未安装会 fallback 到系统字体
6. **分析报告弹窗**：支持独立页（`/report?jd=X`）和弹窗（`showReportModal(jdId)`）两种模式，共用同一套数据层
7. **AI 分析动画**：`AnalysisSteps` 组件中的步骤动画和日志渲染为纯前端模拟，接入真实 API 后需替换异步逻辑
8. **文件上传**：`Dropzone` 组件目前模拟上传进度，接入后端后需替换为真实上传逻辑
