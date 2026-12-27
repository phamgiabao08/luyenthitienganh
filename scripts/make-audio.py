"""Tạo audio còn thiếu bằng giọng máy Kokoro (giấy phép Apache 2.0).

Cần: pip install kokoro-onnx, lệnh ffmpeg, và hai file mô hình tải từ
https://github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0).

Giọng Úc và Canada cần thêm bộ vits-vctk ở https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models, khai báo bằng VCTK_DIR.
Nên có thêm: pip install sherpa-onnx và bộ sherpa-onnx-whisper-base.en (trang asr-models), khai báo bằng WHISPER_DIR, để chọn bản đọc rõ nhất.

  npx tsx scripts/audio-jobs.ts | python scripts/make-audio.py kokoro-v1.0.int8.onnx voices-v1.0.bin public

File đã có thì bỏ qua. Sửa lời thoại thì xóa file mp3 cũ rồi chạy lại.
"""
import difflib
import json
import os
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


class Vctk:
    """Mô hình VITS (MIT) huấn luyện trên bộ VCTK (CC BY 4.0): người Úc và Canada thật."""

    def __init__(self, folder):
        import onnxruntime

        options = onnxruntime.SessionOptions()
        options.intra_op_num_threads = 1
        self.session = onnxruntime.InferenceSession(f"{folder}/vits-vctk.onnx", sess_options=options)
        self.symbols = {}
        for line in open(f"{folder}/tokens.txt", encoding="utf8"):
            symbol, number = line.rstrip("\n").rsplit(" ", 1)
            self.symbols[symbol or " "] = int(number)

    # Số thứ tự người nói trong mô hình, theo danh sách của tác giả VITS.
    SPEAKERS = {"p302": 30, "p303": 44, "p307": 22, "p312": 62, "p316": 85, "p317": 97, "p326": 28, "p343": 21, "p363": 6, "p374": 11}

    def create(self, sounds, speaker):
        unknown = {c for c in sounds if c not in self.symbols}
        if unknown:
            raise ValueError(f"Ký hiệu lạ {unknown} trong {sounds}")
        ids = [0]
        for c in sounds:
            ids += [self.symbols[c], 0]
        one = lambda v, t: np.array([v], dtype=t)
        return self.session.run(None, {
            "x": one(ids, np.int64), "x_length": one(len(ids), np.int64), "sid": one(self.SPEAKERS[speaker], np.int64),
            "noise_scale": one(0.4, np.float32), "noise_scale_w": one(0.5, np.float32), "length_scale": one(1.1, np.float32),
        })[0].reshape(-1)


def even(samples, rate, to=24000):
    """Đưa về cùng tần số lấy mẫu và độ to với giọng Kokoro."""
    n = int(len(samples) * to / rate)
    out = np.interp(np.linspace(0, len(samples) - 1, n), np.arange(len(samples)), samples).astype(np.float32)
    loud = out[np.abs(out) > 0.01]
    return out * (0.07 / max(1e-4, float(np.sqrt((loud**2).mean())))) if len(loud) else out


SENTENCE = re.compile(r"(?<=[.!?])(?<!Dr\.)(?<!Mr\.)(?<!Ms\.)(?<!Mrs\.)(?<!A\.M\.)(?<!P\.M\.)(?<!^[A-D]\.) ")
words = lambda text: re.findall(r"[a-z0-9']+", text.lower().replace("-", " "))
TAKES = int(os.environ.get("TAKES", 5))
engines = {}
kept = {}


def heard(samples, rate):
    """Cho máy nghe chép lại, để biết câu vừa đọc có rõ không."""
    if "ear" not in engines:
        import glob
        import sherpa_onnx

        find = lambda name: glob.glob(f"{os.environ['WHISPER_DIR']}/*{name}*")[0]
        engines["ear"] = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=find("encoder"), decoder=find("decoder"), tokens=find("tokens"), num_threads=1)
    stream = engines["ear"].create_stream()
    stream.accept_waveform(rate, np.concatenate([np.zeros(rate // 4, np.float32), samples]))
    engines["ear"].decode_stream(stream)
    return words(stream.result.text)


def clearest(text, speaker, misread):
    """Mỗi lần mô hình đọc một khác, nên đọc vài lần và giữ bản máy nghe chép đúng nhất."""
    if (text, speaker) in kept:
        return kept[text, speaker]
    if "vctk" not in engines:
        engines["vctk"] = Vctk(os.environ["VCTK_DIR"])
    # Dấu phẩy ở đầu cho mô hình lấy hơi; thiếu nó thì hay mất âm đầu câu.
    sounds = ", " + phonemes(re.sub(r'["“”]', "", text), "en-us", misread)
    best, score = None, -1.0
    for _ in range(TAKES if os.environ.get("WHISPER_DIR") else 1):
        take = engines["vctk"].create(sounds, speaker)
        take = take / max(1e-3, float(np.abs(take).max())) * 0.8
        match = difflib.SequenceMatcher(None, words(text), heard(take, 22050), autojunk=False).ratio() if os.environ.get("WHISPER_DIR") else 1.0
        if match > score:
            best, score = take, match
        if score > 0.97:
            break
    kept[text, speaker] = best
    return best


def speak(text, voice, misread=None, speed=0.95):
    """Trả về mẫu âm 24 kHz. Giọng Úc, Canada cần thư mục mô hình ở biến VCTK_DIR."""
    if voice.startswith("vctk:"):
        # Đọc từng câu: mô hình này học từ các câu ngắn.
        pieces = [y for s in SENTENCE.split(text) for y in (clearest(s, voice[5:], misread), np.zeros(3000, np.float32))][:-1]
        return even(np.concatenate(pieces), 22050)
    lang = "en-gb" if voice[0] == "b" else "en-us"
    return kokoro.create(phonemes(text, lang, misread), voice=voice, speed=speed, lang=lang, is_phonemes=True)[0]


for job in json.load(sys.stdin):
    target = pathlib.Path(public) / job["file"].lstrip("/")
    if target.exists():
        continue
    target.parent.mkdir(parents=True, exist_ok=True)
    pieces, rate = [], 24000
    for part in job["segments"]:
        samples = speak(part["text"], part["voice"], part.get("misread"), part.get("speed", 0.95))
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
