-- ResuMatch AI 数据库初始化脚本
-- MySQL 8.0+, 数据库名 resumatch, 编码 utf8mb4

SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS resumatch
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE resumatch;

-- 1. JD 岗位表
CREATE TABLE IF NOT EXISTS jd_jobs (
    id VARCHAR(32) NOT NULL PRIMARY KEY COMMENT 'UUID',
    title VARCHAR(255) NOT NULL COMMENT '岗位名称',
    department VARCHAR(100) NULL COMMENT '所属部门',
    location VARCHAR(200) NULL COMMENT '工作地点',
    salary_min INT NULL COMMENT '薪资下限(K)',
    salary_max INT NULL COMMENT '薪资上限(K)',
    description TEXT NULL COMMENT '岗位描述',
    requirements JSON NULL COMMENT '必要要求(string[])',
    nice_to_have JSON NULL COMMENT '加分项(string[])',
    recommend_threshold INT NOT NULL DEFAULT 80 COMMENT '推荐阈值',
    pass_threshold INT NOT NULL DEFAULT 60 COMMENT '及格阈值',
    dimensions JSON NULL COMMENT '评估维度({name,weight}[])',
    created_at VARCHAR(30) NOT NULL DEFAULT (NOW()) COMMENT '创建时间(UTC)',
    updated_at VARCHAR(30) NOT NULL DEFAULT (NOW()) COMMENT '更新时间(UTC)'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='JD岗位表';

-- 2. 评估模板表
CREATE TABLE IF NOT EXISTS evaluation_templates (
    id VARCHAR(32) NOT NULL PRIMARY KEY COMMENT 'UUID',
    name VARCHAR(100) NOT NULL COMMENT '模板名称',
    icon VARCHAR(10) NOT NULL DEFAULT '📋' COMMENT '图标',
    is_preset BOOLEAN NOT NULL DEFAULT FALSE COMMENT '是否预设模板',
    created_at VARCHAR(30) NOT NULL DEFAULT (NOW()) COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='评估模板表';

-- 3. 模板维度表
CREATE TABLE IF NOT EXISTS template_dimensions (
    id VARCHAR(32) NOT NULL PRIMARY KEY COMMENT 'UUID',
    template_id VARCHAR(32) NOT NULL COMMENT '所属模板',
    dimension_name VARCHAR(100) NOT NULL COMMENT '维度名称',
    weight FLOAT NOT NULL COMMENT '权重百分比',
    display_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    CONSTRAINT fk_template_dimensions_template
        FOREIGN KEY (template_id) REFERENCES evaluation_templates(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='模板维度表';

CREATE INDEX idx_template_dimensions_template_id ON template_dimensions(template_id);

-- 4. 分析任务表
CREATE TABLE IF NOT EXISTS analysis_tasks (
    id VARCHAR(32) NOT NULL PRIMARY KEY COMMENT 'UUID',
    jd_id VARCHAR(32) NOT NULL COMMENT '关联岗位',
    status ENUM('pending','running','completed','failed','completed_with_errors') NOT NULL DEFAULT 'pending' COMMENT '任务状态',
    resume_count INT NOT NULL DEFAULT 0 COMMENT '简历总数',
    recommend_count INT NOT NULL DEFAULT 0 COMMENT '推荐人数',
    maybe_count INT NOT NULL DEFAULT 0 COMMENT '待定人数',
    not_recommend_count INT NOT NULL DEFAULT 0 COMMENT '淘汰人数',
    error_count INT NOT NULL DEFAULT 0 COMMENT '异常人数',
    report_path TEXT NULL COMMENT '报告路径',
    duration_seconds INT NULL COMMENT '耗时(秒)',
    created_at VARCHAR(30) NOT NULL DEFAULT (NOW()) COMMENT '创建时间(UTC)',
    completed_at VARCHAR(30) NULL COMMENT '完成时间(UTC)',
    CONSTRAINT fk_analysis_tasks_jd
        FOREIGN KEY (jd_id) REFERENCES jd_jobs(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='分析任务表';

CREATE INDEX idx_analysis_tasks_jd_id ON analysis_tasks(jd_id);

-- 5. 任务评估维度快照表
CREATE TABLE IF NOT EXISTS task_dimensions (
    id VARCHAR(32) NOT NULL PRIMARY KEY COMMENT 'UUID',
    task_id VARCHAR(32) NOT NULL COMMENT '所属任务',
    dimension_name VARCHAR(100) NOT NULL COMMENT '维度名称',
    weight FLOAT NOT NULL COMMENT '权重百分比',
    display_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    CONSTRAINT fk_task_dimensions_task
        FOREIGN KEY (task_id) REFERENCES analysis_tasks(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='任务评估维度快照表';

CREATE INDEX idx_task_dimensions_task_id ON task_dimensions(task_id);

-- 6. 简历表
CREATE TABLE IF NOT EXISTS resumes (
    id VARCHAR(32) NOT NULL PRIMARY KEY COMMENT 'UUID',
    task_id VARCHAR(32) NOT NULL COMMENT '所属任务',
    file_name VARCHAR(255) NOT NULL COMMENT '原始文件名',
    file_path TEXT NOT NULL COMMENT '服务器存储路径',
    file_size INT NULL COMMENT '文件大小(字节)',
    raw_text TEXT NULL COMMENT '提取的纯文本',
    parsed_info JSON NULL COMMENT '结构化解析结果',
    status ENUM('uploading','parsing','parsed','parse_failed','analyzing','analyzed','analysis_failed') NOT NULL DEFAULT 'uploading' COMMENT '处理状态',
    overall_score INT NULL COMMENT '综合评分(0-100)',
    recommendation ENUM('recommend','maybe','not_recommend') NULL COMMENT '推荐结论',
    ai_comment TEXT NULL COMMENT 'AI评语',
    interview_suggestions TEXT NULL COMMENT '面试建议',
    strengths JSON NULL COMMENT '优势列表(string[])',
    weaknesses JSON NULL COMMENT '不足列表(string[])',
    uploaded_at VARCHAR(30) NOT NULL DEFAULT (NOW()) COMMENT '上传时间(UTC)',
    parsed_at VARCHAR(30) NULL COMMENT '解析完成时间',
    analyzed_at VARCHAR(30) NULL COMMENT '分析完成时间',
    CONSTRAINT fk_resumes_task
        FOREIGN KEY (task_id) REFERENCES analysis_tasks(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='简历表';

CREATE INDEX idx_resumes_task_id ON resumes(task_id);

-- 7. 简历维度评分表
CREATE TABLE IF NOT EXISTS resume_scores (
    id VARCHAR(32) NOT NULL PRIMARY KEY COMMENT 'UUID',
    resume_id VARCHAR(32) NOT NULL COMMENT '所属简历',
    dimension_name VARCHAR(100) NOT NULL COMMENT '维度名称',
    score INT NOT NULL COMMENT '评分(0-100)',
    evidence TEXT NULL COMMENT '评分依据',
    gap TEXT NULL COMMENT '差距说明',
    CONSTRAINT fk_resume_scores_resume
        FOREIGN KEY (resume_id) REFERENCES resumes(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='简历维度评分表';

CREATE INDEX idx_resume_scores_resume_id ON resume_scores(resume_id);

-- 8. 简历关键词匹配表
CREATE TABLE IF NOT EXISTS resume_keywords (
    id VARCHAR(32) NOT NULL PRIMARY KEY COMMENT 'UUID',
    resume_id VARCHAR(32) NOT NULL COMMENT '所属简历',
    keyword VARCHAR(100) NOT NULL COMMENT '关键词',
    matched BOOLEAN NOT NULL COMMENT '是否匹配',
    source ENUM('requirement','nice_to_have') NOT NULL COMMENT '来源(必要要求/加分项)',
    CONSTRAINT fk_resume_keywords_resume
        FOREIGN KEY (resume_id) REFERENCES resumes(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='简历关键词匹配表';

CREATE INDEX idx_resume_keywords_resume_id ON resume_keywords(resume_id);

-- 9. LLM 配置表
CREATE TABLE IF NOT EXISTS llm_configs (
    id VARCHAR(32) NOT NULL PRIMARY KEY COMMENT 'UUID',
    api_url VARCHAR(500) NOT NULL DEFAULT 'https://api.deepseek.com/v1' COMMENT 'API地址',
    model VARCHAR(100) NOT NULL DEFAULT 'deepseek-v4-pro' COMMENT '模型名称',
    api_key TEXT NULL COMMENT 'API Key',
    temperature FLOAT NOT NULL DEFAULT 0.3 COMMENT '温度参数',
    max_concurrency INT NOT NULL DEFAULT 5 COMMENT '最大并发数',
    timeout INT NOT NULL DEFAULT 60 COMMENT '超时时间(秒)',
    is_active BOOLEAN NOT NULL DEFAULT TRUE COMMENT '是否启用',
    updated_at VARCHAR(30) NOT NULL DEFAULT (NOW()) COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='LLM配置表';

-- 10. AI 分析日志表
CREATE TABLE IF NOT EXISTS analysis_logs (
    id VARCHAR(32) NOT NULL PRIMARY KEY COMMENT 'UUID',
    task_id VARCHAR(32) NOT NULL COMMENT '所属任务',
    step VARCHAR(50) NOT NULL COMMENT '步骤编号',
    message TEXT NOT NULL COMMENT '日志内容',
    level ENUM('info','warn','error','success') NOT NULL DEFAULT 'info' COMMENT '日志级别',
    created_at VARCHAR(30) NOT NULL DEFAULT (NOW()) COMMENT '创建时间',
    CONSTRAINT fk_analysis_logs_task
        FOREIGN KEY (task_id) REFERENCES analysis_tasks(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='AI分析日志表';

CREATE INDEX idx_analysis_logs_task_id ON analysis_logs(task_id);

-- 插入默认 LLM 配置
INSERT INTO llm_configs (id, api_url, model, temperature, max_concurrency, timeout, is_active)
VALUES (REPLACE(UUID(), '-', ''), 'https://api.deepseek.com/v1', 'deepseek-v4-pro', 0.3, 5, 60, TRUE);

-- 插入预设评估模板
INSERT INTO evaluation_templates (id, name, icon, is_preset) VALUES
(REPLACE(UUID(), '-', ''), '通用技术岗位', '💻', TRUE),
(REPLACE(UUID(), '-', ''), '产品经理', '📋', TRUE),
(REPLACE(UUID(), '-', ''), 'UI/UX设计', '🎨', TRUE);

-- 为通用技术岗位模板插入维度
SET @tech_template_id = (SELECT id FROM evaluation_templates WHERE name = '通用技术岗位' LIMIT 1);
INSERT INTO template_dimensions (id, template_id, dimension_name, weight, display_order) VALUES
(REPLACE(UUID(), '-', ''), @tech_template_id, '技术能力', 35, 0),
(REPLACE(UUID(), '-', ''), @tech_template_id, '项目经验', 25, 1),
(REPLACE(UUID(), '-', ''), @tech_template_id, '教育背景', 15, 2),
(REPLACE(UUID(), '-', ''), @tech_template_id, '沟通协作', 15, 3),
(REPLACE(UUID(), '-', ''), @tech_template_id, '学习能力', 10, 4);
