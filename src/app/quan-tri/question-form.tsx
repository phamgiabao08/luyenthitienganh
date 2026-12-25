"use client";

import Link from "next/link";
import { startTransition, useActionState, useState } from "react";
import type { Question } from "@/db/schema";
import type { FieldErrors } from "@/lib/question-input";
import { DIFFICULTY_LABEL, hasPicture, isAudioOnly, isSpeaking, PART_IDS, PARTS, type PartId, STATUS_LABEL, STATUSES } from "@/lib/taxonomy";
import { saveQuestion } from "./actions";

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? <p id={id} className="mt-1.5 text-sm font-medium text-danger">{message}</p> : null;
}

export function QuestionForm({ question: q }: { question?: Question }) {
  const [state, action, pending] = useActionState(saveQuestion.bind(null, q?.id ?? null), null);
  const [partId, setPartId] = useState<PartId>(q?.part ?? "reading_5");
  const part = PARTS[partId];
  const errors: FieldErrors = state?.errors ?? {};
  const invalid = (name: keyof FieldErrors) =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};

  return (
    <form className="max-w-2xl space-y-6"
      onSubmit={(e) => {
        // Tự gửi để React không xóa nội dung đang soạn khi có lỗi.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="part">Dạng bài</label>
          <select className="field" id="part" name="part" value={partId}
            onChange={(e) => setPartId(e.target.value as PartId)}>
            {PART_IDS.filter((id) => (q ? id === q.part : !PARTS[id].grouped)).map((id) => <option key={id} value={id}>{PARTS[id].skill} {PARTS[id].name}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="difficulty">Độ khó</label>
          <select className="field" id="difficulty" name="difficulty" defaultValue={q?.difficulty ?? 2}>
            {Object.entries(DIFFICULTY_LABEL).map(([v, label]) => <option key={v} value={v}>{label}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="status">Trạng thái</label>
          <select className="field" id="status" name="status" defaultValue={q?.status ?? "draft"}>
            {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="label" htmlFor="prompt">{part.promptLabel}</label>
        <textarea className="field" id="prompt" name="prompt" rows={["writing_email", "speaking_information"].includes(partId) ? 12 : 4}
          defaultValue={q?.prompt} {...invalid("prompt")} />
        <p className="mt-1.5 text-sm text-muted">{part.promptHint}</p>
        <FieldError id="prompt-error" message={errors.prompt} />
      </div>

      {(isAudioOnly(partId) || isSpeaking(partId)) && (
        <div>
          <label className="label" htmlFor="audioUrl">{isAudioOnly(partId) ? "Địa chỉ file audio" : "Địa chỉ audio đọc bài mẫu (không bắt buộc)"}</label>
          <input className="field" id="audioUrl" name="audioUrl" inputMode="url" placeholder="https://…"
            defaultValue={q?.audioUrl ?? ""} {...invalid("audioUrl")} />
          <FieldError id="audioUrl-error" message={errors.audioUrl} />
        </div>
      )}
      {hasPicture(partId) && (
        <div>
          <label className="label" htmlFor="imageUrl">Địa chỉ ảnh</label>
          <input className="field" id="imageUrl" name="imageUrl" inputMode="url" placeholder="https://…"
            defaultValue={q?.imageUrl ?? ""} {...invalid("imageUrl")} />
          <FieldError id="imageUrl-error" message={errors.imageUrl} />
        </div>
      )}

      {part.optionCount > 0 ? (
        <fieldset>
          <legend className="label">Đáp án (chọn nút tròn ở đáp án đúng)</legend>
          <div className="space-y-2">
            {Array.from({ length: part.optionCount }, (_, i) => (
              <div key={i} className="flex items-center gap-2">
                <label className="flex min-h-11 shrink-0 items-center gap-2 pr-1 font-semibold">
                  <input type="radio" name="correctIndex" value={i} defaultChecked={q?.correctIndex === i}
                    className="size-5 accent-brand" aria-label={`${"ABCD"[i]} là đáp án đúng`} />
                  {"ABCD"[i]}
                </label>
                <input className="field" name="options" defaultValue={q?.options[i]} aria-label={`Đáp án ${"ABCD"[i]}`} />
              </div>
            ))}
          </div>
          <FieldError id="options-error" message={errors.options} />
          <FieldError id="correctIndex-error" message={errors.correctIndex} />
        </fieldset>
      ) : (
        <div className="space-y-6">
          {part.questionCount && (
            <fieldset>
              <legend className="label">Câu hỏi được đọc lên</legend>
              <div className="space-y-2">{Array.from({ length: part.questionCount }, (_, i) => <input key={i} className="field" name="options" defaultValue={q?.options[i]} aria-label={`Câu hỏi ${i + 1}`} />)}</div>
              <p className="mt-1.5 text-sm text-muted">Audio câu hỏi đặt cạnh audio bài mẫu, thêm -q1, -q2, -q3 vào tên file. Không có audio thì câu hỏi hiện bằng chữ.</p>
              <FieldError id="options-error" message={errors.options} />
            </fieldset>
          )}
          <div>
          <label className="label" htmlFor="sampleAnswer">Bài mẫu{part.questionCount ? " (các câu trả lời cách nhau một dòng trống)" : ""}</label>
          <textarea className="field" id="sampleAnswer" name="sampleAnswer" rows={8}
            defaultValue={q?.sampleAnswer ?? ""} {...invalid("sampleAnswer")} />
          <FieldError id="sampleAnswer-error" message={errors.sampleAnswer} />
          </div>
        </div>
      )}

      <div>
        <label className="label" htmlFor="explanation">
          {part.optionCount ? "Giải thích bằng tiếng Việt" : "Gợi ý làm bài (không bắt buộc)"}
        </label>
        <textarea className="field" id="explanation" name="explanation" rows={3}
          defaultValue={q?.explanation ?? ""} {...invalid("explanation")} />
        <FieldError id="explanation-error" message={errors.explanation} />
      </div>

      <fieldset key={partId}>
        <legend className="label">Nhãn</legend>
        <div className="grid gap-x-4 sm:grid-cols-2">
          {Object.entries(part.tags).map(([tag, label]) => (
            <label key={tag} className="flex min-h-11 items-center gap-2.5">
              <input type="checkbox" name="tags" value={tag} defaultChecked={q?.tags.includes(tag)}
                className="size-5 accent-brand" />
              {label}
            </label>
          ))}
        </div>
        <FieldError id="tags-error" message={errors.tags} />
      </fieldset>

      <div>
        <label className="label" htmlFor="sourceNote">Nguồn và bản quyền</label>
        <input className="field" id="sourceNote" name="sourceNote" placeholder="Ví dụ: tự soạn; ảnh tự chụp"
          defaultValue={q?.sourceNote} {...invalid("sourceNote")} />
        <FieldError id="sourceNote-error" message={errors.sourceNote} />
      </div>

      {state && <p role="alert" className="font-medium text-danger">{state.message}</p>}
      <div className="flex gap-3">
        <button className="btn" disabled={pending}>{pending ? "Đang lưu…" : "Lưu câu hỏi"}</button>
        <Link href="/quan-tri" className="btn-quiet">Quay lại</Link>
      </div>
    </form>
  );
}
