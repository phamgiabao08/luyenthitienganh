import { MarkedText } from "@/components/marked-text";
import { PromptText } from "@/components/prompt-text";
import type { SpeakingFeedback } from "@/lib/speaking-prompt";
import { compareSentence } from "@/lib/dictation";
import { SPEAKING_TASKS } from "@/lib/speaking-rubric";
import type { SpeakingPart } from "@/lib/taxonomy";
import type { SpeechResult } from "@/lib/speech-score";
import { SayButton } from "./say-button";

function Meter({ label, value, hint }: { label: string; value: number; hint: string }) {
  return (
    <div>
      <p className="flex justify-between gap-4 font-semibold">{label}<span className="tabular-nums">{value} / 100</span></p>
      <div aria-hidden className="mt-1.5 h-2 rounded-full bg-line"><div className="h-full rounded-full bg-brand" style={{ width: `${value}%` }} /></div>
      <p className="mt-1 text-sm text-muted">{hint}</p>
    </div>
  );
}

/** Bài đọc to: so chữ máy nghe được với đoạn văn. */
function ReadingCheck({ text, transcript }: { text: string; transcript: string }) {
  const words = compareSentence(transcript, text);
  const missed = words.filter((w) => !w.ok).length;
  return (
    <section className="mt-10">
      <h2 className="mb-1 text-xl font-bold">Đối chiếu với đoạn văn</h2>
      <p className="mb-3 text-muted">{missed ? "Chữ gạch chân là chữ máy không nghe ra: có thể bạn bỏ sót hoặc phát âm chưa rõ." : "Máy nghe ra đủ mọi chữ trong đoạn."}</p>
      <p lang="en" className="max-w-prose text-lg leading-loose">
        {words.map((w, i) => <span key={i}><span className={w.ok ? "" : "font-semibold text-danger underline decoration-2 underline-offset-4"}>{w.show}</span> </span>)}
      </p>
    </section>
  );
}

export function SpeakingReport({ part, prompt, questions, feedback: f, speech }: { part: SpeakingPart; prompt: string; questions: string[]; feedback: SpeakingFeedback; speech: SpeechResult }) {
  const { max, criterionMax, criteria } = SPEAKING_TASKS[part];
  const tips = new Map(f.pronunciationTips.map((t) => [t.word.toLowerCase(), t.tip]));
  return (
    <>
      <h1 className="mt-1 text-3xl font-bold">Điểm ước lượng: {f.score} / {max}</h1>
      <p className="mt-3 max-w-prose text-lg">{f.summary}</p>
      <p className="mt-2 text-sm text-muted">Điểm do AI chấm để tham khảo, không phải điểm thi chính thức.</p>

      <section className="mt-10">
        <h2 className="mb-4 text-xl font-bold">Phát âm và nhịp nói</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Meter label="Độ chính xác" value={speech.accuracy} hint="Phát âm rõ từng từ đến mức nào." />
          <Meter label="Độ trôi chảy" value={speech.fluency} hint="Ít ngắt quãng ở chỗ không cần." />
          {speech.prosody !== null && <Meter label="Ngữ điệu" value={speech.prosody} hint="Trọng âm, lên xuống giọng, nhịp." />}
          <div>
            <p className="flex justify-between gap-4 font-semibold">Tốc độ<span className="tabular-nums">{speech.wordsPerMinute} từ / phút</span></p>
            <p className="mt-1 text-sm text-muted">Khoảng 100 đến 150 là dễ nghe.</p>
          </div>
        </div>
        <p className="mt-4 max-w-prose">{f.delivery}</p>
        {speech.weakWords.length > 0 && (
          <>
            <h3 className="mt-6 mb-2 font-bold">Từ nên luyện phát âm</h3>
            <ul className="divide-y divide-line rounded-2xl border border-line bg-paper px-5">
              {speech.weakWords.map(({ word }) => (
                <li key={word} className="flex items-start justify-between gap-4 py-3">
                  <div><p lang="en" className="text-lg font-semibold">{word}</p>{tips.has(word) && <p className="text-muted">{tips.get(word)}</p>}</div>
                  <SayButton word={word} />
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">Nội dung và ngôn ngữ</h2>
        <dl className="divide-y divide-line rounded-2xl border border-line bg-paper px-5">
          {Object.keys(criteria).filter((key) => f.criteria[key]).map((key) => (
            <div key={key} className="py-3">
              <dt className="flex justify-between gap-4 font-semibold">
                {criteria[key]}<span className="tabular-nums">{f.criteria[key].score} / {criterionMax}</span>
              </dt>
              <dd className="mt-1 text-muted">{f.criteria[key].comment}</dd>
            </div>
          ))}
        </dl>
        {f.missedDetails && f.missedDetails.length > 0 && (
          <>
            <h3 className="mt-6 mb-2 font-bold">Bạn có thể nói thêm</h3>
            <ul className="list-disc space-y-1.5 pl-5">{f.missedDetails.map((d, i) => <li key={i}>{d}</li>)}</ul>
          </>
        )}
      </section>

      {f.answers && (
        <section className="mt-10">
          <h2 className="mb-3 text-xl font-bold">Từng câu trả lời</h2>
          <ol className="space-y-4">
            {f.answers.map((a, i) => (
              <li key={i} className="rounded-2xl border border-line bg-paper p-5">
                <p className="flex justify-between gap-4 font-semibold"><span lang="en">{questions[i]}</span><span className="shrink-0 tabular-nums">{a.score} / 3</span></p>
                <p className="mt-2 text-muted">Bạn nói: <span lang="en" className="text-ink">{speech.answers?.[i] || <span lang="vi">máy không nghe được lời nào</span>}</span></p>
                <p className="mt-2">{a.comment}</p>
                <p className="mt-3 rounded-xl bg-wash p-4"><span className="block text-sm font-semibold text-muted">Nói tốt hơn</span><span lang="en">{a.better}</span></p>
              </li>
            ))}
          </ol>
        </section>
      )}
      {part === "speaking_read" ? <ReadingCheck text={prompt} transcript={speech.transcript} /> : <MarkedText title="Máy nghe được bạn nói" text={speech.transcript} errors={f.errors} />}

      <section className="mt-8">
        <h2 className="mb-3 text-xl font-bold">Nên luyện tiếp</h2>
        <ul className="list-disc space-y-1.5 pl-5">{f.nextSteps.map((s, i) => <li key={i}>{s}</li>)}</ul>
      </section>
      {f.improvedVersion && (
        <section className="mt-10 rounded-xl bg-wash p-5 sm:p-6">
          <h2 className="mb-3 text-xl font-bold">Bài của bạn, nói tốt hơn</h2>
          <PromptText text={f.improvedVersion} />
        </section>
      )}
    </>
  );
}
