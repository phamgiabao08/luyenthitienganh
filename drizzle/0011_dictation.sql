CREATE TABLE "dictation_results" (
	"user_id" text NOT NULL,
	"key" text NOT NULL,
	"level" text NOT NULL,
	"best" smallint NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "dictation_results_user_id_key_level_pk" PRIMARY KEY("user_id","key","level")
);
--> statement-breakpoint
ALTER TABLE "dictation_results" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "dictation_results" ADD CONSTRAINT "dictation_results_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;