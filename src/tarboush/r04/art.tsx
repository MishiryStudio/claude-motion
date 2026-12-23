import React from 'react';
import {lerp, rand} from '../../lib';

/** Two inks and the paper. The third colour, the season red, is printed only on what matters. */
export const K = {ink: '#1D4735', paper: '#EEE4CB', leaf: '#6F9A78', red: '#B3231F'};
export const WOOD = 'Rakkas, serif';
export type Pt = [number, number];

/** One stroke of the gouge: a lens, pointed at both ends. */
export const cut = (x1: number, y1: number, x2: number, y2: number, w: number, bend = 0) => {
  const l = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / l, ny = (x2 - x1) / l;
  const mx = (x1 + x2) / 2 + nx * bend, my = (y1 + y2) / 2 + ny * bend;
  const p = (a: number, b: number) => `${a.toFixed(1)} ${b.toFixed(1)}`;
  return `M${p(x1, y1)}Q${p(mx + nx * w, my + ny * w)} ${p(x2, y2)}Q${p(mx - nx * w, my - ny * w)} ${p(x1, y1)}Z`;
};
/** Rows of short gouge marks filling a box, the leftover texture of cleared wood. */
export const chatter = (x: number, y: number, w: number, h: number, n: number, seed: number, len = 60, angle = 0, wd = 4) =>
  Array.from({length: n}, (_, i) => {
    const px = x + rand(seed + i * 1.7) * w, py = y + rand(seed + i * 3.1 + 9) * h;
    const a = angle + (rand(seed + i * 5.3) - 0.5) * 0.3, l = len * (0.5 + rand(seed + i * 2.3));
    return cut(px, py, px + Math.cos(a) * l, py + Math.sin(a) * l, wd * (0.6 + rand(seed + i) * 0.8));
  }).join('');
/** Fan of cuts around a point: light carved out of the dark. */
export const rays = (cx: number, cy: number, r0: number, r1: number, n: number, wd: number, seed: number, a0 = 0, a1 = Math.PI * 2) =>
  Array.from({length: n}, (_, i) => {
    const a = lerp(a0, a1, (i + 0.5) / n) + (rand(seed + i) - 0.5) * 0.03, q0 = r0 * (1 + rand(seed + i * 3) * 0.18), q1 = r1 * (0.7 + rand(seed + i * 7) * 0.3);
    return cut(cx + Math.cos(a) * q0, cy + Math.sin(a) * q0, cx + Math.cos(a) * q1, cy + Math.sin(a) * q1, wd * (0.6 + rand(seed + i * 11) * 0.8));
  }).join('');
/** Straight edge cut by hand: a polygon whose sides wander a little. */
export const rough = (pts: Pt[], amp: number, seed: number, step = 40) => {
  let d = '', n = 0;
  pts.forEach(([ax, ay], i) => {
    const [bx, by] = pts[(i + 1) % pts.length], c = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / step));
    for (let j = 0; j < c; j++) {
      n++;
      d += `${d ? 'L' : 'M'}${(lerp(ax, bx, j / c) + (rand(seed + n) - 0.5) * 2 * amp).toFixed(1)} ${(lerp(ay, by, j / c) + (rand(seed + n * 3.3) - 0.5) * 2 * amp).toFixed(1)}`;
    }
  });
  return `${d}Z`;
};
export const box = (x: number, y: number, w: number, h: number, amp = 3, seed = 1) => rough([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], amp, seed);

export const I: React.FC<{d: string; c?: string; o?: number}> = ({d, c = K.ink, o}) => <path d={d} fill={c} opacity={o} />;
export const Cut: React.FC<{d: string; o?: number}> = ({d, o}) => <path d={d} fill={K.paper} opacity={o} />;
export const Word: React.FC<{x: number; y: number; size: number; c?: string; o?: number; children: React.ReactNode}> = ({x, y, size, c = K.ink, o = 1, children}) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={WOOD} fontSize={size} fill={c} opacity={o}>{children}</text>
);

// ---- the labourer, front view. Same block every time he is printed. Box ±120 × -165..160 ----
const FACE = 'M-46 -58 Q-52 0 -34 34 Q-16 60 0 62 Q16 60 34 34 Q52 0 46 -58Z';
const HATCH = Array.from({length: 9}, (_, i) => cut(46 - i * 0.6, -44 + i * 10, 16 + (i % 3) * 5, -38 + i * 10, 2.6)).join('');
const BROWS = cut(-38, -26, -8, -24, 6, 5) + cut(38, -26, 8, -24, 6, 5);
const EYES = cut(-34, -8, -9, -7, 6) + cut(34, -8, 9, -7, 6) + cut(-32, 3, -12, 4, 1.6, -3) + cut(32, 3, 12, 4, 1.6, -3);
const NOSE = cut(-7, -14, -10, 18, 2.2, 2) + cut(-12, 19, 12, 19, 3.6, -5);
const TACHE = cut(0, 27, -30, 36, 7, 3) + cut(0, 27, 30, 36, 7, -3) + cut(-11, 45, 11, 45, 2.4, -2);
const FOLDS = cut(-58, 70, -74, 158, 4) + cut(-38, 84, -46, 158, 5) + cut(-90, 90, -100, 156, 3.4) + cut(58, 70, 74, 158, 4) + cut(38, 84, 46, 158, 5) + cut(90, 90, 100, 156, 3.4) + cut(0, 112, 0, 160, 3.4);
export const Man: React.FC = () => (
  <g>
    <path d="M-120 165 Q-114 78 -44 54 L44 54 Q114 78 120 165Z" fill={K.ink} stroke={K.paper} strokeWidth={6} />
    <Cut d={FOLDS} /><Cut d="M-30 52 L0 108 L30 52Z" /><I d="M-18 46 L0 88 L18 46Z" />
    <path d={FACE} fill={K.paper} stroke={K.ink} strokeWidth={5} />
    <I d={HATCH + BROWS + EYES + NOSE + TACHE} />
    <path d="M-62 -48 Q-82 -92 -50 -128 Q0 -164 50 -128 Q82 -92 62 -48 Q0 -76 -62 -48Z" fill={K.paper} stroke={K.ink} strokeWidth={6} />
    <I d={cut(-64, -58, 52, -122, 5, -9) + cut(-66, -82, 28, -140, 4, -8) + cut(64, -58, -22, -92, 5, 8) + cut(68, -86, 14, -112, 4, 5) + cut(-30, -64, 42, -86, 3, -4)} />
  </g>
);

/** Porter in profile, walking to the left. `p` is the step phase. Feet at 0,0; about 260 tall with the crate. */
export const Porter: React.FC<{p: number; load?: 'crate' | 'rail' | 'none'}> = ({p, load = 'crate'}) => {
  const s = Math.sin(p) * 26, up = Math.abs(Math.cos(p)) * 7;
  return (
    <g transform={`translate(0 ${-up})`}>
      <path d={`M-6 -62 L${-s - 4} ${up - 4} l-22 4 M8 -62 L${s + 4} ${up - 4} l-22 4`} stroke={K.ink} strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M-20 -146 Q-34 -98 ${-34 - s * 0.35} -44 L${36 + s * 0.35} -42 Q34 -100 20 -148Z`} fill={K.ink} />
      <Cut d={cut(-8, -130, -16, -50, 3) + cut(8, -130, 14, -48, 3.4) + cut(20, -110, 28, -52, 2.4)} />
      <circle cx={-10} cy={-164} r={17} fill={K.ink} />
      <path d="M-32 -168 Q-30 -192 -8 -190 Q14 -188 12 -166 Q-10 -178 -32 -168Z" fill={K.paper} stroke={K.ink} strokeWidth={5} />
      {load !== 'none' && <path d="M8 -138 Q42 -150 30 -196" stroke={K.ink} strokeWidth={13} fill="none" strokeLinecap="round" />}
      {load === 'crate' && (
        <g transform="translate(16 -228) rotate(-4)">
          <rect x={-48} y={-34} width={96} height={64} fill={K.ink} />
          <Cut d={box(-40, -27, 80, 13, 1, 2) + box(-40, -9, 80, 13, 1, 3) + box(-40, 9, 80, 13, 1, 4)} /><I d={cut(-42, 24, 42, -28, 5)} />
        </g>
      )}
    </g>
  );
};

/** Demonstrator, arm raised. */
export const Protester: React.FC<{seed: number; up: number}> = ({seed, up}) => {
  const arm = rand(seed) > 0.4, cap = rand(seed + 4) > 0.55, side = rand(seed + 7) > 0.5 ? 1 : -1;
  return (
    <g>
      {arm && (
        <g transform={`translate(${side * 44} -8) rotate(${side * (24 - up * 22)})`}>
          <path d="M-13 10 L-11 -120 L13 -120 L15 10Z" fill={K.ink} stroke={K.paper} strokeWidth={4} /><path d="M-17 -118 Q-20 -152 2 -152 Q22 -152 18 -118Z" fill={K.paper} stroke={K.ink} strokeWidth={5} />
          <I d={cut(-12, -136, 14, -136, 2)} />
        </g>
      )}
      <path d="M-74 130 Q-72 10 -26 0 L26 0 Q72 10 74 130Z" fill={K.ink} stroke={K.paper} strokeWidth={5} />
      <Cut d={cut(-40, 24, -50, 120, 3.4) + cut(40, 24, 50, 120, 3.4) + cut(0, 20, 0, 120, 3)} />
      <path d="M-28 -52 Q-30 -8 0 2 Q30 -8 28 -52Z" fill={K.paper} stroke={K.ink} strokeWidth={5} />
      <I d={cut(-20, -36, -5, -35, 4) + cut(20, -36, 5, -35, 4) + 'M-11 -20 Q0 -26 11 -20 Q9 -5 0 -5 Q-9 -5 -11 -20Z'} />
      {cap ? <path d="M-28 -52 L-21 -98 Q0 -106 21 -98 L28 -52Q0 -46 -28 -52Z" fill={K.red} stroke={K.paper} strokeWidth={3} />
        : <path d="M-38 -48 Q-46 -92 0 -94 Q46 -92 38 -48 Q0 -64 -38 -48Z" fill={K.paper} stroke={K.ink} strokeWidth={5} />}
    </g>
  );
};

/** Woman in habara and white face veil, front view. */
export const Lady: React.FC = () => (
  <g>
    <path d="M-98 700 Q-104 120 -62 -10 Q-58 -92 0 -96 Q58 -92 62 -10 Q104 120 98 700Z" fill={K.ink} stroke={K.paper} strokeWidth={6} />
    <Cut d={cut(-66, 90, -72, 690, 4) + cut(-44, 160, -48, 690, 4.6) + cut(66, 90, 72, 690, 4) + cut(44, 160, 48, 690, 4.6) + cut(-22, 220, -22, 690, 3.4) + cut(22, 220, 22, 690, 3.4) + cut(-46, -30, -34, -76, 3, -4) + cut(46, -30, 34, -76, 3, 4)} />
    <path d="M-36 -44 Q0 -62 36 -44 L36 -14 L-36 -14Z" fill={K.paper} />
    <I d={cut(-32, -40, -5, -38, 4, 3) + cut(32, -40, 5, -38, 4, 3) + cut(-30, -26, -7, -25, 6) + cut(30, -26, 7, -25, 6)} />
    <path d="M-40 -12 Q0 -4 40 -12 L50 104 Q0 132 -50 104Z" fill={K.paper} /><I d={cut(-18, 4, -26, 104, 2) + cut(18, 4, 26, 104, 2) + cut(0, 10, 0, 112, 1.8)} />
  </g>
);

/** Soldier from behind: helmet, shoulders, rifle. */
export const Soldier: React.FC = () => (
  <g>
    <rect x={66} y={-190} width={13} height={330} fill={K.ink} stroke={K.paper} strokeWidth={3} /><I d={cut(72, -262, 72, -180, 6)} c={K.paper} /><I d={cut(73, -256, 73, -186, 3)} />
    <path d="M-104 330 Q-104 34 -34 14 L34 14 Q104 34 104 330Z" fill={K.ink} stroke={K.paper} strokeWidth={6} />
    <Cut d={cut(-62, 60, 46, 320, 6) + cut(62, 60, -46, 320, 6) + cut(-84, 90, -88, 320, 3) + cut(84, 90, 88, 320, 3)} />
    <rect x={-24} y={-18} width={48} height={40} fill={K.paper} stroke={K.ink} strokeWidth={5} />
    <path d="M-76 -12 Q-52 -30 -48 -56 Q-40 -98 0 -100 Q40 -98 48 -56 Q52 -30 76 -12 Q0 14 -76 -12Z" fill={K.ink} stroke={K.paper} strokeWidth={6} /><Cut d={cut(-50, -38, 50, -38, 5, -9) + cut(-22, -86, -30, -50, 3)} />
  </g>
);

/** The 1919 banner: crescent and cross together. */
export const Emblem: React.FC<{c?: string}> = ({c = K.paper}) => (
  <g fill={c}><path d="M58 -78 A92 92 0 1 0 58 78 A74 74 0 1 1 58 -78Z" /><path d="M16 -44 H36 V-14 H64 V6 H36 V54 H16 V6 H-12 V-14 H16Z" /></g>
);
