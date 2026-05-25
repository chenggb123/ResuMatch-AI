CREATE TABLE `analysis_logs` (
	`id` varchar(32) NOT NULL,
	`task_id` varchar(32) NOT NULL,
	`step` varchar(50) NOT NULL,
	`message` text NOT NULL,
	`level` enum('info','warn','error','success') NOT NULL DEFAULT 'info',
	`created_at` varchar(30) NOT NULL DEFAULT (now()),
	CONSTRAINT `analysis_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `analysis_tasks` (
	`id` varchar(32) NOT NULL,
	`jd_id` varchar(32) NOT NULL,
	`status` enum('pending','running','completed','failed','completed_with_errors') NOT NULL DEFAULT 'pending',
	`resume_count` int NOT NULL DEFAULT 0,
	`recommend_count` int NOT NULL DEFAULT 0,
	`maybe_count` int NOT NULL DEFAULT 0,
	`not_recommend_count` int NOT NULL DEFAULT 0,
	`error_count` int NOT NULL DEFAULT 0,
	`report_path` text,
	`duration_seconds` int,
	`created_at` varchar(30) NOT NULL DEFAULT (now()),
	`completed_at` varchar(30),
	CONSTRAINT `analysis_tasks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `evaluation_templates` (
	`id` varchar(32) NOT NULL,
	`name` varchar(100) NOT NULL,
	`icon` varchar(10) NOT NULL DEFAULT '📋',
	`is_preset` boolean NOT NULL DEFAULT false,
	`created_at` varchar(30) NOT NULL DEFAULT (now()),
	CONSTRAINT `evaluation_templates_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `jd_jobs` (
	`id` varchar(32) NOT NULL,
	`title` varchar(255) NOT NULL,
	`department` varchar(100),
	`location` varchar(200),
	`salary_min` int,
	`salary_max` int,
	`description` text,
	`requirements` json,
	`nice_to_have` json,
	`recommend_threshold` int NOT NULL DEFAULT 80,
	`pass_threshold` int NOT NULL DEFAULT 60,
	`created_at` varchar(30) NOT NULL DEFAULT (now()),
	`updated_at` varchar(30) NOT NULL DEFAULT (now()),
	CONSTRAINT `jd_jobs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `llm_configs` (
	`id` varchar(32) NOT NULL,
	`api_url` varchar(500) NOT NULL DEFAULT 'https://api.deepseek.com/v1',
	`model` varchar(100) NOT NULL DEFAULT 'deepseek-v4-pro',
	`api_key` text,
	`temperature` float NOT NULL DEFAULT 0.3,
	`max_concurrency` int NOT NULL DEFAULT 5,
	`timeout` int NOT NULL DEFAULT 60,
	`is_active` boolean NOT NULL DEFAULT true,
	`updated_at` varchar(30) NOT NULL DEFAULT (now()),
	CONSTRAINT `llm_configs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `resume_keywords` (
	`id` varchar(32) NOT NULL,
	`resume_id` varchar(32) NOT NULL,
	`keyword` varchar(100) NOT NULL,
	`matched` boolean NOT NULL,
	`source` enum('requirement','nice_to_have') NOT NULL,
	CONSTRAINT `resume_keywords_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `resume_scores` (
	`id` varchar(32) NOT NULL,
	`resume_id` varchar(32) NOT NULL,
	`dimension_name` varchar(100) NOT NULL,
	`score` int NOT NULL,
	`evidence` text,
	`gap` text,
	CONSTRAINT `resume_scores_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `resumes` (
	`id` varchar(32) NOT NULL,
	`task_id` varchar(32) NOT NULL,
	`file_name` varchar(255) NOT NULL,
	`file_path` text NOT NULL,
	`file_size` int,
	`raw_text` text,
	`parsed_info` json,
	`status` enum('uploading','parsing','parsed','parse_failed','analyzing','analyzed','analysis_failed') NOT NULL DEFAULT 'uploading',
	`overall_score` int,
	`recommendation` enum('recommend','maybe','not_recommend'),
	`ai_comment` text,
	`interview_suggestions` text,
	`strengths` json,
	`weaknesses` json,
	`uploaded_at` varchar(30) NOT NULL DEFAULT (now()),
	`parsed_at` varchar(30),
	`analyzed_at` varchar(30),
	CONSTRAINT `resumes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `task_dimensions` (
	`id` varchar(32) NOT NULL,
	`task_id` varchar(32) NOT NULL,
	`dimension_name` varchar(100) NOT NULL,
	`weight` float NOT NULL,
	`display_order` int NOT NULL DEFAULT 0,
	CONSTRAINT `task_dimensions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `template_dimensions` (
	`id` varchar(32) NOT NULL,
	`template_id` varchar(32) NOT NULL,
	`dimension_name` varchar(100) NOT NULL,
	`weight` float NOT NULL,
	`display_order` int NOT NULL DEFAULT 0,
	CONSTRAINT `template_dimensions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `analysis_logs` ADD CONSTRAINT `analysis_logs_task_id_analysis_tasks_id_fk` FOREIGN KEY (`task_id`) REFERENCES `analysis_tasks`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `analysis_tasks` ADD CONSTRAINT `analysis_tasks_jd_id_jd_jobs_id_fk` FOREIGN KEY (`jd_id`) REFERENCES `jd_jobs`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `resume_keywords` ADD CONSTRAINT `resume_keywords_resume_id_resumes_id_fk` FOREIGN KEY (`resume_id`) REFERENCES `resumes`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `resume_scores` ADD CONSTRAINT `resume_scores_resume_id_resumes_id_fk` FOREIGN KEY (`resume_id`) REFERENCES `resumes`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `resumes` ADD CONSTRAINT `resumes_task_id_analysis_tasks_id_fk` FOREIGN KEY (`task_id`) REFERENCES `analysis_tasks`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `task_dimensions` ADD CONSTRAINT `task_dimensions_task_id_analysis_tasks_id_fk` FOREIGN KEY (`task_id`) REFERENCES `analysis_tasks`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `template_dimensions` ADD CONSTRAINT `template_dimensions_template_id_evaluation_templates_id_fk` FOREIGN KEY (`template_id`) REFERENCES `evaluation_templates`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_analysis_logs_task_id` ON `analysis_logs` (`task_id`);--> statement-breakpoint
CREATE INDEX `idx_analysis_tasks_jd_id` ON `analysis_tasks` (`jd_id`);--> statement-breakpoint
CREATE INDEX `idx_resume_keywords_resume_id` ON `resume_keywords` (`resume_id`);--> statement-breakpoint
CREATE INDEX `idx_resume_scores_resume_id` ON `resume_scores` (`resume_id`);--> statement-breakpoint
CREATE INDEX `idx_resumes_task_id` ON `resumes` (`task_id`);--> statement-breakpoint
CREATE INDEX `idx_task_dimensions_task_id` ON `task_dimensions` (`task_id`);--> statement-breakpoint
CREATE INDEX `idx_template_dimensions_template_id` ON `template_dimensions` (`template_id`);