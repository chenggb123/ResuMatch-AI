import { AnalysisReport, Candidate, ScreeningTask } from '@/types';

/* ─── Report Database ─────────────────────────────── */
export const analysisReports: Record<string, AnalysisReport> = {
  '1': {
    title: '高级前端工程师', dept: '技术部', salary: '25k-40k', location: '北京',
    time: '2026-05-24 17:00', duration: '8分30秒',
    stats: [12, 3, 5, 3, 1],
    analysis: {
      overall: '本次12份简历整体质量较高，3人推荐。React生态人才供给充足，但具备微前端经验的候选人偏少。',
      insights: ['5年+候选人多来自大厂，薪资预期偏高', '3年+候选人技术扎实但项目深度不够', '具备微前端实战经验的候选人仅2人'],
      advice: ['优先面试张明远，综合匹配度最高', '王浩可作为备选，技术深度突出', '建议放宽微前端要求，人才稀缺'],
      jdAdjust: '微前端经验可从"必要要求"降为"加分项"，以扩大候选人池。薪资范围建议上浮10%，以吸引大厂候选人。',
    },
    candidates: [
      { name: '张明远', brief: '5年前端 / 阿里巴巴', score: 92, phone: '13812345678', email: 'zhangmingyuan@example.com', comment: 'React/TS技术栈深度匹配，有大型电商项目经验，微前端架构实践丰富。团队管理经验为加分项。', advice: '重点考察系统设计能力和跨团队协作案例。', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: true }, { n: '微前端', m: true }, { n: 'Node.js', m: false }], scores: [95, 90, 93, 88, 91], grade: 'recommended' },
      { name: '王浩', brief: '6年前端 / 腾讯', score: 88, phone: '13987654321', email: 'wanghao@tencent.com', comment: '前端基础扎实，有丰富的性能优化经验。Node.js全栈能力是亮点。微前端经验不足。', advice: '重点考察架构设计能力和微前端相关知识储备。', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: true }, { n: '微前端', m: false }, { n: 'Node.js', m: true }], scores: [90, 92, 85, 90, 85], grade: 'recommended' },
      { name: '李雪', brief: '4年前端 / 字节跳动', score: 85, phone: '13755556666', email: 'lixue@bytedance.com', comment: 'React生态经验丰富，微前端实战能力强。TypeScript深度不足，但学习能力强。', advice: '考察TypeScript掌握程度和团队协作能力。', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: false }, { n: '微前端', m: true }, { n: 'Node.js', m: false }], scores: [86, 82, 88, 85, 84], grade: 'recommended' },
      { name: '陈芳', brief: '4年产品 / 字节跳动', score: 75, phone: '13611112222', email: 'chenfang@bytedance.com', comment: 'B端产品经验丰富，数据驱动意识强。但技术理解深度不足，需评估技术团队协作能力。', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: true }, { n: '微前端', m: false }], scores: [72, 70, 78, 80, 75], grade: 'pending' },
      { name: '赵思远', brief: '3年全栈 / 京东', score: 68, phone: '13533334444', email: 'zhaosiyuan@jd.com', comment: '全栈能力均衡，但前端深度不足。项目经验以内部管理系统为主，缺乏高复杂度前端项目经验。', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: false }, { n: '微前端', m: false }], scores: [70, 62, 68, 75, 65], grade: 'pending' },
      { name: '孙倩', brief: '3年前端 / 美团', score: 72, phone: '15233335555', email: 'sunqian@meituan.com', comment: '移动端H5经验丰富，性能优化意识强。但React生态知识较浅。', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: true }, { n: '微前端', m: false }], scores: [75, 68, 72, 78, 70], grade: 'pending' },
      { name: '刘洋', brief: '2年前端 / 滴滴', score: 62, phone: '18644445555', email: 'liuyang@didiglobal.com', comment: '基础扎实但项目经验不够深入，技术栈广度不足。', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: false }, { n: '微前端', m: false }], scores: [65, 58, 60, 70, 62], grade: 'pending' },
      { name: '吴薇', brief: '5年后端转前端 / 百度', score: 78, phone: '13888889999', email: 'wuwei@baidu.com', comment: '后端架构能力强，前端基础近年才积累。转型潜力大但深度待考察。', keywords: [{ n: 'React', m: true }, { n: 'TypeScript', m: true }, { n: 'Node.js', m: true }], scores: [80, 82, 72, 85, 74], grade: 'pending' },
      { name: '周鹏', brief: '1年实习 / 某小公司', score: 42, phone: '18866667777', email: 'zhoupeng@example.com', comment: '经验严重不足，技术栈不匹配。', keywords: [{ n: 'React', m: false }], scores: [40, 35, 42, 60, 38], grade: 'rejected' },
      { name: '王浩然', brief: '—', score: 0, status: 'error', phone: '', email: '', comment: '简历格式异常，解析失败。请重新上传。', keywords: [], scores: [], grade: 'error' },
    ],
  },
  '2': {
    title: '资深后端工程师', dept: '技术部', salary: '30k-50k', location: '北京',
    time: '2026-05-24 16:00', duration: '6分20秒',
    stats: [15, 4, 6, 4, 1],
    analysis: {
      overall: '本次15份简历质量较高，4人推荐。Go和微服务生态经验丰富，K8s能力覆盖率高。',
      insights: ['候选人以Java/Go双栈为主，生态成熟', 'K8s经验普遍，但CI/CD深度不足', '中间件开发候选人稀缺'],
      advice: ['陈默综合能力最强，建议优先安排面试', '刘畅系统设计经验突出，值得深入考察', '建议增加对分布式事务经验的考察权重'],
      jdAdjust: '可考虑增加对Service Mesh经验的考察，作为加分项。',
    },
    candidates: [
      { name: '陈默', brief: '7年后端 / 字节跳动', score: 94, phone: '13911112222', email: 'chenmo@bytedance.com', comment: '高并发经验丰富，微服务架构深入。Go语言专家。', advice: '考察分布式系统设计和团队管理能力。', keywords: [{ n: 'Go', m: true }, { n: '微服务', m: true }, { n: 'K8s', m: true }, { n: 'MySQL', m: true }, { n: 'Redis', m: true }], scores: [96, 92, 94, 88, 93], grade: 'recommended' },
      { name: '刘畅', brief: '6年后端 / 腾讯', score: 89, phone: '13633334444', email: 'liuchang@tencent.com', comment: 'C++/Go双栈，存储系统专家。K8s经验丰富。', advice: '重点考察系统设计能力和项目管理经验。', keywords: [{ n: 'Go', m: true }, { n: '微服务', m: true }, { n: 'K8s', m: true }, { n: 'MySQL', m: true }, { n: 'Redis', m: false }], scores: [92, 90, 86, 88, 86], grade: 'recommended' },
      { name: '赵岩', brief: '5年后端 / 美团', score: 86, phone: '18555556666', email: 'zhaoyan@meituan.com', comment: 'Java生态精通，中间件开发经验丰富。分布式事务有深入研究。', advice: '考察系统架构视野和创新思维。', keywords: [{ n: 'Java', m: true }, { n: '微服务', m: true }, { n: 'K8s', m: false }, { n: 'MySQL', m: true }, { n: 'Redis', m: true }], scores: [88, 84, 86, 90, 84], grade: 'recommended' },
      { name: '高天', brief: '4年后端 / 滴滴', score: 76, phone: '13777778888', email: 'gaotian@didiglobal.com', comment: '业务理解深入，沟通能力强。但高并发经验不足。', keywords: [{ n: 'Java', m: true }, { n: '微服务', m: true }, { n: 'MySQL', m: true }, { n: 'Redis', m: false }], scores: [78, 72, 74, 82, 76], grade: 'pending' },
      { name: '张健', brief: '3年后端 / 某创业公司', score: 65, phone: '13899990000', email: 'zhangjian@example.com', comment: '基础扎实但项目规模小，分布式经验不足。', keywords: [{ n: 'Java', m: true }, { n: '微服务', m: false }, { n: 'MySQL', m: true }, { n: 'Redis', m: false }], scores: [68, 60, 62, 75, 63], grade: 'rejected' },
      { name: '解析失败', brief: '—', score: 0, status: 'error', phone: '', email: '', comment: '简历格式异常。', keywords: [], grade: 'error' },
    ],
  },
  '3': {
    title: '高级产品经理', dept: '产品部', salary: '25k-40k', location: '上海',
    time: '2026-05-24 15:00', duration: '5分40秒',
    stats: [10, 2, 4, 3, 1],
    analysis: {
      overall: '本次10份简历整体质量中等，2人推荐。AI产品方向人才供给偏少，B端产品经理为主。',
      insights: ['AI产品方向候选人稀缺，仅1人有AI产品经验', 'B端PM经验丰富但C端生态产品思维不足', '数据驱动意识整体较好'],
      advice: ['林婉AI产品经验匹配度高，建议优先安排', '何骏用户增长方法论成熟，值得深入考察', '建议拓展AI产品方向人才渠道'],
      jdAdjust: '可将"AI产品经验"从加分改为必要，或放宽行业限制。',
    },
    candidates: [
      { name: '林婉', brief: '6年产品 / 字节跳动', score: 91, phone: '13611112222', email: 'linwan@bytedance.com', comment: 'B端产品专家，AI产品方向经验丰富。数据驱动意识强。', advice: '考察AI产品方法论和团队管理经验。', keywords: [{ n: 'AI产品', m: true }, { n: '数据分析', m: true }, { n: '用户增长', m: true }, { n: '竞品分析', m: true }], scores: [93, 90, 92, 88, 90], grade: 'recommended' },
      { name: '何骏', brief: '5年产品 / 腾讯', score: 87, phone: '13822223333', email: 'hejun@tencent.com', comment: 'C端产品经验丰富，用户增长方法论成熟。', advice: '考察B端转型潜力和系统设计思维。', keywords: [{ n: 'AI产品', m: false }, { n: '数据分析', m: true }, { n: '用户增长', m: true }, { n: '竞品分析', m: true }], scores: [88, 86, 84, 90, 85], grade: 'recommended' },
      { name: '陈芳', brief: '4年产品 / 字节跳动', score: 76, phone: '13611112222', email: 'chenfang@bytedance.com', comment: 'B端产品经验丰富，数据驱动意识强。但技术理解深度不足。', keywords: [{ n: 'AI产品', m: false }, { n: '数据分析', m: true }, { n: '用户增长', m: true }], scores: [74, 72, 76, 82, 74], grade: 'pending' },
      { name: '赵思远', brief: '3年产品 / 京东', score: 64, phone: '13533334444', email: 'zhaosiyuan@jd.com', comment: '全栈能力均衡，但产品深度不足。项目经验以内部管理系统为主。', keywords: [{ n: '数据分析', m: true }, { n: '用户增长', m: false }], scores: [66, 60, 62, 74, 62], grade: 'rejected' },
      { name: '孙倩', brief: '3年产品 / 美团', score: 70, phone: '15233335555', email: 'sunqian@meituan.com', comment: '移动端产品经验丰富，产品思维较好。但AI知识较浅。', keywords: [{ n: '数据分析', m: true }, { n: '用户增长', m: true }], scores: [72, 68, 70, 76, 68], grade: 'pending' },
      { name: '解析失败', brief: '—', score: 0, status: 'error', phone: '', email: '', comment: '简历格式异常。', keywords: [], grade: 'error' },
    ],
  },
  '4': {
    title: 'UI/UX 设计师', dept: '设计部', salary: '20k-35k', location: '杭州',
    time: '2026-05-24 14:00', duration: '4分30秒',
    stats: [8, 2, 4, 1, 1],
    analysis: {
      overall: '本次8份简历质量中等偏上，2人推荐。Figma普及率高，但设计系统构建经验偏少。',
      insights: ['设计系统经验偏少，仅2人有实战经验', 'B端设计候选人稀缺', '交互设计能力整体偏弱'],
      advice: ['杨柳设计系统经验丰富，优先推荐', '方可国际化设计经验独特，值得面试', '建议加强设计系统在面试中的权重'],
      jdAdjust: '可将"设计系统构建经验"作为必要要求，同时提高薪资吸引力。',
    },
    candidates: [
      { name: '杨柳', brief: '5年设计 / 阿里巴巴', score: 93, phone: '13711112222', email: 'yangliu@alibaba.com', comment: '设计系统专家，B端C端均有丰富经验。用户研究方法论扎实。', advice: '考察设计系统构建和团队协作能力。', keywords: [{ n: 'Figma', m: true }, { n: '设计系统', m: true }, { n: '用户研究', m: true }, { n: '动效', m: true }], scores: [95, 92, 90, 94, 91], grade: 'recommended' },
      { name: '方可', brief: '4年设计 / 字节跳动', score: 86, phone: '13633334444', email: 'fangke@bytedance.com', comment: '交互设计能力突出，有国际化产品设计经验。', advice: '考察视觉执行深度和设计思维表达。', keywords: [{ n: 'Figma', m: true }, { n: '设计系统', m: true }, { n: '用户研究', m: true }, { n: '动效', m: false }], scores: [88, 84, 85, 90, 85], grade: 'recommended' },
      { name: '何雯', brief: '3年设计 / 网易', score: 73, phone: '13855556666', email: 'hewen@netease.com', comment: '视觉能力优秀，但交互和产品思维偏弱。有游戏UI经验。', keywords: [{ n: 'Figma', m: true }, { n: '设计系统', m: false }, { n: '动效', m: true }], scores: [76, 70, 72, 78, 71], grade: 'pending' },
      { name: '李想', brief: '2年设计 / 某小公司', score: 55, phone: '13977778888', email: 'lixiang@example.com', comment: '经验不足，作品集深度不够。基础软件技能尚可。', keywords: [{ n: 'Figma', m: true }, { n: '设计系统', m: false }], scores: [58, 52, 50, 68, 50], grade: 'rejected' },
      { name: '解析失败', brief: '—', score: 0, status: 'error', phone: '', email: '', comment: '简历格式异常。', keywords: [], grade: 'error' },
    ],
  },
  '5': {
    title: '测试开发工程师', dept: '质量部', salary: '20k-35k', location: '北京',
    time: '2026-05-24 13:30', duration: '5分10秒',
    stats: [9, 3, 4, 1, 1],
    analysis: {
      overall: '本次9份简历质量较好，3人推荐。自动化测试经验丰富，CI/CD集成能力整体较强。',
      insights: ['Python/Java双栈候选人较多', '性能测试专家稀缺', 'CI/CD实践经验普遍，但深度参差不齐'],
      advice: ['周明自动化框架搭建经验丰富，优先推荐', '黄磊性能测试体系完善，值得面试', '建议加强质量保障体系的方法论考察'],
      jdAdjust: '可增加"混沌工程"或"全链路压测"作为加分项。',
    },
    candidates: [
      { name: '周明', brief: '6年测试 / 字节跳动', score: 92, phone: '13699990000', email: 'zhouming@bytedance.com', comment: '自动化测试框架专家，CI/CD集成经验丰富。Python/Java双栈。', advice: '考察测试架构设计能力和质量管理方法论。', keywords: [{ n: '自动化', m: true }, { n: 'Python', m: true }, { n: 'CI/CD', m: true }, { n: '性能测试', m: true }, { n: 'Selenium', m: true }], scores: [94, 90, 92, 88, 90], grade: 'recommended' },
      { name: '黄磊', brief: '5年测试 / 腾讯', score: 87, phone: '13811112222', email: 'huanglei@tencent.com', comment: '性能测试和压测体系经验丰富。有混沌工程实践。', advice: '考察全链路质量保障体系和工具链搭建能力。', keywords: [{ n: '自动化', m: true }, { n: 'Python', m: true }, { n: 'CI/CD', m: true }, { n: '性能测试', m: true }, { n: 'Selenium', m: false }], scores: [90, 86, 84, 88, 86], grade: 'recommended' },
      { name: '徐峰', brief: '4年测试 / 美团', score: 80, phone: '18522223333', email: 'xufeng@meituan.com', comment: '接口测试和自动化框架搭建经验丰富。JAVA技术栈。', advice: '考察CI/CD集成和持续测试理念。', keywords: [{ n: '自动化', m: true }, { n: 'Python', m: false }, { n: 'CI/CD', m: true }, { n: '性能测试', m: true }], scores: [82, 78, 80, 85, 78], grade: 'recommended' },
      { name: '王磊', brief: '3年测试 / 滴滴', score: 68, phone: '13733334444', email: 'wanglei@didiglobal.com', comment: '功能测试经验丰富但自动化基础薄弱。', keywords: [{ n: '自动化', m: false }, { n: 'CI/CD', m: true }, { n: '性能测试', m: false }], scores: [70, 64, 66, 76, 65], grade: 'pending' },
      { name: '张雪', brief: '2年测试 / 某创业公司', score: 52, phone: '13855556666', email: 'zhangxue@example.com', comment: '手工测试为主，自动化技能欠缺。', keywords: [{ n: '自动化', m: false }, { n: '性能测试', m: false }], scores: [54, 48, 50, 65, 48], grade: 'rejected' },
      { name: '解析失败', brief: '—', score: 0, status: 'error', phone: '', email: '', comment: '简历格式异常。', keywords: [], grade: 'error' },
    ],
  },
};

/* ─── Task DB ─────────────────────────────────────── */
export const taskResumeDB: Record<string, Candidate[]> = {
  '3': [
    { name: '张明远', brief: '阿里巴巴 / 5年', score: 92, grade: 'recommended', status: '已完成', comment: '', scores: [95, 90, 93, 88, 91] },
    { name: '李雪', brief: '字节跳动 / 4年', score: 85, grade: 'recommended', status: '已完成', comment: '' },
    { name: '王浩', brief: '腾讯 / 6年', score: 88, grade: 'recommended', status: '已完成', comment: '' },
    { name: '陈芳', brief: '字节跳动 / 4年', score: 75, grade: 'pending', status: '已完成', comment: '' },
    { name: '赵思远', brief: '京东 / 3年', score: 68, grade: 'pending', status: '已完成', comment: '' },
    { name: '刘洋', brief: '美团 / 5年', score: 72, grade: 'pending', status: '已完成', comment: '' },
    { name: '孙悦', brief: '拼多多 / 4年', score: 60, grade: 'pending', status: '已完成', comment: '' },
    { name: '周鹏', brief: '某小公司 / 1年', score: 42, grade: 'rejected', status: '已完成', comment: '' },
    { name: '吴凯', brief: '某小公司 / 2年', score: 38, grade: 'rejected', status: '已完成', comment: '' },
    { name: '郑晓', brief: '某小公司 / 1年', score: 35, grade: 'rejected', status: '已完成', comment: '' },
    { name: '马涛', brief: '未知', score: 0, grade: 'error', status: '解析失败', comment: '' },
    { name: '黄丽', brief: '未知', score: 0, grade: 'error', status: '解析失败', comment: '' },
  ],
  '2': [
    { name: '林建国', brief: '华为 / 7年', score: 91, grade: 'recommended', status: '已完成', comment: '' },
    { name: '何晓明', brief: '腾讯 / 5年', score: 87, grade: 'recommended', status: '已完成', comment: '' },
    { name: '钱芳', brief: '携程 / 4年', score: 73, grade: 'pending', status: '已完成', comment: '' },
    { name: '许文强', brief: '网易 / 3年', score: 65, grade: 'pending', status: '已完成', comment: '' },
    { name: '冯磊', brief: '某金融科技 / 2年', score: 55, grade: 'rejected', status: '已完成', comment: '' },
    { name: '唐婉', brief: '某初创 / 2年', score: 48, grade: 'rejected', status: '已完成', comment: '' },
    { name: '沈浩', brief: '某初创 / 1年', score: 32, grade: 'rejected', status: '已完成', comment: '' },
    { name: '韩冰', brief: '某外包 / 1年', score: 28, grade: 'rejected', status: '已完成', comment: '' },
  ],
  '1': [
    { name: '蔡明', brief: '某银行 / 4年', score: 62, grade: 'pending', status: '已完成', comment: '' },
    { name: '丁宁', brief: '某外包 / 3年', score: 45, grade: 'rejected', status: '已完成', comment: '' },
    { name: '叶秋', brief: '未知', score: 0, grade: 'error', status: '解析失败', comment: '' },
    { name: '魏然', brief: '未知', score: 0, grade: 'error', status: '解析失败', comment: '' },
    { name: '任飞', brief: '某小公司 / 2年', score: 52, grade: 'rejected', status: '已完成', comment: '' },
  ],
};

export const screeningTasks: ScreeningTask[] = [
  { id: '3', date: '2026-05-24 17:00', status: 'completed', stats: { resumes: 12, recommended: 3, pending: 5, rejected: 3, error: 1, duration: '8分' } },
  { id: '2', date: '2026-05-20 10:30', status: 'completed', stats: { resumes: 8, recommended: 2, pending: 3, rejected: 3, duration: '5分' } },
  { id: '1', date: '2026-05-18 14:00', status: 'failed', stats: { resumes: 5, recommended: 0, pending: 0, rejected: 0, error: 2, duration: '3分' } },
];

export function getReportByJobId(id: string): AnalysisReport | undefined {
  return analysisReports[id];
}
