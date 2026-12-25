/** Định dạng duy nhất dùng để chấm: WAV, một kênh, 16 kHz, 16 bit. Dùng cả ở trình duyệt và máy chủ. */
export const SAMPLE_RATE = 16_000;
const HEADER = 44;

export function encodeWav(samples: Float32Array): ArrayBuffer {
  const buffer = new ArrayBuffer(HEADER + samples.length * 2);
  const view = new DataView(buffer);
  const ascii = (at: number, text: string) => [...text].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  ascii(0, "RIFF");
  view.setUint32(4, buffer.byteLength - 8, true);
  ascii(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // một kênh
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  ascii(36, "data");
  view.setUint32(40, samples.length * 2, true);
  samples.forEach((s, i) => view.setInt16(HEADER + i * 2, Math.round(Math.max(-1, Math.min(1, s)) * 32767), true));
  return buffer;
}

/** Số giây của file do encodeWav tạo ra, hoặc null nếu không đúng định dạng. */
export function wavSeconds(bytes: Uint8Array): number | null {
  if (bytes.byteLength < HEADER) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const ascii = (at: number, n: number) => String.fromCharCode(...bytes.subarray(at, at + n));
  const ok = ascii(0, 4) === "RIFF" && ascii(8, 8) === "WAVEfmt " && ascii(36, 4) === "data"
    && view.getUint16(20, true) === 1 && view.getUint16(22, true) === 1
    && view.getUint32(24, true) === SAMPLE_RATE && view.getUint16(34, true) === 16
    && view.getUint32(40, true) === bytes.byteLength - HEADER;
  return ok ? (bytes.byteLength - HEADER) / 2 / SAMPLE_RATE : null;
}

/** Cắt một đoạn (tính bằng giây) thành file WAV riêng. */
export function sliceWav(bytes: Uint8Array, from: number, to: number): Uint8Array {
  const at = (seconds: number) => HEADER + Math.min(Math.max(0, Math.round(seconds * SAMPLE_RATE)) * 2, bytes.byteLength - HEADER);
  const data = bytes.slice(at(from), at(to));
  const out = new Uint8Array(HEADER + data.byteLength);
  out.set(bytes.subarray(0, HEADER));
  out.set(data, HEADER);
  const view = new DataView(out.buffer);
  view.setUint32(4, out.byteLength - 8, true);
  view.setUint32(40, data.byteLength, true);
  return out;
}

/** Độ to trung bình, 0 đến 1. Dưới SILENCE nghĩa là micro gần như không thu được gì. */
export const SILENCE = 0.003;
export function loudness(samples: Float32Array) {
  let sum = 0;
  for (const s of samples) sum += s * s;
  return samples.length ? Math.sqrt(sum / samples.length) : 0;
}
