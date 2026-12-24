CREATE TABLE `users` (
	`user_id` text PRIMARY KEY NOT NULL,
	`last_voted_in` integer,
	FOREIGN KEY (`last_voted_in`) REFERENCES `votes`(`vote_id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `votes` (
	`vote_id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`is_open` integer DEFAULT false NOT NULL
);
