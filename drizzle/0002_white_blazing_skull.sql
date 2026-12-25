CREATE TABLE `vote_options` (
	`option_id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`vote_id` integer NOT NULL,
	`option_text` text NOT NULL,
	`option_image` text,
	FOREIGN KEY (`vote_id`) REFERENCES `votes`(`vote_id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
ALTER TABLE `votes` ADD `question` text NOT NULL;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_ballots` (
	`user_id` text NOT NULL,
	`vote_id` integer NOT NULL,
	`vote` integer NOT NULL,
	PRIMARY KEY(`user_id`, `vote_id`),
	FOREIGN KEY (`vote`) REFERENCES `vote_options`(`option_id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_ballots`("user_id", "vote_id", "vote") SELECT "user_id", "vote_id", "vote" FROM `ballots`;--> statement-breakpoint
DROP TABLE `ballots`;--> statement-breakpoint
ALTER TABLE `__new_ballots` RENAME TO `ballots`;--> statement-breakpoint
PRAGMA foreign_keys=ON;