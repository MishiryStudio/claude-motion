import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import tl from '../../../tarboush/r08.json';
import {band, clamp01, easeInOut, easeOut, lerp, prog, rand} from '../../lib';
import {Captions, Ident, SeasonGrain, SF, useSeasonFonts} from '../kit';
import '@fontsource/changa/arabic-800.css';
import '@fontsource/changa/latin-800.css';

// Drawn-on-film. The man is never shown: no face, no symbol, no footage. The victims' section holds still and silent.
export const R08 = tl;
const FPS = tl.fps, W = 1080, H = 1920, HAND = 'Changa, sans-serif';
const L = Object.fromEntries(tl.lines.map((l) => [l.id, l])) as Record<string, (typeof tl.lines)[number]>;
const at = (id: string, k: number) => lerp(L[id].start, L[id].end, k);
const K = {film: '#0B0A09', white: '#F4F1E6', dim: '#ABA593', amber: '#C99A4B'};
type Pt = [number, number];
type P = React.FC<{t: number; j: number}>;

/** A scratch through the emulsion. `j` reseeds it so every third frame is cut again by hand. */
const line = (pts: Pt[], j: number, seed: number, amp = 3.2) => {
  let d = '', n = 0;
  pts.forEach(([bx, by], i) => {
    if (!i) { d = `M${bx + (rand(seed + j * 7) - 0.5) * amp} ${by + (rand(seed + j * 3) - 0.5) * amp}`; return; }
    const [ax, ay] = pts[i - 1], c = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / 70));
    for (let q = 1; q <= c; q++) { n++; d += `L${(lerp(ax, bx, q / c) + (rand(seed + n * 1.7 + j * 11) - 0.5) * 2 * amp).toFixed(1)} ${(lerp(ay, by, q / c) + (rand(seed + n * 2.9 + j * 5) - 0.5) * 2 * amp).toFixed(1)}`; }
  });
  return d;
};
const Sc: React.FC<{p: Pt[]; j: number; s: number; k?: number; w?: number; c?: string; o?: number; amp?: number}> = ({p, j, s, k = 1, w = 6, c = K.white, o = 1, amp}) =>
  k <= 0.003 ? null : (
    <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round" opacity={o}>
      {[0, 1].map((i) => <path key={i} d={line(p, j, s + i * 50, amp)} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - clamp01(k)} strokeWidth={i ? w * 0.35 : w} transform={i ? `translate(${w * 0.7} ${-w * 0.5})` : undefined} />)}
    </g>
  );
const rect = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
const arch = (x: number, y: number, w: number, h: number): Pt[] => [[x, y + h], [x, y + w / 2], [x + w * 0.15, y + w * 0.15], [x + w / 2, y], [x + w * 0.85, y + w * 0.15], [x + w, y + w / 2], [x + w, y + h]];
/** Letters gouged out: outline plus diagonal strokes that never quite fill them. */
const Cut: React.FC<{x: number; y: number; size: number; o?: number; c?: string; solid?: boolean; r?: number; children: React.ReactNode}> = ({x, y, size, o = 1, c = K.white, solid, r = 0, children}) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={HAND} fontWeight={800} fontSize={size} opacity={o} transform={`rotate(${r} ${x} ${y})`} fill={solid ? c : 'url(#hatch)'} stroke={c} strokeWidth={solid ? 0 : Math.max(2, size * 0.022)}>{children}</text>
);
const X: React.FC<{x: number; y: number; r: number; k: number; j: number; s: number; w?: number}> = ({x, y, r, k, j, s, w = 26}) => (
  <g><Sc p={[[x - r, y - r * 0.8], [x + r, y + r * 0.8]]} j={j} s={s} k={k * 2} w={w} amp={7} /><Sc p={[[x + r, y - r * 0.85], [x - r, y + r * 0.75]]} j={j} s={s + 9} k={k * 2 - 1} w={w} amp={7} /></g>
);
/** Nineteenth-century street front, the kind he copied: walls, windows, no people. */
const Facade: React.FC<{x: number; y: number; s: number; k: number; j: number; seed?: number}> = ({x, y, s, k, j, seed = 0}) => {
  const q = (i: number) => clamp01(k * 9 - i), S = (p: Pt[]): Pt[] => p.map(([a, b]) => [x + a * s, y + b * s]);
  return (
    <g><Sc p={S([[-260, 260], [-260, -170], [260, -170], [260, 260]])} j={j} s={seed + 1} k={q(0)} w={6 * s} /><Sc p={S([[-285, -170], [-240, -215], [240, -215], [285, -170], [-285, -170]])} j={j} s={seed + 2} k={q(1)} w={5 * s} />
      <Sc p={S([[-90, -215], [0, -285], [90, -215]])} j={j} s={seed + 3} k={q(2)} w={5 * s} />
      {[-120, 20].map((yy, r) => [-200, -110, -20, 70, 160].map((xx, i) => <Sc key={`${r}${i}`} p={S(arch(xx - 10, yy, 56, 96))} j={j} s={seed + 10 + r * 7 + i} k={q(3 + r * 1.4 + i * 0.2)} w={4 * s} />))}
      <Sc p={S(arch(-45, 150, 90, 110))} j={j} s={seed + 40} k={q(6.4)} w={5 * s} /><Sc p={S([[-330, 260], [330, 260]])} j={j} s={seed + 41} k={q(7)} w={6 * s} />
      {Array.from({length: 9}, (_, i) => <Sc key={i} p={S([[262 - i * 1, -150 + i * 44], [226, -120 + i * 44]])} j={j} s={seed + 50 + i} k={q(7.4 + i * 0.06)} w={3 * s} o={0.6} />)}</g>
  );
};
const Sheet: React.FC<{x: number; y: number; w: number; h: number; j: number; s: number; k?: number}> = ({x, y, w, h, j, s, k}) => <g><rect x={x} y={y} width={w} height={h} fill={K.film} /><Sc p={rect(x, y, w, h)} j={j} s={s} k={k} w={7} /></g>;
/** A figure from behind, coat and folder. Deliberately nobody in particular. */
const Back: React.FC<{x: number; y: number; s: number; j: number; k: number}> = ({x, y, s, j, k}) => {
  const S = (p: Pt[]): Pt[] => p.map(([a, b]) => [x + a * s, y + b * s]);
  return <g><path d={`M${S([[-62, 0], [-54, -190], [-26, -220], [-24, -290], [24, -290], [26, -220], [54, -190], [62, 0]]).map((p) => p.join(' ')).join('L')}Z`} fill={K.film} /><Sc p={S([[-20, -226], [-30, -262], [-22, -296], [0, -306], [22, -296], [30, -262], [20, -226]])} j={j} s={3} k={k * 2} w={5} /><Sc p={S([[-20, -226], [-56, -196], [-66, 0], [66, 0], [56, -196], [20, -226]])} j={j} s={5} k={k * 2 - 0.5} w={6} /><Sc p={S([[0, -210], [0, -10]])} j={j} s={6} k={k * 2 - 1} w={3} o={0.6} /><Sc p={S(rect(58, -110, 88, 120))} j={j} s={8} k={k * 2 - 1} w={6} /></g>;
};

const Reject: P = ({t, j}) => {
  const x = prog(t, at('reject', 0.66), at('reject', 0.8), easeOut), z = 1 + 0.06 * prog(t, 0, L.reject.end);
  return (
    <g transform={`translate(540 920) scale(${z}) translate(-540 -920)`}>
      <Sc p={rect(150, 520, 780, 780)} j={j} s={1} w={10} /><Sc p={rect(186, 556, 708, 708)} j={j} s={2} w={4} />
      <Facade x={540} y={920} s={1.05} k={lerp(0.55, 1, prog(t, 0, at('reject', 0.4)))} j={j} />
      <X x={540} y={920} r={330} k={x} j={j} s={70} w={34} />
      {t > at('reject', 0.82) && <g><rect x={215} y={1100} width={650} height={190} fill={K.film} transform="rotate(-6 540 1195)" /><Cut x={540} y={1236} size={150} r={-6} solid>غير مرضٍ</Cut></g>}
    </g>
  );
};
const Vienna: P = ({t, j}) => {
  const m = at('vienna', 0.56), a = (k0: number, k1: number) => prog(t, lerp(L.vienna.start - 0.1, m, k0), lerp(L.vienna.start - 0.1, m, k1), easeInOut);
  if (t < m) {
    return (
      <g>
        <Sc p={[[60, 1300], [170, 1300], [170, 1120], [300, 1120], [300, 1190], [380, 1190], [380, 1010], [430, 1010], [430, 900], [480, 700], [500, 560], [520, 700], [570, 900], [570, 1010], [640, 1010], [640, 1150], [760, 1150], [760, 1060], [900, 1060], [900, 1300], [1020, 1300]]} j={j} s={2} k={a(0, 0.5)} w={8} />
        {[430, 500, 570].map((x, i) => <Sc key={x} p={arch(x - 24, 1050, 48, 110)} j={j} s={20 + i} k={a(0.4, 0.6)} w={4} />)}{Array.from({length: 7}, (_, i) => <Sc key={i} p={[[640 - i * 40, 1010 - (i % 2) * 2], [660 - i * 40, 960], [600 - i * 40, 1010]]} j={j} s={30 + i} k={a(0.4, 0.65)} w={3} o={0.6} />)}
        {Array.from({length: 11}, (_, i) => <Sc key={i} p={[[90 + i * 86, 1130 + (i % 3) * 40], [90 + i * 86, 1180 + (i % 3) * 40]]} j={j} s={50 + i} k={a(0.5, 0.75)} w={5} o={0.7} />)}
        <Back x={250} y={1395} s={1.02} j={j} k={a(0.45, 1)} />
      </g>
    );
  }
  const d = prog(t, m, m + 0.8, easeInOut), o = prog(t, m + 0.9, m + 1.6, easeInOut);
  return (
    <g>
      <Sc p={rect(230, 500, 620, 860)} j={j} s={1} k={d} w={10} /><Sc p={[[540, 500], [540, 1360]]} j={j} s={2} k={d} w={6} />{[260, 570].map((x, i) => [540, 940].map((y, r) => <Sc key={`${x}${y}`} p={rect(x, y, 250, r ? 390 : 360)} j={j} s={5 + i + r * 2} k={d * 1.4 - 0.4} w={4} o={0.7} />))}
      <rect x={300} y={430} width={480} height={104} fill={K.film} /><Sc p={rect(300, 430, 480, 104)} j={j} s={12} k={d} w={6} /><Cut x={540} y={504} size={62} o={d} solid>أكاديمية الفنون</Cut>
      <g><Sheet x={lerp(540, 250, o)} y={860} w={lerp(20, 580, o)} h={400} j={j} s={30} k={o} /><Sc p={[[540, 860], [540, 1260]]} j={j} s={33} k={o} w={6} /></g>
    </g>
  );
};
const Hidden: P = ({t, j}) => {
  const m = at('hidden', 0.6), a = prog(t, at('hidden', 0.24), at('hidden', 0.34), easeOut), b = prog(t, at('hidden', 0.46), at('hidden', 0.56), easeOut), s = prog(t, L.hidden.start - 0.1, at('hidden', 0.2), easeInOut);
  if (t < m) {
    return (
      <g>
        <Sc p={[[980, 1330], [700, 1330], [700, 1040], [400, 1040], [400, 750], [110, 750]]} j={j} s={3} k={s} w={12} />
        <Cut x={840} y={1280} size={190} o={band(s, 0.1, 0.3)}>1</Cut><Cut x={550} y={990} size={190} o={band(s, 0.5, 0.7)}>2</Cut>
        <Sc p={[[770, 1010], [820, 1070], [930, 920]]} j={j} s={8} k={a} w={24} /><X x={550} y={700} r={105} k={b} j={j} s={14} w={24} />
      </g>
    );
  }
  const f1 = prog(t, m + 0.2, m + 0.8, easeInOut), f2 = prog(t, m + 0.8, m + 1.35, easeInOut), dn = prog(t, m + 1.45, m + 2.2, easeInOut), h = lerp(600, 300, f1), w = lerp(440, 220, f2), y = lerp(520, 900, dn);
  return (
    <g>
      <g><Sheet x={540 - w / 2} y={y} w={w} h={h} j={j} s={2} />{f1 < 0.5 && <X x={540} y={y + h / 2} r={130 * (1 - f1)} k={1} j={j} s={9} w={18} />}{f1 > 0 && <Sc p={[[540 - w / 2, y + h * 0.5], [540 + w / 2, y + h * 0.5]]} j={j} s={6} k={f1} w={4} o={0.6} />}</g>
      <path d="M330 1010 H750 V1300 Q540 1420 330 1300Z" fill={K.film} /><Sc p={[[330, 1010], [750, 1010], [750, 1290], [660, 1350], [540, 1376], [420, 1350], [330, 1290], [330, 1010]]} j={j} s={20} k={prog(t, m, m + 0.6)} w={9} /><Sc p={[[330, 1066], [750, 1066]]} j={j} s={21} k={prog(t, m + 0.3, m + 0.8)} w={4} o={0.7} />
      <Sc p={[[150, 440], [190, 900], [170, 1400]]} j={j} s={22} k={prog(t, m, m + 0.7)} w={7} /><Sc p={[[930, 440], [890, 900], [915, 1400]]} j={j} s={23} k={prog(t, m, m + 0.7)} w={7} />
      {[560, 780, 1000].map((yy, i) => <circle key={yy} cx={880} cy={yy} r={15} fill="none" stroke={K.white} strokeWidth={5} opacity={prog(t, m + 0.4 + i * 0.1, m + 0.6 + i * 0.1) * 0.7} />)}
    </g>
  );
};
const Again: P = ({t, j}) => {
  const y = lerp(1907, 1908, prog(t, L.again.start, at('again', 0.3)));
  return (
    <g>
      <Sc p={rect(170, 520, 740, 640)} j={j} s={1} w={9} /><X x={540} y={840} r={260} k={1} j={j} s={70} w={20} /><X x={565} y={835} r={320} k={prog(t, at('again', 0.6), at('again', 0.76), easeOut)} j={j} s={90} w={36} />
      <rect x={350} y={1180} width={380} height={190} fill={K.film} /><Cut x={540} y={1340} size={190} solid={y > 1907.5}>{y > 1907.5 ? '1908' : '1907'}</Cut>
    </g>
  );
};
const Poor: P = ({t, j}) => {
  const m1 = at('poor', 0.2), m2 = at('poor', 0.52);
  if (t < m1) return (
    <g>{Array.from({length: 6}, (_, i) => { const u = Math.max(0, t - L.poor.start - 0.1 - i * 0.16), y = 700 + (i % 2) * 130 + 1500 * u * u, x = 250 + i * 116; return y < 1420 && <g key={i}><ellipse cx={x} cy={y} rx={56 * Math.abs(Math.cos(u * 9)) + 4} ry={56} fill={K.film} stroke={K.white} strokeWidth={8} /></g>; })}
      <Sc p={[[200, 1290], [330, 1370], [750, 1370], [880, 1290]]} j={j} s={3} w={10} /></g>
  );
  if (t < m2) return (
    <g>{[0, 1, 2].map((r) => { const k = prog(t, m1 + r * 0.22, m1 + 0.6 + r * 0.22, easeInOut), y = 640 + r * 260; return <g key={r}>{[130, 420, 710].map((x, i) => <g key={x}><Sc p={[[x, y - 90], [x, y + 90], [x, y + 20], [x + 240, y + 20], [x + 240, y + 90]]} j={j} s={r * 9 + i} k={k} w={7} /><Sc p={[[x + 10, y + 16], [x + 14, y - 28], [x + 70, y - 34], [x + 78, y + 16]]} j={j} s={r * 9 + i + 30} k={k} w={5} o={0.8} /><Sc p={[[x + 78, y - 8], [x + 236, y - 10]]} j={j} s={r * 9 + i + 40} k={k} w={5} o={0.8} /></g>)}</g>; })}
      <Sc p={[[500, 430], [540, 480], [580, 430]]} j={j} s={80} w={5} /><circle cx={540} cy={500} r={20} fill={K.amber} opacity={0.8 + rand(j) * 0.2} /></g>
  );
  const k = prog(t, m2 + 0.3, L.poor.end + 0.1, (x) => x);
  return (
    <g>
      <g transform="rotate(4 760 640)"><Sheet x={560} y={470} w={400} h={290} j={j} s={2} /><Facade x={760} y={625} s={0.46} k={1} j={j} seed={100} /><Sc p={rect(890, 488, 50, 60)} j={j} s={5} w={4} /></g>
      <Sheet x={130} y={830} w={680} h={540} j={j} s={7} /><Facade x={470} y={1110} s={0.86} k={k} j={j} seed={100} />
      {k < 1 && <g transform={`translate(${470 + Math.sin(k * 40) * 190} ${lerp(930, 1290, (k * 4) % 1)}) rotate(38)`}><path d="M0 0 L-13 -38 V-260 H13 V-38Z" fill={K.film} stroke={K.white} strokeWidth={6} /></g>}
    </g>
  );
};
const Copy: P = ({t, j}) => {
  const k = prog(t, L.copy.start - 0.1, at('copy', 0.86), (x) => x), z = 1 + 0.1 * prog(t, L.copy.start, L.copy.end + 0.3), q = (i: number) => clamp01(k * 13 - i), v: Pt = [540, 900];
  const ray = (x: number, y: number, r: number): Pt => [lerp(x, v[0], r), lerp(y, v[1], r)];
  return (
    <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
      {[[-40, 420], [1120, 420], [-40, 1420], [1120, 1420], [330, 1420], [750, 1420]].map(([x, y], i) => <Sc key={i} p={[[x, y], ray(x, y, 0.8)]} j={j} s={i} k={q(i * 0.7)} w={i > 3 ? 4 : 8} o={i > 3 ? 0.6 : 1} />)}
      {[0, 0.32, 0.54, 0.69, 0.8].map((r, i) => [-1, 1].map((s) => { const a = ray(s < 0 ? -40 : 1120, 420, r), b = ray(s < 0 ? -40 : 1120, 1420, r); return <Sc key={`${i}${s}`} p={[a, b]} j={j} s={20 + i * 2 + s} k={q(4 + i * 0.6)} w={7 - i} />; }))}
      {[0.06, 0.18, 0.36, 0.44, 0.57, 0.63].map((r, i) => [-1, 1].map((s) => [0.2, 0.45, 0.68].map((h, l) => { const X0 = s < 0 ? -40 : 1120, r2 = r + (0.8 - r) * 0.11, a = ray(X0, lerp(420, 1420, h), r), b = ray(X0, lerp(420, 1420, h), r2), c = ray(X0, lerp(420, 1420, h + 0.15), r2), d = ray(X0, lerp(420, 1420, h + 0.15), r); return <Sc key={`${i}${s}${l}`} p={[a, b, c, d, a]} j={j} s={60 + i * 9 + l + s} k={q(7 + i * 0.5 + l * 0.2)} w={4} o={0.85} />; })))}
      <Sc p={[[455, 985], [455, 800], [540, 710], [625, 800], [625, 985]]} j={j} s={150} k={q(11)} w={5} /><Sc p={arch(505, 880, 70, 105)} j={j} s={151} k={q(11.6)} w={4} />
    </g>
  );
};
const Buyer: P = ({t, j}) => {
  const k = prog(t, L.buyer.start - 0.1, at('buyer', 0.4), easeInOut), n = prog(t, at('buyer', 0.66), at('buyer', 0.76), easeOut);
  return (
    <g>
      <Sc p={rect(130, 640, 820, 640)} j={j} s={1} k={k} w={11} /><Sc p={[[90, 1380], [90, 520], [990, 520], [990, 1380], [90, 1380]]} j={j} s={2} k={k} w={7} />
      {Array.from({length: 10}, (_, i) => <Sc key={i} p={[[90 + i * 90, 640], [90 + i * 90, 560], [180 + i * 90, 560], [180 + i * 90, 640], [135 + i * 90, 668], [90 + i * 90, 640]]} j={j} s={70 + i} k={k * 1.5 - 0.4} w={4} o={0.8} />)}
      {([[180, 740, 260, 210], [480, 720, 180, 250], [700, 750, 210, 190], [190, 1010, 200, 230], [430, 1030, 270, 200], [740, 1000, 170, 240]] as const).map(([x, y, w, h], i) => { const q = prog(t, at('buyer', 0.12 + i * 0.07), at('buyer', 0.26 + i * 0.07), easeOut); return <g key={i}><Sc p={rect(x, y, w, h)} j={j} s={10 + i} k={q} w={8} c={i === 4 ? K.amber : K.white} /><Sc p={rect(x + 18, y + 18, w - 36, h - 36)} j={j} s={20 + i} k={q} w={3} />{i % 3 === 1 ? <Facade x={x + w / 2} y={y + h / 2 + 4} s={w / 900} k={q} j={j} seed={i * 60} /> : <Sc p={[[x + 30, y + h - 40], [x + w * 0.35, y + h * 0.4], [x + w * 0.55, y + h * 0.62], [x + w * 0.75, y + h * 0.35], [x + w - 28, y + h - 44]]} j={j} s={30 + i} k={q} w={4} o={0.8} />}</g>; })}
      <g opacity={n}><rect x={200} y={418} width={680} height={120} fill={K.film} /><Sc p={rect(200, 418, 680, 120)} j={j} s={50} k={n} w={7} c={K.amber} /><Cut x={540} y={502} size={74} solid>صمويل مورجنشترن</Cut></g>
    </g>
  );
};
/** The strip jams between two frames. Only a collar and shoulders are in the gate; the face is cropped by the frame line. */
const Name: P = ({t}) => {
  const jam = t < at('name', 0.28) ? lerp(-900, 0, prog(t, L.name.start - 0.1, at('name', 0.28), easeOut)) : 0;
  return (
    <g transform={`translate(0 ${jam})`}>
      <path d="M0 636 H1080 V690 H0Z" fill="#26221C" />
      <Sc p={[[60, 1410], [120, 1080], [300, 950], [430, 900], [440, 700]]} j={3} s={1} w={9} /><Sc p={[[1020, 1410], [960, 1080], [780, 950], [650, 900], [640, 700]]} j={3} s={2} w={9} />
      <Sc p={[[430, 900], [540, 1080], [650, 900]]} j={3} s={3} w={8} /><Sc p={[[430, 900], [360, 1010], [520, 1410]]} j={3} s={4} w={6} /><Sc p={[[650, 900], [720, 1010], [560, 1410]]} j={3} s={5} w={6} />
      <Sc p={[[60, 420], [300, 520], [520, 480], [800, 560], [1020, 470]]} j={3} s={8} w={3} o={0.4} />
    </g>
  );
};
const COLS = 75, ROWS = 80;
/** 6,000 points, one for every thousand people, in the order they appear. */
const DOTS = (() => {
  const all = Array.from({length: COLS * ROWS}, (_, i) => ({i, o: rand(i * 1.37 + 5)})).sort((a, b) => a.o - b.o), size = 100;
  return Array.from({length: Math.ceil(all.length / size)}, (_, b) => all.slice(b * size, (b + 1) * size).map(({i}) => {
    const x = 70 + (i % COLS) * 12.7, y = 424 + Math.floor(i / COLS) * 12.4, r = 3.1;
    return `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;
  }).join(''));
})();
const Victims: P = ({t}) => {
  const k = prog(t, at('victims', 0.1), at('names', 0.02), (x) => x * x * (3 - 2 * x));
  return <g fill={K.white}>{DOTS.map((d, i) => { const o = clamp01(k * DOTS.length - i); return o > 0 && <path key={i} d={d} opacity={o} />; })}</g>;
};
const Choice: P = ({t, j: j0}) => {
  const calm = band(t, at('choice', 0.3), at('choice', 0.62)), j = calm > 0.9 ? 0 : j0, m = at('choice', 0.62), amp = lerp(3.2, 0.6, calm);
  if (t < m) return (
    <g>{Array.from({length: 12}, (_, i) => { const x = 130 + (i % 3) * 290, y = 450 + Math.floor(i / 3) * 240, a = prog(t, L.choice.start + i * 0.08, L.choice.start + 0.3 + i * 0.08), un = prog(t, at('choice', 0.3) + (i * 5 % 12) * 0.1, at('choice', 0.38) + (i * 5 % 12) * 0.1, easeInOut), w = prog(t, at('choice', 0.38) + (i * 5 % 12) * 0.1, at('choice', 0.5) + (i * 5 % 12) * 0.1); return (
      <g key={i}><Sc p={rect(x, y, 240, 200)} j={j} s={i} k={a} w={6} amp={amp} />{un < 1 && <g opacity={1 - un}><X x={x + 120} y={y + 100} r={66} k={prog(t, L.choice.start + 0.2 + i * 0.09, L.choice.start + 0.4 + i * 0.09)} j={j} s={i + 40} w={13} /></g>}
        {i % 4 === 0 ? <Sc p={[[x + 40, y + 160], [x + 90, y + 60], [x + 140, y + 130], [x + 200, y + 50]]} j={j} s={i + 60} k={w} w={6} c={K.amber} amp={amp} /> : i % 4 === 1 ? <Sc p={Array.from({length: 13}, (_, q): Pt => [x + 120 + Math.cos(q * 0.524) * 60, y + 100 + Math.sin(q * 0.524) * 60])} j={j} s={i + 60} k={w} w={6} c={K.amber} amp={amp} /> : i % 4 === 2 ? <Sc p={[[x + 50, y + 160], [x + 50, y + 90], [x + 120, y + 40], [x + 190, y + 90], [x + 190, y + 160], [x + 50, y + 160]]} j={j} s={i + 60} k={w} w={6} c={K.amber} amp={amp} /> : <g>{[60, 100, 140].map((q) => <Sc key={q} p={[[x + 200, y + q], [x + 40 + q * 0.3, y + q]]} j={j} s={i + q} k={w} w={5} c={K.amber} amp={amp} />)}</g>}</g>); })}</g>
  );
  const k = prog(t, m, m + 1.1, easeInOut), l = prog(t, m + 0.9, m + 1.9, easeInOut);
  return (
    <g>
      <Sc p={[[540, 1400], [540, 1060]]} j={0} s={1} k={k * 2} w={12} amp={0.8} />
      <Sc p={[[540, 1060], [480, 940], [330, 800], [210, 620], [170, 460]]} j={0} s={2} k={k * 2 - 1} w={8} c={K.dim} amp={0.8} /><Sc p={[[540, 1060], [600, 940], [750, 800], [870, 620], [910, 460]]} j={0} s={3} k={k * 2 - 1} w={8} c={K.dim} amp={0.8} />
      <Sc p={[[540, 1060], [600, 940], [750, 800], [870, 620], [910, 460]]} j={0} s={3} k={l} w={14} c={K.amber} amp={0.8} />
      <circle cx={540} cy={1060} r={24 + Math.sin(t * 3) * 3} fill={K.white} opacity={k > 0.5 ? 1 : 0} />
    </g>
  );
};

type T = [string, string, string, number, number, number];
const TITLES: T[] = [
  ['hidden', 'امتحان من مرحلتين', 'A Two-Stage Exam', 0.02, 0.59, 112],
  ['reject', 'مرفوض', 'Rejected', -1, 1.04, 200], ['vienna', 'فيينا، 1907', 'Vienna', 0.02, 1, 170], ['hidden', 'رفضٌ أخفاه', 'A Hidden Failure', 0.6, 1, 150], ['again', 'الرفض الثاني', 'Rejected Again', 0.03, 1, 160],
  ['poor', 'رسومٌ منقولة', 'Copied from Postcards', 0.54, 1, 126], ['buyer', 'أحد زبائنه', 'One of His Buyers', 0.03, 1, 150], ['name', 'أدولف هتلر', 'Adolf Hitler', 0.34, 1.1, 170],
  ['victims', 'ستة ملايين ضحية', 'Six Million Murdered', 0.42, 1.06, 124], ['names', 'ليس عذرًا', 'No Excuse', 0.6, 1.02, 160], ['choice', 'الاختيار', 'The Choice', 0.62, 3, 180],
];
const SCENES: [string, P][] = [['reject', Reject], ['vienna', Vienna], ['hidden', Hidden], ['again', Again], ['poor', Poor], ['copy', Copy], ['buyer', Buyer], ['name', Name], ['victims', Victims], ['names', Victims], ['choice', Choice]];

export const Refused: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts('800 80px Changa');
  const starts = SCENES.map(([id], i) => (i === 0 ? -1 : i === 1 ? tl.ident.start + 0.6 : L[id].start - 0.12)), cur = starts.reduce((k, s, i) => (t >= s ? i : k), 0), id = SCENES[cur][0], S = SCENES[cur][1];
  const still = id === 'victims' || id === 'names' || (id === 'name' && t > at('name', 0.28)), j = still ? 3 : Math.floor(f / 3), calm = id === 'choice' ? 1 - band(t, at('choice', 0.3), at('choice', 0.7)) : 1;
  const run = still ? 0 : (f * 21) % 120, weave = still ? 0 : (rand(j) - 0.5) * 5 * calm, mask = `url(${staticFile(`tarboush/chalk${j % 3}.png`)})`;
  return (
    <AbsoluteFill style={{background: K.film}}>
      {[0, 1, 2].map((i) => <Img key={i} src={staticFile(`tarboush/chalk${i}.png`)} style={{position: 'absolute', width: 1, height: 1, opacity: 0.01}} />)}
      <AbsoluteFill style={still && id !== 'name' ? undefined : {WebkitMaskImage: mask, maskImage: mask, maskSize: '1080px 1920px'}}>
        <svg viewBox={`0 0 ${W} ${H}`}>
          <defs><pattern id="hatch" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform={`rotate(${38 + (j % 3) * 5}) translate(${j * 3} 0)`}><path d="M3 0V13 M8 0V13" stroke={K.white} strokeWidth={5} /></pattern></defs>
          {id !== 'victims' && id !== 'names' && Array.from({length: 17}, (_, i) => [8, W - 40].map((x) => <rect key={`${i}${x}`} x={x} y={i * 120 - 120 + run} width={32} height={58} rx={9} fill="#D9D4C4" opacity={0.85} />))}
          {!still && Array.from({length: 7}, (_, i) => rand(j * 3 + i) > 0.45 && <path key={i} d={`M${60 + rand(j + i * 7) * 960} ${rand(j * 2 + i) * 1900}l${(rand(i + j) - 0.5) * 16} ${30 + rand(j + i * 3) * 260}`} stroke={K.white} strokeWidth={1.5 + rand(i) * 2} opacity={0.4 * calm} />)}
          <g transform={`translate(${weave} ${weave * 0.7})`}><S t={t} j={j} /></g>
          {TITLES.map(([k, ar, en, a, b, size]) => {
            const s = at(k, a), e = at(k, b), n = still && k !== 'name';
            if (t < s || t > e) return null;
            const o = n ? prog(t, s, s + 0.9) : prog(t, s, s + 0.2);
            return <g key={en} opacity={o * (1 - prog(t, e - 0.2, e))}><Cut x={540} y={270} size={size} solid={n}>{ar}</Cut><text x={540} y={370} textAnchor="middle" fontFamily={HAND} fontWeight={800} fontSize={50} letterSpacing={3} fill={k === 'choice' ? K.amber : K.dim}>{en}</text></g>;
          })}
        </svg>
      </AbsoluteFill>
      {t > at('names', 0.05) && t < L.names.end && <div style={{position: 'absolute', left: 0, right: 0, top: 1590, textAlign: 'center', direction: 'rtl', fontFamily: SF.text, fontWeight: 600, fontSize: 40, color: K.dim, opacity: prog(t, at('names', 0.05), at('names', 0.15))}}>كل نقطة تمثّل ألف إنسان</div>}
      <Captions t={t} lines={tl.lines} y={1462} plate={K.film} ink={K.white} hot={still ? K.white : '#F0C46B'} border={still ? undefined : `3px solid ${K.white}`} />
      {t > L.choice.end + 0.3 && <div style={{position: 'absolute', left: 0, right: 0, top: 1462, textAlign: 'center', fontFamily: HAND, fontWeight: 800, color: K.white, fontSize: 84, lineHeight: 1.3, opacity: prog(t, L.choice.end + 0.3, L.choice.end + 0.8)}}>زمن الطربوش<div style={{fontFamily: SF.display, fontWeight: 400, fontSize: 46, color: K.amber}}>@mishirytv</div></div>}
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      {!still && <SeasonGrain frame={f} opacity={0.3 * calm} />}
    </AbsoluteFill>
  );
};
