"""Voice edit + timeline for season three. Phrase times were measured on Sherif's recording
(pauses matched to the script). `HOLDS` opens a pause at a raw time: the season ident after the
hook, and a short beat before two punchlines. The gaps are filled with the recording's own room tone.

    python3 thinair/build_voice.py e01 <recording>
"""
import json
import subprocess
import sys

import numpy as np

SR = 48000
EPISODES = {
    "e01": {
        "holds": [(5.26, 1.5), (24.03, 0.25), (44.55, 0.35)],
        "room": (4.98, 5.55),
        "tail": 2.4,
        "phrases": [
            ("hook", 0.3, 2.53, "فيه راجل ركب الترماي في القاهرة،"),
            ("hook", 2.89, 4.92, "ونزل منه وهو شاريه!"),
            ("cairo", 5.61, 6.34, "الأربعينات،"),
            ("cairo", 6.84, 9.47, "ترماي خط تلاتين، شارع القصر العيني."),
            ("cairo", 9.62, 11.96, "حفظ الله سليمان جاي من بلده،"),
            ("cairo", 12.1, 13.84, "ومعاه فلوس عايز يشغلها."),
            ("approach", 14.34, 16.4, "قعد جنبه واحد اسمه رمضان العبد،"),
            ("approach", 16.71, 17.87, "عزم عليه بسيجارة،"),
            ("approach", 18.03, 19.42, "وفتح معاه كلام."),
            ("pitch", 20.13, 21.09, "حفظ الله قال:"),
            ("pitch", 21.36, 22.9, "الترماي ده زحمة أوي!"),
            ("pitch", 23.34, 23.92, "رمضان رد:"),
            ("pitch", 24.15, 25.22, "طب ما تشتريه!"),
            ("price", 25.82, 27.52, "السعر ميتين جنيه."),
            ("price", 28.11, 29.06, "تمانين كاش،"),
            ("price", 29.18, 30.52, "ومية وعشرين كمبيالة،"),
            ("price", 30.64, 32.54, "وعقد مكتوب كمان."),
            ("ataba", 33.48, 34.2, "وفي العتبة،"),
            ("ataba", 34.42, 36.74, "رمضان إدى الكمساري قرش صاغ،"),
            ("ataba", 37.06, 37.61, "وقال له:"),
            ("ataba", 37.84, 40.94, "خلي بالك من بلدياتي لحد آخر الخط."),
            ("terminus", 41.44, 41.96, "آخر الخط،"),
            ("terminus", 42.37, 44.36, "حفظ الله مد إيده للكمساري:"),
            ("terminus", 44.74, 46.2, "فين إيراد النهارده؟"),
            ("jail", 46.49, 48.08, "الخناقة خلصت في القسم."),
            ("jail", 48.33, 50.39, "ورمضان، حسب الرواية،"),
            ("jail", 50.56, 51.95, "أخد سنتين ونص سجن."),
            ("film", 52.36, 53.75, "والحكاية بقت فيلم:"),
            ("film", 54.02, 56.41, "العتبة الخضرا، لإسماعيل ياسين."),
            ("ask", 56.76, 57.68, "لو كنت مكانه،"),
            ("ask", 57.88, 58.9, "كنت هتصدق؟"),
        ],
    }
}

ep, rec = sys.argv[1], sys.argv[2]
cfg = EPISODES[ep]
raw = subprocess.run(["ffmpeg", "-v", "quiet", "-i", rec, "-af", "highpass=f=70", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
x = np.frombuffer(raw, "<f4").copy()
x = x[: int((cfg["phrases"][-1][2] + 0.35) * SR)]
room = x[int(cfg["room"][0] * SR): int(cfg["room"][1] * SR)]
loop = np.concatenate([room, room[::-1]])


def tone(n):
    return np.resize(loop, n)


def join(parts, f=int(0.02 * SR)):
    out, ramp = parts[0], np.linspace(0, 1, f)
    for p in parts[1:]:
        mid = out[-f:] * (1 - ramp) + p[:f] * ramp
        out = np.concatenate([out[:-f], mid, p[f:]])
    return out


f, parts, last = int(0.02 * SR), [], 0
for at, hold in cfg["holds"]:
    i = int(at * SR)
    parts += [x[last:i + f], tone(int(hold * SR) + f)]
    last = i
parts += [x[last:], tone(int(cfg["tail"] * SR))]
y = join(parts)
y[-int(0.8 * SR):] *= np.linspace(1, 0, int(0.8 * SR))
shift = lambda t: round(t + sum(h for a, h in cfg["holds"] if t > a), 2)
lines = [{"id": f"{s}{i}", "scene": s, "start": shift(a), "end": shift(b), "text": w} for i, (s, a, b, w) in enumerate(cfg["phrases"])]
a0 = cfg["holds"][0][0]
tl = {"fps": 30, "duration": round(len(y) / SR, 2), "ident": {"start": round(a0 + 0.0, 2), "end": round(a0 + 1.4, 2)}, "lines": lines}
json.dump(tl, open(f"thinair/{ep}.json", "w"), ensure_ascii=False, indent=1)
p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", f"public/thinair/{ep}-voice.wav"], stdin=subprocess.PIPE)
p.communicate(y.astype("<f4").tobytes())
print(tl["duration"], [(l["id"], l["start"], l["end"]) for l in lines])
