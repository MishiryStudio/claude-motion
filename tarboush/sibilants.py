"""Finds the hiss of س ش ص ز ف in a recording, to place phrases by hand (FIXES "times" in build_voice.py)
when gasps and laughs hide the pauses.   python3 tarboush/sibilants.py <recording>
Prints start-end(centre): about 7-8k is س ص ز ف, about 4-5k is ش. Then the stretches of talking."""
import sys

import numpy as np

from build_voice import load, speech

x = load(sys.argv[1])
n = 1024
frames = np.lib.stride_tricks.sliding_window_view(np.pad(x, n // 2), n)[::480]
f = np.fft.rfftfreq(n, 1 / 48000)
P = (abs(np.fft.rfft(frames * np.hanning(n), axis=1)) ** 2).T
hi, lo = P[(f > 3500) & (f < 11000)].sum(0), P[(f > 150) & (f < 2500)].sum(0)
on = np.flatnonzero((hi > lo * 0.9) & (hi > np.percentile(hi, 55)))
for r in np.split(on, np.flatnonzero(np.diff(on) > 2) + 1):
    if len(r) >= 5:
        s, m = P[:, r].sum(1), f > 2000
        print(f"{r[0] / 100:.2f}-{r[-1] / 100:.2f}({(s * f)[m].sum() / s[m].sum() / 1000:.1f}k)", end=" ")
print("\n\n" + "  ".join(f"{a:.2f}-{b:.2f}" for a, b in speech(x)))
