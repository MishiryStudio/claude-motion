"""Writes tarboush/r02.json. Line lengths are estimated from word counts until the voice is
recorded; replace `lines[].start/end` with measured times and everything else follows.

    python3 tarboush/make_timeline.py
"""
import json

FPS, WPS, IDENT = 30, 2.12, 1.5
LINES = [
    ("hook", "الست دي طارت في صحرا القاهرة، قبل ما تاخد رخصة الطيران بأقل من شهر!"),
    ("cairo", "فبراير، سنة ألف وتسعمية وعشرة. بره القاهرة، فيه ضاحية جديدة لسه بتتبني وسط الرمل."),
    ("baron", "صاحب المشروع، البارون إمبان، كان عايز الدنيا تسمع عنها. فعمل إيه؟ جاب طيارات!"),
    ("week", "أسبوع كامل، من ستة لتلتاشر فبراير. طيارين جايين من بره، بطيارات لسه في أول عمرها."),
    ("raymonde", "وفي وسطهم ست: ريموند دي لاروش. كانت لسه خارجة من حادثة طيارة، قبلها بشهر."),
    ("crowd", "تخيل المنظر: سما فاضية، وناس رافعة راسها، وموتور صوته أعلى من الكلام."),
    ("km", "ويوم عشرة فبراير، طارت عشرين كيلو فوق الرمل."),
    ("days", "كل ده وهي لسه من غير رخصة. فاضل عليها ستة وعشرين يوم."),
    ("licence", "وتمنية مارس خدت رخصتها، وبقت أول ست في العالم معاها رخصة طيارة."),
    ("now", "أما الضاحية، فالرمل اختفى، وبقت زحمة ومترو. عرفت إحنا فين؟ قول اسمها في الكومنتات."),
]
GAP, TAIL = 0.28, 2.2

t, lines, ident = 0.15, [], None
for name, text in LINES:
    dur = len(text.split()) / WPS
    lines.append({"id": name, "start": round(t, 2), "end": round(t + dur, 2), "text": text})
    t += dur + GAP
    if name == "hook":
        ident = {"start": round(t, 2), "end": round(t + IDENT, 2)}
        t += IDENT + 0.1
out = {"fps": FPS, "duration": round(t + TAIL, 2), "ident": ident, "lines": lines}
json.dump(out, open("tarboush/r02.json", "w"), ensure_ascii=False, indent=1)
print(out["duration"], [(l["id"], l["start"], l["end"]) for l in lines], ident)
