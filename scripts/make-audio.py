"""Tạo audio Part 2 cho các câu mẫu bằng giọng máy Kokoro.

Cần: pip install kokoro-onnx, lệnh ffmpeg, và hai file mô hình tải từ
https://github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0).

  npx tsx -e 'import("./scripts/sample-questions.ts").then(m => console.log(JSON.stringify(m.sampleQuestions)))' \\
    | python scripts/make-audio.py kokoro-v1.0.int8.onnx voices-v1.0.bin public/audio
"""
import json
import pathlib
import subprocess
import sys

import numpy as np
from kokoro_onnx import Kokoro

# Hai người nói khác nhau trong mỗi câu, luân phiên giọng Mỹ và Anh.
VOICES = [("am_michael", "af_heart"), ("bf_emma", "am_puck"), ("af_bella", "bm_george"), ("bm_fable", "af_nicole")]

model, voices, out = sys.argv[1:4]
kokoro = Kokoro(model, voices)
pathlib.Path(out).mkdir(parents=True, exist_ok=True)


def say(text, voice):
    lang = "en-gb" if voice[0] == "b" else "en-us"
    return kokoro.create(text, voice=voice, speed=0.95, lang=lang)


items = [q for q in json.load(sys.stdin) if q["part"] == "listening_2"]
for i, q in enumerate(items):
    asker, answerer = VOICES[i % len(VOICES)]
    pieces = []
    lines = [(q["prompt"], asker, 1.0)] + [
        (f"{letter}. {text}", answerer, 0.6) for letter, text in zip("ABC", q["options"])
    ]
    for text, voice, pause in lines:
        samples, rate = say(text, voice)
        pieces += [samples, np.zeros(int(rate * pause), dtype=np.float32)]
    pcm = (np.clip(np.concatenate(pieces), -1, 1) * 32767).astype("<i2").tobytes()
    target = pathlib.Path(out) / pathlib.Path(q["audioUrl"]).name
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(rate), "-ac", "1", "-i", "-",
         "-af", "loudnorm=I=-18:TP=-2", "-ar", "24000", "-b:a", "48k", str(target)],
        input=pcm, check=True,
    )
    print(target, f"{len(pcm) / 2 / rate:.1f}s")
