import Link from "next/link";
import { startAttempt } from "@/app/lam-bai/actions";
import { StartButton } from "@/components/start-button";
import { GUEST_SIZE, SIZES } from "@/lib/attempt-input";
import { availableTags } from "@/lib/attempts";
import { getUser } from "@/lib/session";
import { type PartId, PARTS, tagLabel } from "@/lib/taxonomy";

export async function StartForm({ part, total }: { part: PartId; total: number }) {
  const [user, tags] = await Promise.all([getUser(), PARTS[part].grouped ? [] : availableTags(part)]);
  return (
    <form action={startAttempt} className="mt-8 max-w-md space-y-5 rounded-xl border border-line bg-paper p-5 sm:p-6">
      <input type="hidden" name="part" value={part} />
      <input type="hidden" name="mode" value="practice" />
      {tags.length > 0 && <div>
        <label className="label" htmlFor="tag">Nội dung</label>
        <select className="field" id="tag" name="tag" defaultValue="">
          <option value="">Tất cả ({total} câu)</option>
          {tags.map((t) => ({ ...t, label: tagLabel(part, t.tag) }))
            .sort((a, b) => a.label.localeCompare(b.label, "vi"))
            .map((t) => <option key={t.tag} value={t.tag}>{t.label} ({t.n} câu)</option>)}
        </select>
      </div>}
      {user && (
        <div>
          <label className="label" htmlFor="size">Số câu tối đa</label>
          <select className="field" id="size" name="size" defaultValue={SIZES[1]}>
            {SIZES.map((n) => <option key={n} value={n}>{n} câu</option>)}
          </select>
        </div>
      )}
      <StartButton cta>Bắt đầu làm bài</StartButton>
      {!user && (
        <p className="text-sm text-muted">
          Làm thử {GUEST_SIZE} câu, không cần tài khoản.{" "}
          <Link href="/dang-nhap" className="text-brand underline underline-offset-4">Đăng nhập</Link> để làm bài dài hơn và lưu kết quả.
        </p>
      )}
    </form>
  );
}
