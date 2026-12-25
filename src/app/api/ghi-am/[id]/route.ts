import { after } from "next/server";
import { z } from "zod";
import { getUser } from "@/lib/session";
import { MAX_AUDIO_BYTES, MIN_SECONDS } from "@/lib/speaking-rubric";
import { createRecording, DAILY_LIMIT, getRecording, gradeSubmission, gradingReady } from "@/lib/submissions";
import { wavSeconds } from "@/lib/wav";

/** Việc chấm chạy nền trong thời hạn này (giây). */
export const maxDuration = 300;

const fail = (status: number, error: string) => Response.json({ error }, { status });

/** Đọc tối đa `max` byte, để không ai bắt máy chủ giữ file khổng lồ trong bộ nhớ. */
async function readLimited(request: Request, max: number) {
  if (Number(request.headers.get("content-length") ?? 0) > max || !request.body) return null;
  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = request.body.getReader();
  for (let part = await reader.read(); !part.done; part = await reader.read()) {
    size += part.value.byteLength;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    chunks.push(part.value);
  }
  return new Uint8Array(Buffer.concat(chunks));
}

/** Giây bắt đầu của từng câu trả lời, tăng dần từ 0. Không gửi thì là null, gửi sai thì undefined. */
function parseMarks(value: string | null, seconds: number) {
  if (value === null) return null;
  const marks = value.split(",").map(Number);
  const ok = marks.length <= 5 && marks[0] === 0 && marks.every((m, i) => Number.isFinite(m) && m <= seconds && (i === 0 || m >= marks[i - 1]));
  return ok ? marks : undefined;
}

/** Nộp bài nói cho đề [id]. */
export async function POST(request: Request, { params }: RouteContext<"/api/ghi-am/[id]">) {
  const user = await getUser();
  if (!user) return fail(401, "Bạn đã đăng xuất. Hãy đăng nhập lại ở tab khác rồi nộp lại, bài ghi âm vẫn còn ở đây.");
  const { id } = await params;
  // Cookie đăng nhập không được gửi kèm từ website khác, nhưng vẫn chặn kiểu nội dung của form thường.
  if (request.headers.get("content-type") !== "audio/wav" || !z.uuid().safeParse(id).success) return fail(400, "Yêu cầu không hợp lệ.");
  const audio = await readLimited(request, MAX_AUDIO_BYTES);
  const seconds = audio && wavSeconds(audio);
  if (!audio || !seconds) return fail(400, "File ghi âm không hợp lệ. Hãy thu lại.");
  if (seconds < MIN_SECONDS) return fail(400, "Bài nói quá ngắn. Hãy thu lại và nói lâu hơn.");
  const marks = parseMarks(request.headers.get("x-moc"), seconds);
  if (marks === undefined) return fail(400, "File ghi âm không hợp lệ. Hãy thu lại.");
  if (!gradingReady("speaking")) return fail(503, "Phần chấm bằng AI chưa được bật.");
  const result = await createRecording(user.id, id, audio, marks);
  if ("refused" in result) {
    return result.refused === "missing" ? fail(404, "Không tìm thấy đề này. Hãy chọn đề khác.")
      : fail(429, result.refused === "limit"
        ? `Bạn đã dùng hết ${DAILY_LIMIT.speaking} lượt chấm nói hôm nay. Lượt mới có vào ngày mai.`
        : "Hôm nay website đã hết lượt chấm nói. Hãy quay lại vào ngày mai.");
  }
  after(() => gradeSubmission(result.id));
  return Response.json({ id: result.id });
}

/** Nghe lại bài nói [id]. Chỉ chủ bài nghe được. Hỗ trợ Range vì Safari bắt buộc. */
export async function GET(request: Request, { params }: RouteContext<"/api/ghi-am/[id]">) {
  const user = await getUser();
  const audio = user && await getRecording((await params).id, user.id);
  if (!audio) return new Response(null, { status: 404 });
  const headers = { "content-type": "audio/wav", "accept-ranges": "bytes", "cache-control": "private, no-store" };
  const range = request.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/);
  if (!range || (!range[1] && !range[2])) return new Response(new Uint8Array(audio), { headers });
  const last = audio.length - 1;
  const start = range[1] ? Number(range[1]) : Math.max(0, audio.length - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), last) : last;
  if (start > end) return new Response(null, { status: 416, headers: { "content-range": `bytes */${audio.length}` } });
  return new Response(new Uint8Array(audio.subarray(start, end + 1)), {
    status: 206, headers: { ...headers, "content-range": `bytes ${start}-${end}/${audio.length}` },
  });
}
