ALTER TYPE "public"."part" ADD VALUE 'listening_3' BEFORE 'reading_5';--> statement-breakpoint
ALTER TYPE "public"."part" ADD VALUE 'listening_4' BEFORE 'reading_5';--> statement-breakpoint
ALTER TYPE "public"."part" ADD VALUE 'reading_6' BEFORE 'speaking_picture';--> statement-breakpoint
ALTER TYPE "public"."part" ADD VALUE 'reading_7' BEFORE 'speaking_picture';--> statement-breakpoint
CREATE TABLE "lesson_progress" (
	"user_id" text NOT NULL,
	"slug" text NOT NULL,
	"best" smallint NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "lesson_progress_user_id_slug_pk" PRIMARY KEY("user_id","slug")
);
--> statement-breakpoint
ALTER TABLE "lesson_progress" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "question_groups" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"key" text,
	"part" "part" NOT NULL,
	"passage" text NOT NULL,
	"audio_url" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "question_groups_key_unique" UNIQUE("key")
);
--> statement-breakpoint
ALTER TABLE "question_groups" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "vocab_cards" (
	"user_id" text NOT NULL,
	"word_id" text NOT NULL,
	"box" smallint NOT NULL,
	"due_at" timestamp with time zone NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "vocab_cards_user_id_word_id_pk" PRIMARY KEY("user_id","word_id")
);
--> statement-breakpoint
ALTER TABLE "vocab_cards" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "key" text;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "group_id" uuid;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "position" smallint DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "lesson_progress" ADD CONSTRAINT "lesson_progress_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vocab_cards" ADD CONSTRAINT "vocab_cards_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "vocab_due_idx" ON "vocab_cards" USING btree ("user_id","due_at");--> statement-breakpoint
ALTER TABLE "questions" ADD CONSTRAINT "questions_group_id_question_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."question_groups"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "questions_group_idx" ON "questions" USING btree ("group_id");--> statement-breakpoint
ALTER TABLE "questions" ADD CONSTRAINT "questions_key_unique" UNIQUE("key");