"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { reviewWord } from "@/app/nen-tang/actions";
import { SpeakButton } from "@/components/speak-button";
import type { Word } from "@/content/vocabulary";

type Card = Word & { audio: string };

export function Flashcards({ cards, signedIn, topicSlug }: { cards: Card[]; signedIn: boolean; topicSlug?: string }) {
  const router = useRouter();
  const [queue, setQueue] = useState(cards);
  const [forgotten, setForgotten] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [unsaved, setUnsaved] = useState(false);
  const word = useRef<HTMLHeadingElement>(null);
  const card = queue[0];

  function answer(remembered: boolean) {
    // Chỉ lần trả lời đầu mới cho biết có nhớ thật hay không; các lần sau trong cùng lượt là luyện thêm.
    const first = !forgotten.includes(card.id);
    if (first && signedIn) reviewWord(card.id, remembered).catch(() => setUnsaved(true));
    if (first && !remembered) setForgotten([...forgotten, card.id]);
    setQueue(remembered ? queue.slice(1) : [...queue.slice(1), card]);
    setOpen(false);
    word.current?.focus();
  }

  if (!cards.length) {
    return (
      <>
        <p className="my-4 text-muted">Hôm nay không còn từ nào cần học. Hãy quay lại vào ngày mai.</p>
        <Link href="/nen-tang" className="btn">Về trang Nền tảng</Link>
      </>
    );
  }

  if (!card) {
    return (
      <div className="mt-6 rounded-xl bg-wash p-6">
        <h2 className="text-xl font-bold">Xong lượt này</h2>
        <p className="mt-2">
          Bạn nhớ ngay {cards.length - forgotten.length} / {cards.length} từ.
          {signedIn ? " Website sẽ nhắc bạn ôn lại vào lúc phù hợp." : " Đăng nhập để website lưu lại và nhắc bạn ôn đúng lúc."}
        </p>
        {unsaved && <p role="alert" className="mt-2 text-danger">Một số từ chưa lưu được do lỗi mạng, bạn sẽ gặp lại chúng ở lượt sau.</p>}
        {forgotten.length > 0 && (
          <p className="mt-2">Từ cần chú ý: <span lang="en" className="font-semibold">
            {cards.filter((c) => forgotten.includes(c.id)).map((c) => c.word).join(", ")}</span></p>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          {signedIn
            ? <button type="button" className="btn" onClick={() => router.refresh()}>Học tiếp</button>
            : <Link href="/dang-nhap?che-do=dang-ky" className="btn">Tạo tài khoản</Link>}
          <Link href={topicSlug ? `/tu-vung/${topicSlug}` : "/nen-tang"} className="btn-quiet">
            {topicSlug ? "Xem cả chủ đề" : "Về trang Nền tảng"}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <p className="mt-1 text-muted">Còn {queue.length} thẻ. Nhớ lại nghĩa trước, rồi mới mở đáp án.</p>
      <article className="mt-5 flex min-h-80 flex-col rounded-xl border border-line bg-wash p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 ref={word} tabIndex={-1} lang="en" className="text-3xl font-bold outline-none wrap-anywhere">{card.word}</h2>
            <p className="mt-1 text-muted">{card.ipa} <span className="ml-1">{card.pos}</span></p>
          </div>
          <SpeakButton key={card.id} src={card.audio} word={card.word} />
        </div>
        <div aria-live="polite" className="mt-6 flex-1">
          {open && (
            <>
              <p className="text-xl font-semibold">{card.meaning}</p>
              <p lang="en" className="mt-4 text-lg">{card.example}</p>
              <p className="text-muted">{card.translation}</p>
            </>
          )}
        </div>
        {open ? (
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button type="button" className="btn-quiet" onClick={() => answer(false)}>Chưa nhớ</button>
            <button type="button" className="btn" onClick={() => answer(true)}>Đã nhớ</button>
          </div>
        ) : (
          <button type="button" className="btn mt-6" onClick={() => setOpen(true)}>Xem nghĩa</button>
        )}
      </article>
    </>
  );
}
