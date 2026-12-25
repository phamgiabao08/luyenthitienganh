"""Tạo audio còn thiếu bằng giọng máy Kokoro (giấy phép Apache 2.0).

Cần: pip install kokoro-onnx, lệnh ffmpeg, và hai file mô hình tải từ
https://github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0).

  npx tsx scripts/audio-jobs.ts | python scripts/make-audio.py kokoro-v1.0.int8.onnx voices-v1.0.bin public

File đã có thì bỏ qua. Sửa lời thoại thì xóa file mp3 cũ rồi chạy lại.
"""
import json
import pathlib
import re
import subprocess
import sys

import numpy as np
from kokoro_onnx import Kokoro

# Những từ bộ phiên âm tự động đọc sai trọng âm hoặc khác phiên âm trên website: (cách đọc sai, cách đọc đúng).
FIXES = {
    "en-us": [
        ("ˌɛmˈɛs.", "mˈɪz"),  # Ms.
        ("tɹˈeɪniː", "tɹeɪnˈiː"),  # trainee
        ("ɪntˈɜːnʃɪp", "ˈɪntɜːnʃˌɪp"),  # internship
        ("ɹᵻfˈʌnd", "ɹˈiːfʌnd"),  # refund (danh từ)
        ("dˈɪstɹɪbjˌuːt", "dɪstɹˈɪbjuːt"),  # distribute
        ("ɹˈaʊt", "ɹˈuːt"),  # route
        ("bˈʌfɪt", "bəfˈeɪ"),  # buffet
        ("ɐtˈɛndiː", "ətɛndˈiː"),  # attendee
        ("kəntɹˈæktɚ", "kˈɑːntɹæktɚ"),  # contractor
        ("ɹᵻloʊkˈeɪt", "ɹiːlˈoʊkeɪt"),  # relocate
        ("ʌpkˈʌmɪŋ", "ˈʌpkʌmɪŋ"),  # upcoming
        ("hɛdkwˈɔːɹɾɚz", "hˈɛdkwɔːɹɾɚz"),  # headquarters
    ],
    "en-gb": [
        ("ˌɛmˈɛs.", "mˈɪz"),  # Ms.
        ("tɹˈeɪniː", "tɹeɪnˈiː"),
        ("ɪntˈɜːnʃɪp", "ˈɪntɜːnʃˌɪp"),
        ("ɹɪfˈʌnd", "ɹˈiːfʌnd"),
        ("dˈɪstɹɪbjˌuːt", "dɪstɹˈɪbjuːt"),
        ("bˈʌfɪt", "bˈʊfeɪ"),
        ("ɐtˈɛndiː", "ətɛndˈiː"),
        ("ɹɪləʊkˈeɪt", "ɹiːləʊkˈeɪt"),
        ("ʌpkˈʌmɪŋ", "ˈʌpkʌmɪŋ"),
    ],
}


VOWEL = "aeiouæɑɒɔəɛɪʊʌɜɚ"


def from_ipa(ipa, lang):
    """Đổi phiên âm in trên website sang ký hiệu của mô hình: dấu trọng âm đứng ngay trước nguyên âm."""
    out = ipa.strip("/").replace("r", "ɹ")
    out = re.sub(r"(ʃ|ʒ)n", r"\1ən", out)
    out = re.sub(r"([ps])l\b", r"\1əl", out)
    if not re.search("[ˈˌ]", out):
        out = "ˈ" + out
    if lang == "en-gb":
        out = re.sub(rf"eɹ(?![{VOWEL}ˈˌ])", "eə", out)
        out = re.sub(rf"(ɜː|ɑː|ɔː|ə|e|ɪ|ʊ)ɹ(?![{VOWEL}ˈˌ])", r"\1", out)
        out = re.sub(r"ɑː(?=[^ɹ])", "ɒ", out).replace("oʊ", "əʊ")
    else:
        out = out.replace("əɹ", "ɚ")
    out = re.sub(r"e(?![ɪə])", "ɛ", out)
    return re.sub(rf"([ˈˌ])([^{VOWEL}ˈˌ ]*)", r"\2\1", out)


def phonemes(text, lang, misread=None):
    out = kokoro.tokenizer.phonemize(text, lang)
    for wrong, right in FIXES[lang]:
        out = out.replace(wrong, right)
    if misread:
        out = out.replace(kokoro.tokenizer.phonemize(misread["word"], lang), from_ipa(misread["ipa"], lang))
    return out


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
        samples, rate = kokoro.create(phonemes(part["text"], lang, part.get("misread")), voice=part["voice"], speed=0.95, lang=lang, is_phonemes=True)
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
