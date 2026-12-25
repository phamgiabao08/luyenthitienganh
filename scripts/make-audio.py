"""Tạo audio còn thiếu bằng giọng máy Kokoro (giấy phép Apache 2.0).

Cần: pip install kokoro-onnx, lệnh ffmpeg, và hai file mô hình tải từ
https://github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0).

  npx tsx scripts/audio-jobs.ts | python scripts/make-audio.py kokoro-v1.0.int8.onnx voices-v1.0.bin public

File đã có thì bỏ qua. Sửa lời thoại thì xóa file mp3 cũ rồi chạy lại.
"""
import json
import pathlib
import subprocess
import sys

import numpy as np
from kokoro_onnx import Kokoro

model, voices, public = sys.argv[1:4]
kokoro = Kokoro(model, voices)
made = 0

for job in json.load(sys.stdin):
    target = pathlib.Path(public) / job["file"].lstrip("/")
    if target.exists():
        continue
    target.parent.mkdir(parents=True, exist_ok=True)
    pieces, rate = [], 24000
    for part in job["segments"]:
        lang = "en-gb" if part["voice"][0] == "b" else "en-us"
        samples, rate = kokoro.create(part["text"], voice=part["voice"], speed=0.95, lang=lang)
        pieces += [samples, np.zeros(int(rate * part["pause"]), dtype=np.float32)]
    pcm = (np.clip(np.concatenate(pieces), -1, 1) * 32767).astype("<i2").tobytes()
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(rate), "-ac", "1", "-i", "-",
         "-af", "loudnorm=I=-18:TP=-2", "-ar", "24000", "-b:a", "48k", str(target)],
        input=pcm, check=True,
    )
    made += 1
    print(target, f"{len(pcm) / 2 / rate:.1f}s", flush=True)

print(f"Đã tạo {made} file")
