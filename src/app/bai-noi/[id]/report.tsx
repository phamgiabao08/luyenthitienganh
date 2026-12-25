import { MarkedText } from "@/components/marked-text";
import { PromptText } from "@/components/prompt-text";
import type { SpeakingFeedback } from "@/lib/speaking-prompt";
import { MAX_SPEAKING_SCORE, SPEAKING_CRITERIA } from "@/lib/speaking-rubric";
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

export function SpeakingReport({ feedback: f, speech }: { feedback: SpeakingFeedback; speech: SpeechResult }) {
  const tips = new Map(f.pronunciationTips.map((t) => [t.word.toLowerCase(), t.tip]));
  return (
    <>
      <h1 className="mt-1 text-3xl font-bold">Điểm ước lượng: {f.score} / {MAX_SPEAKING_SCORE}</h1>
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
          {(Object.keys(SPEAKING_CRITERIA) as (keyof typeof SPEAKING_CRITERIA)[]).map((key) => (
            <div key={key} className="py-3">
              <dt className="flex justify-between gap-4 font-semibold">
                {SPEAKING_CRITERIA[key]}<span className="tabular-nums">{f.criteria[key].score} / {MAX_SPEAKING_SCORE}</span>
              </dt>
              <dd className="mt-1 text-muted">{f.criteria[key].comment}</dd>
            </div>
          ))}
        </dl>
        {f.missedDetails.length > 0 && (
          <>
            <h3 className="mt-6 mb-2 font-bold">Bạn có thể nói thêm</h3>
            <ul className="list-disc space-y-1.5 pl-5">{f.missedDetails.map((d, i) => <li key={i}>{d}</li>)}</ul>
          </>
        )}
      </section>

      <MarkedText title="Máy nghe được bạn nói" text={speech.transcript} errors={f.errors} />

      <section className="mt-8">
        <h2 className="mb-3 text-xl font-bold">Nên luyện tiếp</h2>
        <ul className="list-disc space-y-1.5 pl-5">{f.nextSteps.map((s, i) => <li key={i}>{s}</li>)}</ul>
      </section>
      <section className="mt-10 rounded-xl bg-wash p-5 sm:p-6">
        <h2 className="mb-3 text-xl font-bold">Bài của bạn, nói tốt hơn</h2>
        <PromptText text={f.improvedVersion} />
      </section>
    </>
  );
}
