CREATE TABLE "recordings" (
	"submission_id" uuid PRIMARY KEY NOT NULL,
	"audio" "bytea" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "recordings" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "skill" text DEFAULT 'writing' NOT NULL;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "speech" jsonb;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "problem" text;--> statement-breakpoint
ALTER TABLE "recordings" ADD CONSTRAINT "recordings_submission_id_submissions_id_fk" FOREIGN KEY ("submission_id") REFERENCES "public"."submissions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "recordings_created_idx" ON "recordings" USING btree ("created_at");