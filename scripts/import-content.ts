import { and, eq, inArray, isNotNull, isNull, sql } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { questionGroups, questions } from "../src/db/schema";
import type { Status } from "../src/lib/taxonomy";
import { groups, questionKey, questions as bank } from "./bank";
import { ADDED_GRAPHICS, RENEWED } from "./bank/exam-mix";
import { sourceNote } from "./bank/base";
import { REVISED_OPTIONS, REVISED_PASSAGES, REVISED_PROMPTS, REVISED_WHY } from "./bank/revisions";
import { trapsFor } from "./bank/traps";

type Tx = Parameters<Parameters<PgDatabase<PgQueryResultHKT>["transaction"]>[0]>[0];

/**
 * Nạp câu hỏi có sẵn trong mã nguồn. Chạy lại bao nhiêu lần cũng được: câu đã có thì giữ nguyên,
 * kể cả khi quản trị viên đã sửa. `ceiling` là "draft" thì mọi câu mới đều vào dạng bản nháp để duyệt.
 */
export async function importContent(db: PgDatabase<PgQueryResultHKT>, ceiling: Extract<Status, "draft" | "published">) {
  return db.transaction(async (tx) => {
    // Gộp thành vài lệnh lớn: máy dựng website có thể ở rất xa database.
    const known = new Set((await tx.select({ key: questions.key }).from(questions).where(isNotNull(questions.key))).map((r) => r.key));
    const fresh = bank.filter((q) => !known.has(q.key));
    const [unkeyed] = await tx.select({ id: questions.id }).from(questions).where(isNull(questions.key)).limit(1);
    if (unkeyed) {
      // Câu nạp từ phiên bản cũ chưa có mã: nhận lại theo nội dung thay vì tạo bản trùng.
      for (const { key, prompt } of fresh) {
        await tx.update(questions).set({ key }).where(and(isNull(questions.key), eq(questions.prompt, prompt)));
      }
    }
    let added = 0;
    if (fresh.length) {
      const rows = await tx.insert(questions)
        .values(fresh.map((q) => ({ ...q, traps: trapsFor({ ...q, options: q.options ?? [], correctIndex: q.correctIndex ?? null }), status: ceiling === "draft" ? "draft" as const : q.status })))
        .onConflictDoNothing({ target: questions.key }).returning({ id: questions.id });
      added += rows.length;
    }
    const newGroups = await tx.insert(questionGroups)
      .values(groups.map(({ key, part, passage, graphic, audio }) => ({ key, part, passage, graphic, audioUrl: audio ? `/audio/${audio}.mp3` : null })))
      .onConflictDoNothing({ target: questionGroups.key }).returning({ id: questionGroups.id, key: questionGroups.key });
    const items = newGroups.flatMap(({ id: groupId, key }) => {
      const { part, audio, passage, questions: own } = groups.find((g) => g.key === key)!;
      return own.map((q, position) => ({
        key: questionKey(key!, position), groupId, position, part, status: ceiling,
        prompt: q.prompt, options: q.options, correctIndex: q.answer, explanation: q.why,
        tags: [q.tag], traps: trapsFor({ key: questionKey(key!, position), part, prompt: q.prompt, options: q.options, correctIndex: q.answer, tag: q.tag, passage }), difficulty: q.difficulty ?? 2,
        sourceNote: audio ? `${sourceNote}. Audio: giọng máy Kokoro (Apache 2.0)` : sourceNote,
      }));
    });
    if (items.length) await tx.insert(questions).values(items);
    const renewed = await renewQuestions(tx);
    await reviseOptions(tx);
    await labelOldQuestions(tx);
    return added + items.length + renewed;
  });
}

/** Thêm câu thay thế vào bài đã nạp từ trước và ẩn câu cũ. Bài đã làm vẫn giữ câu cũ nên điểm không đổi. Xem bank/exam-mix.ts. */
async function renewQuestions(tx: Tx) {
  const old = await tx.select({ key: questions.key, groupId: questions.groupId, position: questions.position, status: questions.status })
    .from(questions).where(inArray(questions.key, Object.keys(RENEWED)));
  const done = new Set((await tx.select({ key: questions.key }).from(questions).where(inArray(questions.key, Object.keys(RENEWED).map((key) => `${key}b`)))).map((r) => r.key));
  const missing = old.filter((o) => !done.has(`${o.key}b`));
  if (missing.length) {
    await tx.insert(questions).values(missing.map((o) => {
      const { prompt, options, answer, tag, why, difficulty } = RENEWED[o.key!];
      const { part, passage, audio } = groups.find((g) => o.key!.startsWith(`${g.key}-`))!;
      const key = `${o.key}b`;
      return {
        key, groupId: o.groupId, position: o.position, part, status: o.status, prompt, options, correctIndex: answer, explanation: why, tags: [tag], difficulty,
        traps: trapsFor({ key, part, prompt, options, correctIndex: answer, tag, passage }),
        sourceNote: audio ? `${sourceNote}. Audio: giọng máy Kokoro (Apache 2.0)` : sourceNote,
      };
    }));
    await tx.update(questions).set({ status: "hidden" }).where(inArray(questions.key, missing.map((o) => o.key!)));
  }
  for (const [key, graphic] of Object.entries(ADDED_GRAPHICS)) {
    await tx.update(questionGroups).set({ graphic }).where(and(eq(questionGroups.key, key), isNull(questionGroups.graphic)));
  }
  return missing.length;
}

/** Thay những chỗ đã viết lại, chỉ ở các câu và bài đọc còn đúng bản cũ. Xem bank/revisions.ts. */
async function reviseOptions(tx: Pick<PgDatabase<PgQueryResultHKT>, "execute">) {
  const all = [
    ...bank.map((q) => ({ ...q, options: q.options ?? [], correctIndex: q.correctIndex ?? null, tag: undefined, passage: undefined })),
    ...groups.flatMap((g) => g.questions.map((q, i) => ({
      key: questionKey(g.key, i), part: g.part, prompt: q.prompt, options: q.options, correctIndex: q.answer, explanation: q.why, tag: q.tag, passage: g.passage,
    }))),
  ];
  const changes = all.filter((q) => REVISED_OPTIONS[q.key]).map((q) => ({
    key: q.key, before: REVISED_OPTIONS[q.key], after: q.options, traps: trapsFor(q),
    old_prompt: REVISED_PROMPTS[q.key] ?? q.prompt, prompt: q.prompt,
  }));
  await tx.execute(sql`
    update questions q set updated_at = now(),
      options = array(select jsonb_array_elements_text(d.after)), traps = array(select jsonb_array_elements_text(d.traps)), prompt = d.prompt
    from jsonb_to_recordset(${JSON.stringify(changes)}::jsonb) as d(key text, before jsonb, after jsonb, traps jsonb, old_prompt text, prompt text)
    where q.key = d.key and to_jsonb(q.options) = d.before and q.prompt = d.old_prompt`);
  const reasons = all.filter((q) => REVISED_WHY[q.key]).map((q) => ({ key: q.key, before: REVISED_WHY[q.key], after: q.explanation }));
  await tx.execute(sql`
    update questions q set updated_at = now(), explanation = d.after
    from jsonb_to_recordset(${JSON.stringify(reasons)}::jsonb) as d(key text, before text, after text)
    where q.key = d.key and q.explanation = d.before`);
  const passages = groups.filter((g) => REVISED_PASSAGES[g.key]).map((g) => {
    const [old, now] = REVISED_PASSAGES[g.key];
    return { key: g.key, before: g.passage.replace(now, () => old), after: g.passage };
  });
  await tx.execute(sql`
    update question_groups g set passage = d.after
    from jsonb_to_recordset(${JSON.stringify(passages)}::jsonb) as d(key text, before text, after text)
    where g.key = d.key and g.passage = d.before`);
}

/** Gắn nhãn bẫy cho câu đã nạp từ trước. Bỏ qua câu mà quản trị viên đã sửa lựa chọn, vì nhãn sẽ lệch. */
async function labelOldQuestions(tx: Pick<PgDatabase<PgQueryResultHKT>, "execute">) {
  const labels = [
    ...bank.map((q) => ({ key: q.key, options: q.options ?? [], traps: trapsFor({ ...q, options: q.options ?? [], correctIndex: q.correctIndex ?? null }) })),
    ...groups.flatMap((g) => g.questions.map((q, i) => ({
      key: questionKey(g.key, i), options: q.options,
      traps: trapsFor({ key: questionKey(g.key, i), part: g.part, prompt: q.prompt, options: q.options, correctIndex: q.answer, tag: q.tag, passage: g.passage }),
    }))),
  ].filter((l) => l.traps.length);
  await tx.execute(sql`
    update questions q set traps = array(select jsonb_array_elements_text(d.traps))
    from jsonb_to_recordset(${JSON.stringify(labels)}::jsonb) as d(key text, options jsonb, traps jsonb)
    where q.key = d.key and cardinality(q.traps) = 0 and to_jsonb(q.options) = d.options`);
}
