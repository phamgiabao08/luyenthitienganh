CREATE TABLE "grading_usage" (
	"day" date NOT NULL,
	"skill" text NOT NULL,
	"runs" integer NOT NULL,
	CONSTRAINT "grading_usage_day_skill_pk" PRIMARY KEY("day","skill")
);
--> statement-breakpoint
ALTER TABLE "grading_usage" ENABLE ROW LEVEL SECURITY;