ALTER TYPE "public"."part" ADD VALUE 'speaking_read' BEFORE 'speaking_picture';--> statement-breakpoint
ALTER TYPE "public"."part" ADD VALUE 'speaking_questions' BEFORE 'writing_email';--> statement-breakpoint
ALTER TYPE "public"."part" ADD VALUE 'speaking_information' BEFORE 'writing_email';--> statement-breakpoint
ALTER TYPE "public"."part" ADD VALUE 'speaking_opinion' BEFORE 'writing_email';--> statement-breakpoint
ALTER TYPE "public"."part" ADD VALUE 'writing_sentence' BEFORE 'writing_email';--> statement-breakpoint
ALTER TYPE "public"."part" ADD VALUE 'writing_essay';--> statement-breakpoint
ALTER TABLE "recordings" ADD COLUMN "marks" real[];