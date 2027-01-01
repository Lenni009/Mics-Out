ALTER TABLE `vote_options` ADD `is_deleted` integer DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `votes` ADD `is_deleted` integer DEFAULT false NOT NULL;