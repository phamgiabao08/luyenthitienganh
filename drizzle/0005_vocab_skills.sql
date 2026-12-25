CREATE TABLE "vocab_attempts" (
	"id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "vocab_attempts_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"user_id" text NOT NULL,
	"word_id" text NOT NULL,
	"skill" text NOT NULL,
	"mode" text NOT NULL,
	"correct" boolean NOT NULL,
	"typed" text,
	"ms" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "vocab_attempts" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "vocab_skills" (
	"user_id" text NOT NULL,
	"word_id" text NOT NULL,
	"skill" text NOT NULL,
	"card" jsonb NOT NULL,
	"stability" real NOT NULL,
	"due_at" timestamp with time zone NOT NULL,
	CONSTRAINT "vocab_skills_user_id_word_id_skill_pk" PRIMARY KEY("user_id","word_id","skill")
);
--> statement-breakpoint
ALTER TABLE "vocab_skills" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "vocab_skipped" (
	"user_id" text NOT NULL,
	"word_id" text NOT NULL,
	CONSTRAINT "vocab_skipped_user_id_word_id_pk" PRIMARY KEY("user_id","word_id")
);
--> statement-breakpoint
ALTER TABLE "vocab_skipped" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "vocab_attempts" ADD CONSTRAINT "vocab_attempts_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vocab_skills" ADD CONSTRAINT "vocab_skills_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vocab_skipped" ADD CONSTRAINT "vocab_skipped_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "vocab_attempts_user_idx" ON "vocab_attempts" USING btree ("user_id","word_id","skill","created_at");--> statement-breakpoint
CREATE INDEX "vocab_skills_due_idx" ON "vocab_skills" USING btree ("user_id","due_at");