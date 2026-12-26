import { BLUEPRINT, EXAM_INFO, type ExamKind, scoreRange } from "./exam";
import { daysUntil } from "./goal";
import { type PartId, PARTS } from "./taxonomy";

// Lộ trình học theo ngày thi. Không đụng database và mạng: lộ trình không được lưu mà tính lại từ tiến độ thật, nên tự điều chỉnh.

export const MINUTE_CHOICES = [20, 40, 60, 90] as const;
export const DEFAULT_MINUTES = 40;
/** Chưa đặt ngày thi thì tạm tính cho 12 tuần. */
const OPEN_ENDED_DAYS = 84;

export type PhaseId = "foundation" | "practice" | "exam";
export const PHASE_INFO: Record<PhaseId, { label: string; goal: string }> = {
  foundation: { label: "Nền tảng", goal: "Học từ hay gặp và ngữ pháp, làm quen những phần ngắn nhất." },
  practice: { label: "Luyện từng phần", goal: "Luyện phần đang yếu, chép chính tả, mỗi Chủ nhật một Mini Test." },
  exam: { label: "Luyện đề", goal: "Thi thử có bấm giờ và sửa hết lỗi còn lặp lại." },
};
export type Phase = { id: PhaseId; from: string; to: string };

export type PartStat = { right: number; total: number };
export type PlanState = {
  today: string;
  /** Ngày đặt mục tiêu, làm mốc để chia giai đoạn. */
  start: string;
  examDate: string | null;
  target: number | null;
  minutes: number;
  /** Điểm ước lượng ở bài thi thử gần nhất. */
  level: number | null;
  /** Kết quả từng phần tính đến hết hôm qua, để kế hoạch hôm nay không đổi giữa chừng. */
  parts: Partial<Record<PartId, PartStat>>;
  lessonsLeft: { slug: string; title: string; goal: string }[];
  /** Bài ngữ pháp nên xem lại vì đang sai nhiều câu cùng loại. */
  weakLesson: { slug: string; title: string; wrong: number } | null;
  words: { due: number; fresh: number };
  mistakes: number;
  /** Bài chép kế tiếp, chỉ lấy bài đã gặp để không lộ đề. */
  dictation: { key: string; title: string } | null;
  done: { words: number; lesson: { slug: string; title: string; goal: string } | null; parts: PartId[]; dictation: { key: string; title: string } | null; review: boolean; exams: ExamKind[] };
};

export type Task = { id: string; href: string; title: string; reason: string; minutes: number; done: boolean };
export type Day = { date: string; phase: PhaseId; tasks: Task[] };

const DAY = 86_400_000;
export const addDays = (date: string, n: number) => new Date(Date.parse(date) + n * DAY).toISOString().slice(0, 10);
const ordinal = (date: string) => Math.floor(Date.parse(date) / DAY);
const isSunday = (date: string) => new Date(date).getUTCDay() === 0;

export const examDay = (s: Pick<PlanState, "examDate" | "start" | "today">) => (s.examDate && s.examDate >= s.today ? s.examDate : addDays(s.examDate ? s.today : s.start, OPEN_ENDED_DAYS));

/** Chia thời gian từ ngày đặt mục tiêu đến ngày thi. Trình độ càng cao thì phần nền tảng càng ngắn. */
export function phases(s: PlanState): Phase[] {
  const end = examDay(s);
  const start = s.start < end && s.start <= s.today ? s.start : s.today;
  const total = Math.max(1, daysUntil(end, start));
  const exam = Math.min(28, Math.max(Math.min(total, 5), Math.round(total * 0.3)));
  const share = s.level === null || s.level < 350 ? 0.4 : s.level < 600 ? 0.2 : 0;
  const examFrom = addDays(end, -exam);
  let practiceFrom = addDays(start, Math.min(Math.round(total * share), total - exam));
  // Học xong nền tảng sớm thì chuyển sang luyện từng phần luôn.
  if (!s.lessonsLeft.length && s.today < practiceFrom) practiceFrom = s.today;
  const all: Phase[] = [
    { id: "foundation", from: start, to: addDays(practiceFrom, -1) }, { id: "practice", from: practiceFrom, to: addDays(examFrom, -1) }, { id: "exam", from: examFrom, to: addDays(end, -1) },
  ];
  return all.filter((p) => p.from <= p.to);
}

/** Tỷ lệ đúng cần có ở mỗi phần thi để đạt mục tiêu, suy từ đường cong ước lượng điểm. */
export function neededRate(target: number, section: "listening" | "reading") {
  for (let right = 0; right <= 100; right++) {
    const { low, high } = scoreRange(section, right, 100);
    if ((low + high) / 2 >= Math.min(target / 2, 490)) return right / 100;
  }
  return 1;
}

const weight = new Map(BLUEPRINT.full.map((b) => [b.part, b.count]));
/** Phần chưa làm câu nào thì coi như đúng khoảng 4 trên 10, để vẫn được xếp vào lịch. */
const accuracy = (stat: PartStat | undefined) => ((stat?.right ?? 0) + 2) / ((stat?.total ?? 0) + 5);

/** Các phần nên luyện trong một nhóm, phần kéo điểm nhiều nhất trước. */
export function weakParts(s: PlanState, section: "listening" | "reading", phase: PhaseId): PartId[] {
  const need = neededRate(s.target ?? 600, section);
  const ids = BLUEPRINT[section].map((b) => b.part).filter((id) => phase !== "foundation" || ["listening_1", "listening_2", "reading_5"].includes(id));
  const gain = (id: PartId) => Math.max(0.05, need - accuracy(s.parts[id])) * Math.sqrt(weight.get(id)!);
  return ids.sort((a, b) => gain(b) - gain(a));
}

const LONG_PARTS: PartId[] = ["listening_3", "listening_4", "reading_6", "reading_7"];

function partTask(s: PlanState, id: PartId, today: boolean): Task {
  const stat = s.parts[id];
  return {
    id: `part-${id}`, href: `/luyen-tap/${PARTS[id].slug}`, title: `Luyện ${PARTS[id].name}`, minutes: LONG_PARTS.includes(id) ? 15 : 10,
    reason: stat && stat.total >= 10 ? `Gần đây bạn đúng ${Math.round(stat.right / stat.total * 100)}% phần này.` : "Bạn chưa làm nhiều câu phần này.",
    done: today && s.done.parts.includes(id),
  };
}

function examTask(s: PlanState, kind: ExamKind, today: boolean): Task {
  return {
    id: `exam-${kind}`, href: "/thi-thu", title: `Thi thử: ${EXAM_INFO[kind].label}`, minutes: EXAM_INFO[kind].minutes,
    reason: "Bấm giờ như thật. Kết quả sẽ dùng để chỉnh lại lộ trình.", done: today && s.done.exams.some((k) => k === kind || k === "full"),
  };
}

export const WORDS_PER_SESSION = 10;
const WORD_MINUTES = 10;

/** Số từ mới cần học mỗi ngày để hết kho từ nên biết trước ngày thi. Tuần cuối chỉ ôn, không học từ mới. */
export function wordsPerDay(s: PlanState) {
  return Math.ceil(s.words.fresh / Math.max(1, daysUntil(examDay(s), s.today) - 7));
}

function wordTask(s: PlanState, today: boolean, last: boolean): Task | null {
  const { due, fresh } = s.words;
  if (!due && !fresh && !(today && s.done.words)) return null;
  // Tối đa ba lượt và không quá nửa thời gian học.
  const sessions = last ? 1 : Math.max(1, Math.min(3, Math.floor(s.minutes / 2 / WORD_MINUTES), Math.ceil(wordsPerDay(s) / WORDS_PER_SESSION)));
  const reason = today && due ? `${due} từ đến hạn ôn, làm trước khi quên.` : "Vài phút mỗi ngày nhớ lâu hơn học dồn.";
  return { id: "words", href: "/on-tu", title: last ? "Ôn lại từ đã học" : `Học ${sessions * WORDS_PER_SESSION} từ`, minutes: sessions * WORD_MINUTES, reason, done: today && s.done.words >= sessions * WORDS_PER_SESSION };
}

/** Ngày có học ngữ pháp: hai trong ba ngày ở giai đoạn nền tảng, một trong ba ngày khi luyện từng phần. */
const isLessonDay = (date: string, phase: PhaseId) => (phase === "foundation" ? ordinal(date) % 3 !== 2 : phase === "practice" && ordinal(date) % 3 === 1 && !isSunday(date));

/** Việc của một ngày. `offset` là số ngày tính từ hôm nay. */
export function dayPlan(s: PlanState, offset: number): Day {
  const date = addDays(s.today, offset);
  const today = offset === 0;
  const end = examDay(s);
  const left = daysUntil(end, date);
  const stages = phases(s);
  const phaseOn = (d: string) => stages.find((p) => d >= p.from && d <= p.to)?.id ?? "exam";
  const phase = phaseOn(date);
  const n = ordinal(date);
  const lastDays = s.examDate !== null && left <= 1;

  const mistakes: Task | null = s.mistakes || (today && s.done.review)
    ? { id: "mistakes", href: "/so-loi-sai", title: "Sửa câu sai", minutes: 10, reason: s.mistakes ? `Sổ lỗi đang có ${s.mistakes} câu. Làm đúng lại thì câu ra khỏi sổ.` : "Sổ lỗi đã sạch.", done: today && s.done.review }
    : null;
  if (lastDays) return { date, phase, tasks: [wordTask(s, today, true), mistakes].filter((t) => t !== null) };

  // Chủ nhật thi thử; giai đoạn luyện đề có thêm một bài ngắn vào thứ Tư.
  const wednesday = new Date(date).getUTCDay() === 3;
  const exam = isSunday(date) && phase !== "foundation" ? examTask(s, phase === "exam" ? "full" : "mini", today) : wednesday && phase === "exam" ? examTask(s, "mini", today) : null;
  if (exam) return { date, phase, tasks: [exam, ...(exam.minutes < s.minutes ? [mistakes] : [])].filter((t) => t !== null) };

  const sides = n % 2 ? (["reading", "listening"] as const) : (["listening", "reading"] as const);
  const [first, second] = sides.map((side) => {
    const ranked = weakParts(s, side, phase);
    // Luân phiên hai phần yếu nhất, để không ngày nào cũng làm một phần.
    return partTask(s, ranked[Math.floor(n / 2) % Math.min(2, ranked.length)], today);
  });
  const queue = today && s.done.lesson ? [s.done.lesson, ...s.lessonsLeft] : s.lessonsLeft;
  // Người chưa luyện phần nào thì bắt đầu bằng ngữ pháp ngay hôm nay, thay vì gặp ngay câu hỏi thi.
  const newcomer = !Object.keys(s.parts).length;
  const learns = (d: string) => isLessonDay(d, phaseOn(d)) || (newcomer && d === s.today && phaseOn(d) === "foundation");
  const lessonDay = learns(date);
  const nth = Array.from({ length: offset }, (_, k) => addDays(s.today, k)).filter(learns).length;
  const next = lessonDay ? queue[nth] : undefined;
  const lesson: Task | null = next
    ? { id: `lesson-${next.slug}`, href: `/ngu-phap/${next.slug}`, title: `Ngữ pháp: ${next.title}`, minutes: 15, reason: next.goal, done: today && s.done.lesson?.slug === next.slug }
    : lessonDay && s.weakLesson && offset < 3
      ? { id: `lesson-${s.weakLesson.slug}`, href: `/ngu-phap/${s.weakLesson.slug}`, title: `Xem lại: ${s.weakLesson.title}`, minutes: 15, reason: `Bạn đang sai ${s.weakLesson.wrong} câu Part 5 thuộc bài này.`, done: today && s.done.lesson?.slug === s.weakLesson.slug }
      : null;
  const set = (today && s.done.dictation) || s.dictation;
  const dictation: Task | null = set && (today || n % 2 === 0)
    ? { id: "dictation", href: today ? `/chep-chinh-ta/${set.key}` : "/chep-chinh-ta", title: today ? `Chép chính tả: ${set.title}` : "Chép chính tả một bài", minutes: 10, reason: "Tìm ra đúng chữ bạn nghe sót.", done: today && s.done.dictation !== null }
    : null;

  const words = wordTask(s, today, false);
  const order = lessonDay && lesson ? [words, lesson, first, second, mistakes, dictation]
    : n % 3 === 2 && phase !== "foundation" ? [words, mistakes, first, dictation, second]
      : [words, first, second, dictation, mistakes];
  const tasks: Task[] = [];
  let used = 0;
  for (const task of order) {
    if (!task || (tasks.length >= 2 && used + task.minutes > s.minutes) || tasks.length === 5) continue;
    tasks.push(task);
    used += task.minutes;
  }
  return { date, phase, tasks };
}

/** Bảy ngày tới, dừng trước ngày thi. */
export function weekPlan(s: PlanState): Day[] {
  const length = Math.min(7, s.examDate && s.examDate >= s.today ? daysUntil(s.examDate, s.today) : 7);
  return Array.from({ length }, (_, i) => dayPlan(s, i));
}

/** Số phút mỗi ngày để học hết ngữ pháp và từ vựng còn lại, khi chỉ dành khoảng 60% thời gian cho hai việc này. */
export function minutesNeeded(s: PlanState) {
  const days = Math.max(1, daysUntil(examDay(s), s.today) - 7);
  return Math.ceil((s.lessonsLeft.length * 15 + (s.words.fresh / WORDS_PER_SESSION) * WORD_MINUTES) / days / 0.6 / 5) * 5;
}
