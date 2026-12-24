import React from 'react';
import {clamp01, easeOut, lerp, prog} from '../../lib';

/** A drafting-office blueprint: white line on Prussian blue, one red pencil, and real paper for documents. */
export const B = {blue: '#1B4B8F', deep: '#123768', dark: '#0C264A', mid: '#3F74B8', pale: '#9FC4EE', line: '#F1F7FF', red: '#FF5B49', paper: '#F3EAD3', ink: '#1A2B45', face: '#DCEAFB', face2: '#B7D2F0', gold: '#FFD27A'};
export const RQ = '"Reem Kufi", sans-serif';
export const ln = {stroke: B.line, strokeWidth: 6, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
const dk = {stroke: B.dark, strokeWidth: 6, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;

export const T: React.FC<{x: number; y: number; size: number; c?: string; o?: number; r?: number; w?: number; anchor?: 'middle' | 'start' | 'end'; children: React.ReactNode}> = ({x, y, size, c = B.line, o, r = 0, w = 700, anchor = 'middle', children}) => (
  <text transform={`translate(${x} ${y}) rotate(${r})`} textAnchor={anchor} direction="rtl" fontFamily={RQ} fontWeight={w} fontSize={size} fill={c} opacity={o}>{children}</text>
);
export const G: React.FC<{x?: number; y?: number; s?: number; k?: number; r?: number; o?: number; children: React.ReactNode}> = ({x = 0, y = 0, s = 1, k = 1, r = 0, o, children}) => k <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * k})`} opacity={o}>{children}</g>;
/** A line that draws itself on. */
export const D: React.FC<{d: string; k?: number; c?: string; w?: number; fill?: string; o?: number}> = ({d, k = 1, c = B.line, w = 6, fill = 'none', o}) => k <= 0.001 ? null : (
  <path d={d} pathLength={1} strokeDasharray={k >= 1 ? undefined : `${k} 2`} fill={k >= 1 ? fill : 'none'} stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" opacity={o} />
);
/** Dimension line with ticks and a label sitting on it. */
export const Dim: React.FC<{a: [number, number]; b: [number, number]; k: number; c?: string; label?: string; size?: number; off?: [number, number]}> = ({a, b, k, c = B.pale, label, size = 44, off = [0, -20]}) => {
  if (k <= 0) return null;
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], h = [(b[0] - a[0]) / 2 * k, (b[1] - a[1]) / 2 * k], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [-(b[1] - a[1]) / L * 18, (b[0] - a[0]) / L * 18];
  return <g stroke={c} strokeWidth={4} strokeLinecap="round"><path d={`M${m[0] - h[0]} ${m[1] - h[1]} L${m[0] + h[0]} ${m[1] + h[1]}`} />{[-1, 1].map((s) => <path key={s} d={`M${m[0] + s * h[0] - n[0]} ${m[1] + s * h[1] - n[1]} l${n[0] * 2} ${n[1] * 2}`} />)}{label && <g stroke="none"><T x={m[0] + off[0]} y={m[1] + off[1]} size={size} c={c} w={600} o={clamp01(k * 2 - 1)}>{label}</T></g>}</g>;
};
/** Red-pencil ring, slightly overdrawn like a hand would. */
export const Ring: React.FC<{x: number; y: number; rx: number; ry: number; k: number}> = ({x, y, rx, ry, k}) => <g transform={`translate(${x} ${y}) rotate(-8)`}><D k={k} c={B.red} w={10} d={`M${-rx * 0.2} ${-ry} C${-rx * 1.3} ${-ry * 0.95} ${-rx * 1.2} ${ry} 0 ${ry} C${rx * 1.25} ${ry * 0.95} ${rx * 1.15} ${-ry * 1.05} ${-rx * 0.35} ${-ry * 0.9}`} /></g>;
export const Stamp: React.FC<{x: number; y: number; k: number; r?: number; w: number; size: number; c?: string; bg?: string; children: React.ReactNode}> = ({x, y, k, r = -8, w, size, c = B.red, bg = B.paper, children}) => k <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lerp(2.2, 1, clamp01(k))})`} opacity={clamp01(k * 1.8)}>
    <rect x={-w / 2} y={-size * 0.8} width={w} height={size * 1.6} rx={8} fill={bg} stroke={c} strokeWidth={11} /><rect x={-w / 2 + 16} y={-size * 0.8 + 16} width={w - 32} height={size * 1.6 - 32} fill="none" stroke={c} strokeWidth={4} /><T x={0} y={size * 0.33} size={size} c={c}>{children}</T>
  </g>
);
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; k: number; tail: [number, number]; size?: number; children: React.ReactNode}> = ({x, y, w, h, k, tail, size = 80, children}) => (
  <G x={x} y={y} k={k}><path d={`M${-w / 2} ${-h / 2} H${w / 2} V${h / 2} H46 L${tail[0]} ${tail[1]} L-34 ${h / 2} H${-w / 2}Z`} fill={B.line} {...dk} /><T x={0} y={size * 0.33} size={size} c={B.deep}>{children}</T></G>
);

/** ---- Tower: base on y=0, 1000 high, in ten removable pieces (index 0 goes first). ---- */
const PROF: [number, number][] = [[0, 250], [90, 205], [200, 160], [300, 118], [400, 92], [520, 62], [650, 42], [790, 26], [920, 16]];
const hw = (y: number) => { const i = Math.max(0, PROF.findIndex(([h]) => h >= y) - 1), [a, u] = PROF[i], [b, v] = PROF[i + 1] ?? PROF[i]; return y >= 920 ? 16 : lerp(u, v, b === a ? 0 : (y - a) / (b - a)); };
/** Lattice panel between two heights; `inner` leaves the leg gap. */
const lattice = (y0: number, y1: number, n: number, side: -1 | 0 | 1, leg = 0) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = lerp(y0, y1, i / n), b = lerp(y0, y1, (i + 1) / n), wa = hw(a), wb = hw(b), la = side ? lerp(leg, leg * 0.62, i / n) : 0, lb = side ? lerp(leg, leg * 0.62, (i + 1) / n) : 0;
    const [o0, i0, o1, i1] = side ? [side * wa, side * (wa - la), side * wb, side * (wb - lb)] : [-wa, wa, -wb, wb];
    d += `M${o0} ${-a} L${i1} ${-b} M${i0} ${-a} L${o1} ${-b} M${o1} ${-b} H${i1} M${o0} ${-a} L${o1} ${-b} M${i0} ${-a} L${i1} ${-b} `;
  }
  return d;
};
export const PIECES: {d: string; c: [number, number]}[] = [
  {d: `M0 -920 V-1000 M-16 -920 H16 M-22 -940 H22 L14 -920 H-14Z M0 -1000 L34 -988 L0 -974`, c: [0, -950]},
  {d: lattice(720, 920, 5, 0), c: [0, -820]}, {d: lattice(540, 720, 4, 0), c: [0, -630]}, {d: lattice(420, 540, 2, 0), c: [0, -480]},
  {d: `M-108 -388 H108 V-420 H-108Z M-96 -388 V-420 M-60 -388 V-420 M-24 -388 V-420 M12 -388 V-420 M48 -388 V-420 M84 -388 V-420`, c: [0, -404]},
  {d: lattice(210, 388, 3, 1, 78), c: [110, -300]}, {d: lattice(210, 388, 3, -1, 78), c: [-110, -300]},
  {d: `M-182 -172 H182 V-210 H-182Z M-150 -172 V-210 M-110 -172 V-210 M-70 -172 V-210 M-30 -172 V-210 M10 -172 V-210 M50 -172 V-210 M90 -172 V-210 M130 -172 V-210 M-138 -24 Q-120 -168 0 -170 Q120 -168 138 -24 M-122 -24 Q-104 -150 0 -152 Q104 -150 122 -24`, c: [0, -180]},
  {d: `${lattice(0, 172, 3, 1, 112)} M262 0 H128 V14 H262Z`, c: [195, -80]}, {d: `${lattice(0, 172, 3, -1, 112)} M-262 0 H-128 V14 H-262Z`, c: [-195, -80]},
];
/** `off(i)` returns null when a piece is gone, or its offset while it is being carried away. */
export const Tower: React.FC<{k?: number; c?: string; w?: number; off?: (i: number) => null | {x: number; y: number; r?: number; o?: number}; ghost?: boolean}> = ({k = 1, c = B.line, w = 4, off, ghost}) => (
  <g>{PIECES.map((p, i) => { const m = off ? off(i) : {x: 0, y: 0}; return <g key={i}>{ghost && <path d={p.d} fill="none" stroke={B.pale} strokeWidth={2.5} strokeDasharray="7 9" opacity={0.4} />}
    {m && <g transform={`translate(${m.x} ${m.y}) rotate(${m.r ?? 0} ${p.c[0]} ${p.c[1]})`} opacity={m.o}><D d={p.d} k={clamp01(k * 2.2 - (9 - i) * 0.12)} c={c} w={w} /></g>}</g>; })}</g>
);

/** ---- People ---- */
export type Who = 'lus' | 'poi' | 'cop' | 'fed' | 'guy';
export type Mood = 'smile' | 'flat' | 'o' | 'sly' | 'mad' | 'sad';
type Face = {who: Who; mood?: Mood; look?: number; talk?: number; blink?: number; blush?: number; hat?: number};
export const Head: React.FC<Face> = ({who, mood = 'smile', look = 0, talk = 0, blink = 0, blush = 0, hat = 0}) => {
  const open = Math.abs(talk) * 22, wide = mood === 'o', e = who === 'poi' ? 22 : 17, fat = who === 'poi';
  return (
    <g>
      <path d="M-32 60 H32 V122 H-32Z" fill={B.face2} {...dk} />
      {[-1, 1].map((s) => <ellipse key={s} cx={s * (fat ? 104 : 84)} cy={8} rx={15} ry={22} fill={B.face} {...dk} />)}
      <path d={fat ? 'M-98 -56 Q0 -92 98 -56 Q118 100 0 106 Q-118 100 -98 -56Z' : 'M-82 -66 H82 V22 Q70 98 0 108 Q-70 98 -82 22Z'} fill={B.face} {...dk} />
      {blush > 0 && [-1, 1].map((s) => <ellipse key={s} cx={s * 62} cy={36} rx={30} ry={20} fill={B.red} opacity={0.75 * blush} />)}
      {[-36, 36].map((x) => <g key={x}><ellipse cx={x} cy={-10} rx={e} ry={(wide ? e * 1.35 : mood === 'sly' ? e * 0.5 : e) * (1 - blink * 0.92)} fill="#fff" {...dk} strokeWidth={5} />{blink < 0.6 && <circle cx={x + look * e * 0.5} cy={-9} r={8} fill={B.dark} />}</g>)}
      <path d={mood === 'sly' ? 'M-62 -42 L-14 -32 M14 -46 Q40 -70 64 -54' : mood === 'mad' ? 'M-64 -56 L-14 -34 M64 -56 L14 -34' : mood === 'sad' ? 'M-62 -34 L-16 -54 M62 -34 L16 -54' : wide ? 'M-60 -62 Q-38 -76 -14 -62 M60 -62 Q38 -76 14 -62' : 'M-60 -46 Q-38 -56 -14 -44 M60 -46 Q38 -56 14 -44'} fill="none" {...dk} strokeWidth={9} />
      <path d="M-4 0 Q-20 28 4 30" fill="none" {...dk} strokeWidth={5} />
      {who === 'lus' && <path d="M52 14 L74 48 M52 34 l14 -6 M60 46 l14 -6" fill="none" stroke={B.mid} strokeWidth={5} strokeLinecap="round" />}
      {open < 5 && !wide && <path d={mood === 'smile' ? 'M-30 62 Q0 86 30 62' : mood === 'sly' ? 'M-24 68 Q14 80 38 54' : mood === 'mad' || mood === 'sad' ? 'M-26 78 Q0 60 26 78' : 'M-22 70 H22'} fill="none" {...dk} />}
      {(open >= 5 || wide) && <ellipse cx={0} cy={72} rx={wide ? 20 : 25} ry={Math.max(open, wide ? 19 : 6)} fill={B.dark} />}
      {who === 'lus' && <g><path d="M-44 48 Q-22 34 -4 44 M44 48 Q22 34 4 44" fill="none" stroke={B.dark} strokeWidth={7} strokeLinecap="round" /><path d="M-88 0 Q-104 -96 -40 -122 Q30 -140 78 -104 Q100 -80 88 0 L78 -44 Q40 -58 -24 -86 Q-60 -72 -76 -44Z" fill={B.dark} stroke={B.mid} strokeWidth={5} strokeLinejoin="round" /><path d="M-24 -86 Q20 -118 72 -88 M-14 -98 Q24 -128 70 -104 M-34 -92 Q-66 -80 -82 -46 M-44 -106 Q-78 -92 -90 -56" fill="none" stroke={B.mid} strokeWidth={4} strokeLinecap="round" /></g>}
      {who === 'poi' && <g><path d="M-66 40 Q-40 22 0 38 Q40 22 66 40 Q52 66 0 52 Q-52 66 -66 40Z" fill={B.mid} {...dk} strokeWidth={5} /><G y={hat}><path d="M-84 -66 Q-92 -160 0 -162 Q92 -160 84 -66Z" fill={B.deep} {...ln} strokeWidth={5} /><path d="M-122 -58 Q0 -30 122 -58 Q126 -78 104 -76 Q0 -56 -104 -76 Q-126 -78 -122 -58Z" fill={B.deep} {...ln} strokeWidth={5} /><path d="M-86 -88 Q0 -70 86 -88" fill="none" stroke={B.red} strokeWidth={12} /></G></g>}
      {who === 'cop' && <g><path d="M-58 48 Q-30 30 0 42 Q30 30 58 48 Q30 58 0 52 Q-30 58 -58 48Z" fill={B.dark} /><path d="M-84 -62 L-78 -132 H78 L84 -62Z" fill={B.deep} {...ln} strokeWidth={5} /><path d="M-96 -60 Q0 -24 96 -60 L84 -74 H-84Z" fill={B.dark} {...ln} strokeWidth={5} /><path d="M-80 -92 H80" stroke={B.gold} strokeWidth={9} /></g>}
      {who === 'fed' && <g><path d="M-78 -66 L-66 -146 Q-30 -170 0 -150 Q30 -170 66 -146 L78 -66Z" fill={B.mid} {...ln} strokeWidth={5} /><path d="M-76 -84 H76" stroke={B.dark} strokeWidth={20} /><path d="M-134 -52 Q0 -26 134 -52 Q120 -80 78 -70 H-78 Q-120 -80 -134 -52Z" fill={B.mid} {...ln} strokeWidth={5} /></g>}
      {who === 'guy' && <path d="M-88 -10 Q-96 -118 0 -120 Q96 -118 88 -10 Q70 -70 0 -72 Q-70 -70 -88 -10Z" fill={B.mid} {...dk} />}
    </g>
  );
};
const Arm: React.FC<{from: [number, number]; to: [number, number]; c: string; bend?: number}> = ({from, to, c, bend = 40}) => {
  const d = `M${from[0]} ${from[1]} Q${(from[0] + to[0]) / 2} ${(from[1] + to[1]) / 2 + bend} ${to[0]} ${to[1]}`;
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={B.line} strokeWidth={60} /><path d={d} stroke={c} strokeWidth={48} /><circle cx={to[0]} cy={to[1]} r={26} fill={B.face} {...dk} /></g>;
};
/** Feet at 0,0, about 640 high. */
export const Man: React.FC<Face & {l?: [number, number]; r?: [number, number]; walk?: number; tilt?: number; back?: React.ReactNode; children?: React.ReactNode}> = ({who, l = [-120, -190], r = [120, -190], walk = 0, tilt = 0, back, children, ...face}) => {
  const c = who === 'lus' ? B.dark : who === 'poi' ? '#2C5C9E' : who === 'cop' ? '#24508C' : who === 'fed' ? '#4C79B4' : B.mid, s = Math.sin(walk), fat = who === 'poi';
  return (
    <g>
      <g fill="none" strokeLinecap="round">{[B.line, c].map((q, i) => <path key={q} d={`M-38 -70 L${-42 + s * 60} -6 M38 -70 L${42 - s * 60} -6`} stroke={q} strokeWidth={i ? 34 : 46} />)}<path d={`M${-70 + s * 60} 6 h54 M${16 - s * 60} 6 h54`} stroke={B.line} strokeWidth={26} /></g>
      <g transform={`rotate(${tilt} 0 -60)`}>
        {back}
        <path d={fat ? 'M-86 -398 Q0 -428 86 -398 Q170 -210 104 -44 H-104 Q-170 -210 -86 -398Z' : 'M-84 -398 Q0 -430 84 -398 L88 -140 L104 -44 H-104 L-88 -140Z'} fill={c} {...ln} />
        {who === 'lus' && <g><path d="M-40 -414 L0 -230 L40 -414Z" fill={B.line} /><path d="M-46 -414 L-62 -330 L0 -200 L62 -330 L46 -414" fill="none" {...ln} strokeWidth={5} /><path d="M0 -384 L-38 -404 V-364Z M0 -384 L38 -404 V-364Z" fill={B.red} {...dk} strokeWidth={4} /><path d="M-64 -300 l26 -10 l10 26 l-26 8Z" fill={B.red} /></g>}
        {fat && <g><path d="M-34 -414 L0 -330 L34 -414Z" fill={B.line} /><path d="M0 -330 V-60" {...ln} strokeWidth={4} />{[-270, -200, -130].map((y) => <circle key={y} cx={16} cy={y} r={8} fill={B.gold} />)}<path d="M20 -236 Q80 -190 128 -240" fill="none" stroke={B.gold} strokeWidth={6} /></g>}
        {who === 'fed' && <g><path d="M-30 -414 L0 -340 L30 -414Z" fill={B.line} /><path d="M-46 -414 L-70 -330 L0 -250 L70 -330 L46 -414 M0 -250 V-50 M-92 -190 H92" fill="none" {...ln} strokeWidth={5} /><rect x={-20} y={-206} width={40} height={32} fill={B.gold} /></g>}
        {who === 'cop' && <g>{[-360, -290, -220].map((y) => <g key={y}><circle cx={-28} cy={y} r={8} fill={B.gold} /><circle cx={28} cy={y} r={8} fill={B.gold} /></g>)}<path d="M-90 -150 H90" stroke={B.line} strokeWidth={16} /></g>}
        <G y={-506}><Head who={who} {...face} /></G>
        <Arm from={[fat ? -92 : -74, -366]} to={l} c={c} /><Arm from={[fat ? 92 : 74, -366]} to={r} c={c} />
        {children}
      </g>
    </g>
  );
};
export const Case: React.FC = () => <g><path d="M-30 -58 V-78 H30 V-58" fill="none" {...ln} /><rect x={-86} y={-58} width={172} height={116} rx={12} fill={B.deep} {...ln} /><path d="M-86 -14 H86 M-46 -58 V58 M46 -58 V58" {...ln} strokeWidth={4} /></g>;
export const Bill: React.FC<{c?: string}> = ({c = B.paper}) => <g><rect x={-92} y={-46} width={184} height={92} rx={4} fill={c} {...dk} strokeWidth={5} /><rect x={-80} y={-34} width={160} height={68} fill="none" stroke={B.mid} strokeWidth={3} /><ellipse rx={24} ry={28} fill="none" stroke={B.mid} strokeWidth={4} /><text y={15} textAnchor="middle" fontFamily={RQ} fontWeight={700} fontSize={42} fill={B.ink}>$</text></g>;
export const Bag: React.FC = () => <g><path d="M-34 -70 Q0 -52 34 -70 L52 -104 H-52Z" fill={B.gold} {...dk} /><path d="M-34 -70 Q-116 10 -92 66 Q-80 96 0 96 Q80 96 92 66 Q116 10 34 -70 Q0 -52 -34 -70Z" fill={B.gold} {...dk} /><path d="M-40 -68 Q0 -50 40 -68" fill="none" stroke={B.red} strokeWidth={11} strokeLinecap="round" /></g>;
export const Envelope: React.FC = () => <g><rect x={-80} y={-52} width={160} height={104} fill={B.paper} {...dk} strokeWidth={5} /><path d="M-80 -52 L0 14 L80 -52" fill="none" {...dk} strokeWidth={5} /><circle cx={0} cy={10} r={15} fill={B.red} /></g>;
export const wipe = (t: number, a: number, d = 0.7) => prog(t, a, a + d, easeOut);
