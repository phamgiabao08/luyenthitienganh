ALTER TABLE "attempts" ALTER COLUMN "part" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "attempts" ADD COLUMN "exam_kind" text;--> statement-breakpoint
ALTER TABLE "attempts" ADD COLUMN "listening_cursor" smallint DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "attempts" ADD COLUMN "reading_started_at" timestamp with time zone;