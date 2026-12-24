CREATE TABLE `ballots` (
	`user_id` text NOT NULL,
	`vote_id` integer NOT NULL,
	`vote` integer NOT NULL,
	PRIMARY KEY(`user_id`, `vote_id`)
);
--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_users` (
	`user_id` text PRIMARY KEY NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_users`("user_id") SELECT "user_id" FROM `users`;--> statement-breakpoint
DROP TABLE `users`;--> statement-breakpoint
ALTER TABLE `__new_users` RENAME TO `users`;--> statement-breakpoint
PRAGMA foreign_keys=ON;