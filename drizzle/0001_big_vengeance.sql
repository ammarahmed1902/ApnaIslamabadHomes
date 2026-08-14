CREATE TABLE `submission_uploads` (
	`object_key` text PRIMARY KEY NOT NULL,
	`original_name` text NOT NULL,
	`content_type` text NOT NULL,
	`byte_size` integer NOT NULL,
	`claimed_submission_id` text,
	`expires_at` integer NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`claimed_submission_id`) REFERENCES `property_submissions`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_submission_uploads_claimed_submission_id` ON `submission_uploads` (`claimed_submission_id`);--> statement-breakpoint
CREATE INDEX `idx_submission_uploads_expires_at` ON `submission_uploads` (`expires_at`);--> statement-breakpoint
ALTER TABLE `contact_submissions` ADD `property_id` text REFERENCES properties(id);