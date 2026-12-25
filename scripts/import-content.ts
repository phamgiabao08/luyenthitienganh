import { and, eq, isNull } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { questionGroups, questions } from "../src/db/schema";
import type { Status } from "../src/lib/taxonomy";
import { groups, questions as bank } from "./bank";
import { sourceNote } from "./bank/base";

/**
 * Nạp câu hỏi có sẵn trong mã nguồn. Chạy lại bao nhiêu lần cũng được: câu đã có thì giữ nguyên,
 * kể cả khi quản trị viên đã sửa. `ceiling` là "draft" thì mọi câu mới đều vào dạng bản nháp để duyệt.
 */
export async function importContent(db: PgDatabase<PgQueryResultHKT>, ceiling: Extract<Status, "draft" | "published">) {
  return db.transaction(async (tx) => {
    let added = 0;
    for (const { key, ...question } of bank) {
      // Câu nạp từ phiên bản cũ chưa có mã: nhận lại theo nội dung thay vì tạo bản trùng.
      await tx.update(questions).set({ key }).where(and(isNull(questions.key), eq(questions.prompt, question.prompt)));
      const rows = await tx.insert(questions)
        .values({ ...question, key, status: ceiling === "draft" ? "draft" : question.status })
        .onConflictDoNothing({ target: questions.key }).returning({ id: questions.id });
      added += rows.length;
    }
    for (const { key, part, passage, graphic, audio, questions: items } of groups) {
      const [group] = await tx.insert(questionGroups)
        .values({ key, part, passage, graphic, audioUrl: audio ? `/audio/${audio}.mp3` : null })
        .onConflictDoNothing({ target: questionGroups.key }).returning({ id: questionGroups.id });
      if (!group) continue;
      await tx.insert(questions).values(items.map((q, position) => ({
        key: `${key}-${position + 1}`, groupId: group.id, position, part, status: ceiling,
        prompt: q.prompt, options: q.options, correctIndex: q.answer, explanation: q.why,
        tags: [q.tag], difficulty: q.difficulty ?? 2,
        sourceNote: audio ? `${sourceNote}. Audio: giọng máy Kokoro (Apache 2.0)` : sourceNote,
      })));
      added += items.length;
    }
    return added;
  });
}
