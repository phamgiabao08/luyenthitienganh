"use client";

/** Đọc mẫu một từ bất kỳ bằng giọng có sẵn của trình duyệt. */
export function SayButton({ word }: { word: string }) {
  return (
    <button type="button" className="btn-quiet shrink-0" aria-label={`Nghe mẫu từ ${word}`}
      onClick={() => {
        if (!("speechSynthesis" in window)) return;
        const speech = new SpeechSynthesisUtterance(word);
        speech.lang = "en-US";
        speech.rate = 0.85;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
      }}>
      Nghe mẫu
    </button>
  );
}
