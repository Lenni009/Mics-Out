CREATE TABLE `config` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`polling_interval` integer DEFAULT 2000 NOT NULL,
	`api_key` text NOT NULL,
	`admin_password` text NOT NULL
);
