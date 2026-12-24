CREATE TABLE `inquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`services` text NOT NULL,
	`budget` text NOT NULL,
	`timing` text NOT NULL,
	`place` text NOT NULL,
	`name` text NOT NULL,
	`phone` text NOT NULL,
	`email` text NOT NULL,
	`note` text NOT NULL,
	`work_id` text,
	`work_title` text,
	`photos` text NOT NULL,
	`status` text NOT NULL,
	`consented_at` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `inquiries_status_idx` ON `inquiries` (`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `inquiries_created_idx` ON `inquiries` (`created_at`);--> statement-breakpoint
CREATE INDEX `inquiries_phone_idx` ON `inquiries` (`phone`,`created_at`);--> statement-breakpoint
CREATE TABLE `site_profile` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`phone` text NOT NULL,
	`instagram` text NOT NULL,
	`area` text NOT NULL,
	`owner` text NOT NULL,
	`business_number` text NOT NULL,
	`address` text NOT NULL,
	`page` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `works` (
	`id` text PRIMARY KEY NOT NULL,
	`position` integer NOT NULL,
	`title` text NOT NULL,
	`field` text NOT NULL,
	`summary` text NOT NULL,
	`photos` text NOT NULL,
	`published` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE INDEX `works_public_idx` ON `works` (`published`,`deleted_at`,`position`,`id`);--> statement-breakpoint
CREATE INDEX `works_position_idx` ON `works` (`deleted_at`,`position`,`id`);--> statement-breakpoint
CREATE TABLE `admin_auth__account` (
	`id` text PRIMARY KEY NOT NULL,
	`accountId` text NOT NULL,
	`providerId` text NOT NULL,
	`userId` text NOT NULL,
	`accessToken` text,
	`refreshToken` text,
	`idToken` text,
	`accessTokenExpiresAt` integer,
	`refreshTokenExpiresAt` integer,
	`scope` text,
	`password` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	FOREIGN KEY (`userId`) REFERENCES `admin_auth__user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `admin_auth_account_user_idx` ON `admin_auth__account` (`userId`);--> statement-breakpoint
CREATE UNIQUE INDEX `admin_auth_account_provider_uq` ON `admin_auth__account` (`providerId`,`accountId`);--> statement-breakpoint
CREATE TABLE `admin_auth__session` (
	`id` text PRIMARY KEY NOT NULL,
	`expiresAt` integer NOT NULL,
	`token` text NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`ipAddress` text,
	`userAgent` text,
	`userId` text NOT NULL,
	`impersonatedBy` text,
	FOREIGN KEY (`userId`) REFERENCES `admin_auth__user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `admin_auth__session_token_unique` ON `admin_auth__session` (`token`);--> statement-breakpoint
CREATE INDEX `admin_auth_session_user_idx` ON `admin_auth__session` (`userId`);--> statement-breakpoint
CREATE INDEX `admin_auth_session_expiry_idx` ON `admin_auth__session` (`expiresAt`);--> statement-breakpoint
CREATE TABLE `admin_auth__user` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text,
	`email` text NOT NULL,
	`emailVerified` integer NOT NULL,
	`image` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`role` text,
	`banned` integer DEFAULT false,
	`banReason` text,
	`banExpires` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `admin_auth__user_email_unique` ON `admin_auth__user` (`email`);--> statement-breakpoint
CREATE INDEX `admin_auth_user_created_idx` ON `admin_auth__user` (`createdAt`);--> statement-breakpoint
CREATE TABLE `admin_auth__verification` (
	`id` text PRIMARY KEY NOT NULL,
	`identifier` text NOT NULL,
	`value` text NOT NULL,
	`expiresAt` integer NOT NULL,
	`createdAt` integer,
	`updatedAt` integer
);
--> statement-breakpoint
CREATE INDEX `admin_auth_verification_identifier_idx` ON `admin_auth__verification` (`identifier`);