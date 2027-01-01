PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_config` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`polling_interval` integer NOT NULL,
	`api_key` text NOT NULL,
	`admin_password` text NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_config`("id", "polling_interval", "api_key", "admin_password") SELECT "id", "polling_interval", "api_key", "admin_password" FROM `config`;--> statement-breakpoint
DROP TABLE `config`;--> statement-breakpoint
ALTER TABLE `__new_config` RENAME TO `config`;--> statement-breakpoint
PRAGMA foreign_keys=ON;