CREATE TABLE `commentTable` (
	`id` integer PRIMARY KEY,
	`text` text NOT NULL,
	`authorId` integer NOT NULL,
	`postId` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `chatTable` (
	`id` integer PRIMARY KEY,
	`name` text
);
--> statement-breakpoint
CREATE TABLE `messageTable` (
	`id` integer PRIMARY KEY,
	`completionId` integer NOT NULL,
	`question` text,
	`questionDate` integer,
	`messages` text,
	`answer` text,
	`answerDate` integer,
	`status` text,
	`thumb` text
);
--> statement-breakpoint
CREATE TABLE `organizationTable` (
	`id` integer PRIMARY KEY,
	`name` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `postTable` (
	`id` integer PRIMARY KEY,
	`title` text NOT NULL,
	`authorId` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `profileTable` (
	`id` integer PRIMARY KEY,
	`userId` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `userTable` (
	`id` integer PRIMARY KEY,
	`name` text NOT NULL,
	`email` text NOT NULL UNIQUE,
	`password` text NOT NULL,
	`invitedBy` integer
);
--> statement-breakpoint
CREATE TABLE `userToOrganizationTable` (
	`userId` integer NOT NULL,
	`organizationId` integer NOT NULL,
	CONSTRAINT `userToOrganizationTable_pk` PRIMARY KEY(`userId`, `organizationId`)
);
