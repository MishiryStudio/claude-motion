"""Writes tarboush/r<NN>.json from the approved scripts. Line lengths are estimated from word
counts until the voice is recorded; replace `lines[].start/end` with measured times and the
picture, captions and effects follow.

    python3 tarboush/make_timeline.py 2 3
"""
import json
import sys

FPS, WPS, GAP, TAIL = 30, 2.12, 0.28, 2.2


def no_card(t):
    """The season card is off since 29 Dec 2026: viewers left on it. The scenes still read ident as their first cut,
    0.6 s after its start, so it is set to cut just before line 2, at t."""
    return {"start": round(t - 0.74, 2), "end": round(t, 2), "card": False}


IDS = {
    "1": "hook ankara law accounts honor piastre money factory contrast ask",
    "2": "hook cairo baron week raymonde crowd km days licence now",
    "3": "hook sarajevo bomb survived lost paper turn shot war whatif egypt",
    "4": "hook throne promise corps sinai corvee villages revolt women partial name",
    "5": "hook regs kit stop years abolished macready parliament free ask",
    "7": "home fame producer silent retry directors premiere days early ask",
    "8": "reject vienna hidden again poor copy buyer name victims names choice",
    "9": "week cities banned satire dictator dual laugh regret limits",
    "10": "canvas desert armies lorry dummy pipe trick zero bells graves",
}

if __name__ == "__main__":
    scripts = json.load(open("tarboush/scripts.json"))
    for reel in sys.argv[1:]:
        t, lines, ident = 0.15, [], None
        ids = IDS[reel].split()
        assert len(ids) == len(scripts[reel])
        for name, text in zip(ids, scripts[reel]):
            dur = len(text.split()) / WPS
            lines.append({"id": name, "start": round(t, 2), "end": round(t + dur, 2), "text": text})
            t += dur + GAP
            if name == ids[0]:
                t += 0.12
                ident = no_card(t)
        out = {"fps": FPS, "duration": round(t + TAIL, 2), "ident": ident, "lines": lines}
        json.dump(out, open(f"tarboush/r{int(reel):02d}.json", "w"), ensure_ascii=False, indent=1)
        print(reel, out["duration"], [(l["id"], l["start"], l["end"]) for l in lines], ident)
