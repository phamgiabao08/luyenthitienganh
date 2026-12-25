-- Chuyển tiến độ hộp Leitner cũ sang lịch FSRS của kỹ năng "nhớ nghĩa". Độ bền trí nhớ lấy bằng khoảng nghỉ của hộp.
INSERT INTO "vocab_skills" ("user_id", "word_id", "skill", "card", "stability", "due_at")
SELECT c."user_id", c."word_id", 'meaning',
  jsonb_build_object('due', to_char(c."due_at" at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'), 'stability', d."days", 'difficulty', 5,
    'elapsed_days', 0, 'scheduled_days', d."days", 'learning_steps', 0, 'reps', c."box" + 1, 'lapses', 0, 'state', 2,
    'last_review', to_char(c."updated_at" at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')),
  d."days", c."due_at"
FROM "vocab_cards" c
CROSS JOIN LATERAL (SELECT (ARRAY[1, 1, 3, 7, 14, 30, 60])[c."box" + 1] AS "days") d
ON CONFLICT DO NOTHING;--> statement-breakpoint
DROP TABLE "vocab_cards" CASCADE;