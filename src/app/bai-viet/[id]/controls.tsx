"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { retryGrading, sendRating } from "@/app/viet-bai/actions";

const POLL_MS = 4000;

export function Waiting() {
  const router = useRouter();
  useEffect(() => {
    const timer = setInterval(() => router.refresh(), POLL_MS);
    return () => clearInterval(timer);
  }, [router]);
  return (
    <p role="status" className="my-4 text-muted">
      Thường mất chưa đến một phút. Trang sẽ tự hiện kết quả. Bạn có thể rời trang và xem lại ở mục Của tôi.
    </p>
  );
}

export function RetryButton({ id }: { id: string }) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  return (
    <>
      <button type="button" className="btn" disabled={pending}
        onClick={() => startTransition(async () => {
          try {
            setError((await retryGrading(id))?.error ?? "");
          } catch {
            setError("Chưa gửi được. Hãy kiểm tra mạng rồi thử lại.");
          }
        })}>
        {pending ? "Đang gửi…" : "Chấm lại"}
      </button>
      <p role="alert" className="mt-2 text-danger">{error}</p>
    </>
  );
}

export function Rating({ id, value }: { id: string; value: boolean | null }) {
  const [pending, startTransition] = useTransition();
  return (
    <div role="group" aria-label="Phản hồi này có hữu ích không?" className="mt-10 flex flex-wrap items-center gap-3 rounded-lg bg-wash px-4 py-3">
      <span className="font-medium">Phản hồi này có hữu ích không?</span>
      {[true, false].map((helpful) => (
        <button key={String(helpful)} type="button" aria-pressed={value === helpful} disabled={pending}
          className="btn-quiet aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand"
          onClick={() => startTransition(() => sendRating(id, helpful))}>
          {helpful ? "Có" : "Không"}
        </button>
      ))}
    </div>
  );
}
