import {
  bigint, boolean, customType, date, index, integer, jsonb, pgEnum, pgTable, primaryKey, real, smallint, text, timestamp, uuid,
} from "drizzle-orm/pg-core";
import type { StoredCard } from "../lib/memory";
import type { SpeakingFeedback } from "../lib/speaking-prompt";
import type { SpeechResult } from "../lib/speech-score";
import type { WritingFeedback } from "../lib/writing-prompt";
import { LEVELS } from "../lib/dictation";
import { EXAM_KINDS } from "../lib/exam";
import { PART_IDS, STATUSES } from "../lib/taxonomy";
import { MODES, SKILLS } from "../lib/vocab";

const createdAt = timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = timestamp("updated_at", { withTimezone: true })
  .notNull()
  .defaultNow()
  .$onUpdate(() => new Date());

// ---------- Tài khoản (cấu trúc do Better Auth quy định) ----------

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  role: text("role", { enum: ["learner", "admin"] }).notNull().default("learner"),
  createdAt,
  updatedAt,
}).enableRLS();

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  token: text("token").notNull().unique(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  createdAt,
  updatedAt,
}, (t) => [index("session_user_idx").on(t.userId)]).enableRLS();

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
  scope: text("scope"),
  password: text("password"),
  createdAt,
  updatedAt,
}, (t) => [index("account_user_idx").on(t.userId)]).enableRLS();

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt,
  updatedAt,
}, (t) => [index("verification_identifier_idx").on(t.identifier)]).enableRLS();

export const rateLimit = pgTable("rate_limit", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
}).enableRLS();

// ---------- Người học ----------

export const profiles = pgTable("profiles", {
  userId: text("user_id").primaryKey().references(() => user.id, { onDelete: "cascade" }),
  targetScore: integer("target_score"),
  examDate: date("exam_date", { mode: "string" }),
  /** Số phút học mỗi ngày. */
  minutesPerDay: smallint("minutes_per_day"),
  /** Ngày đặt ngày thi hiện tại, làm mốc chia giai đoạn của lộ trình. */
  planStart: date("plan_start", { mode: "string" }),
  updatedAt,
}).enableRLS();

/** Lịch ôn của từng kỹ năng của từng từ. `wordId` là mã trong src/content/vocabulary.ts. */
export const vocabSkills = pgTable("vocab_skills", {
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  wordId: text("word_id").notNull(),
  skill: text("skill", { enum: SKILLS }).notNull(),
  /** Thẻ của thuật toán FSRS. `stability` và `dueAt` được tách ra để lọc và thống kê. */
  card: jsonb("card").$type<StoredCard>().notNull(),
  stability: real("stability").notNull(),
  dueAt: timestamp("due_at", { withTimezone: true }).notNull(),
}, (t) => [
  primaryKey({ columns: [t.userId, t.wordId, t.skill] }),
  index("vocab_skills_due_idx").on(t.userId, t.dueAt),
]).enableRLS();

/** Mọi câu trả lời về từ vựng, để lập sổ từ sai và thống kê. */
export const vocabAttempts = pgTable("vocab_attempts", {
  id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  wordId: text("word_id").notNull(),
  skill: text("skill", { enum: SKILLS }).notNull(),
  mode: text("mode", { enum: MODES }).notNull(),
  correct: boolean("correct").notNull(),
  typed: text("typed"),
  ms: integer("ms").notNull(),
  createdAt,
}, (t) => [index("vocab_attempts_user_idx").on(t.userId, t.wordId, t.skill, t.createdAt)]).enableRLS();

/** Từ người học đã biết sẵn, không đưa vào phiên học. */
export const vocabSkipped = pgTable("vocab_skipped", {
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  wordId: text("word_id").notNull(),
}, (t) => [primaryKey({ columns: [t.userId, t.wordId] })]).enableRLS();

/** Điểm cao nhất của bài tập cuối mỗi bài ngữ pháp. */
export const lessonProgress = pgTable("lesson_progress", {
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  slug: text("slug").notNull(),
  best: smallint("best").notNull(),
  updatedAt,
}, (t) => [primaryKey({ columns: [t.userId, t.slug] })]).enableRLS();

/** Kết quả cao nhất của mỗi bài chép chính tả, theo từng mức. `key` là mã bài nghe trong ngân hàng. */
export const dictationResults = pgTable("dictation_results", {
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  key: text("key").notNull(),
  level: text("level", { enum: LEVELS }).notNull(),
  /** Phần trăm chữ nghe đúng. */
  best: smallint("best").notNull(),
  updatedAt,
}, (t) => [primaryKey({ columns: [t.userId, t.key, t.level] })]).enableRLS();

// ---------- Ngân hàng câu hỏi ----------

export const partEnum = pgEnum("part", PART_IDS);
export const statusEnum = pgEnum("question_status", STATUSES);

/** Bài đọc hoặc bài nghe dùng chung cho nhiều câu (Part 3, 4, 6, 7). */
export const questionGroups = pgTable("question_groups", {
  id: uuid("id").primaryKey().defaultRandom(),
  /** Mã cố định của bài có sẵn trong mã nguồn, để không nạp trùng. */
  key: text("key").unique(),
  part: partEnum("part").notNull(),
  /** Bài đọc, hoặc lời thoại của bài nghe. */
  passage: text("passage").notNull(),
  /** Bảng biểu in kèm bài nghe; người học nhìn thấy trong lúc làm bài. */
  graphic: text("graphic"),
  audioUrl: text("audio_url"),
  createdAt,
  updatedAt,
}).enableRLS();

export type QuestionGroup = typeof questionGroups.$inferSelect;

export const questions = pgTable("questions", {
  id: uuid("id").primaryKey().defaultRandom(),
  /** Mã cố định của câu có sẵn trong mã nguồn, để không nạp trùng. */
  key: text("key").unique(),
  groupId: uuid("group_id").references(() => questionGroups.id, { onDelete: "cascade" }),
  /** Thứ tự trong nhóm. */
  position: smallint("position").notNull().default(0),
  part: partEnum("part").notNull(),
  status: statusEnum("status").notNull().default("draft"),
  prompt: text("prompt").notNull(),
  /** Rỗng với bài nói và viết. */
  options: text("options").array().notNull().default([]),
  correctIndex: smallint("correct_index"),
  explanation: text("explanation"),
  /** Bài mẫu cho phần nói và viết. */
  sampleAnswer: text("sample_answer"),
  audioUrl: text("audio_url"),
  imageUrl: text("image_url"),
  difficulty: smallint("difficulty").notNull().default(2),
  tags: text("tags").array().notNull().default([]),
  /** Loại bẫy của từng lựa chọn, cùng thứ tự với `options`; chuỗi rỗng ở đáp án đúng. Xem src/lib/traps.ts. */
  traps: text("traps").array().notNull().default([]),
  /** Ai soạn, giấy phép ảnh hoặc audio. Dùng để kiểm tra bản quyền. */
  sourceNote: text("source_note").notNull(),
  createdBy: text("created_by").references(() => user.id, { onDelete: "set null" }),
  createdAt,
  updatedAt,
}, (t) => [
  index("questions_part_status_idx").on(t.part, t.status),
  index("questions_group_idx").on(t.groupId),
]).enableRLS();

// ---------- Bài làm ----------

export const attempts = pgTable("attempts", {
  /** Mã ngẫu nhiên; với khách chưa đăng nhập, biết mã là xem được bài. */
  id: uuid("id").primaryKey().defaultRandom(),
  /** Trống khi khách làm thử. */
  userId: text("user_id").references(() => user.id, { onDelete: "cascade" }),
  /** Trống với bài thi thử, vì gồm nhiều phần. */
  part: partEnum("part"),
  mode: text("mode", { enum: ["practice", "review", "exam"] }).notNull().default("practice"),
  examKind: text("exam_kind", { enum: EXAM_KINDS }),
  /** Số của đề có câu cố định (xem src/lib/exam-sets.ts). Trống khi đề được trộn ngẫu nhiên. */
  examNumber: smallint("exam_number"),
  /** Bài nghe kế tiếp cần phát, để tải lại trang không phải nghe lại từ đầu. */
  listeningCursor: smallint("listening_cursor").notNull().default(0),
  /** Mốc bắt đầu tính giờ phần Reading. */
  readingStartedAt: timestamp("reading_started_at", { withTimezone: true }),
  createdAt,
  submittedAt: timestamp("submitted_at", { withTimezone: true }),
}, (t) => [index("attempts_user_idx").on(t.userId, t.submittedAt)]).enableRLS();

/**
 * Không lưu sẵn đúng/sai: kết quả luôn so với đáp án hiện tại của câu hỏi,
 * nên khi quản trị viên sửa đáp án nhầm thì điểm cũ cũng được sửa theo.
 */
export const attemptItems = pgTable("attempt_items", {
  attemptId: uuid("attempt_id").notNull().references(() => attempts.id, { onDelete: "cascade" }),
  questionId: uuid("question_id").notNull().references(() => questions.id),
  position: smallint("position").notNull(),
  /** Trống nghĩa là bỏ qua. */
  chosenIndex: smallint("chosen_index"),
}, (t) => [
  primaryKey({ columns: [t.attemptId, t.position] }),
  index("attempt_items_question_idx").on(t.questionId),
]).enableRLS();

// ---------- Bài viết và bài nói do AI chấm ----------

const bytea = customType<{ data: Uint8Array; driverData: Buffer }>({
  dataType: () => "bytea",
  toDriver: (value) => Buffer.from(value),
});

export const submissionStatusEnum = pgEnum("submission_status", ["grading", "done", "failed"]);

export const submissions = pgTable("submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  questionId: uuid("question_id").notNull().references(() => questions.id),
  skill: text("skill", { enum: ["writing", "speaking"] }).notNull().default("writing"),
  /** Bài viết, hoặc bản ghi lời nói (trống cho đến khi nhận dạng xong). */
  text: text("text").notNull(),
  status: submissionStatusEnum("status").notNull().default("grading"),
  createdAt,
  /** Lúc bắt đầu lần chấm gần nhất. */
  startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
  /** Số lần đã gọi AI, kể cả lần lỗi. Dùng để chặn chi phí. */
  runs: smallint("runs").notNull().default(1),
  /** Loại nhận xét đi theo `skill`. */
  feedback: jsonb("feedback").$type<WritingFeedback | SpeakingFeedback>(),
  /** Kết quả đo phát âm. Lưu riêng để chấm lại không phải trả tiền nhận dạng lần nữa. */
  speech: jsonb("speech").$type<SpeechResult>(),
  /** Lý do lỗi mà người học tự khắc phục được. */
  problem: text("problem", { enum: ["no_speech"] }),
  /** Mô hình và phiên bản tiêu chí đã chấm, để so sánh khi đổi cách chấm. */
  model: text("model"),
  rubricVersion: text("rubric_version"),
  /** Người học đánh giá phản hồi có hữu ích không. */
  helpful: boolean("helpful"),
}, (t) => [
  index("submissions_user_idx").on(t.userId, t.createdAt),
  index("submissions_started_idx").on(t.startedAt),
]).enableRLS();

/** Số lần gọi AI mỗi ngày. Tách khỏi bài làm để xóa bài hay xóa tài khoản không làm trần chi phí lùi về. */
export const gradingUsage = pgTable("grading_usage", {
  /** Ngày theo giờ Việt Nam. */
  day: date("day", { mode: "string" }).notNull(),
  skill: text("skill", { enum: ["writing", "speaking"] }).notNull(),
  runs: integer("runs").notNull(),
}, (t) => [primaryKey({ columns: [t.day, t.skill] })]).enableRLS();

/** File ghi âm, tách riêng vì lớn và bị xóa sau vài ngày. */
export const recordings = pgTable("recordings", {
  submissionId: uuid("submission_id").primaryKey().references(() => submissions.id, { onDelete: "cascade" }),
  audio: bytea("audio").notNull(),
  /** Giây bắt đầu của từng câu trả lời, khi một bài có nhiều câu. */
  marks: real("marks").array(),
  createdAt,
}, (t) => [index("recordings_created_idx").on(t.createdAt)]).enableRLS();

export type Submission = typeof submissions.$inferSelect;
export type Question = typeof questions.$inferSelect;
