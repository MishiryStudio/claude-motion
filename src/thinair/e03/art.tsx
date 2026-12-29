import React from 'react';
import {clamp01, easeOut, lerp, prog, rand} from '../../lib';

/** An engraved sea chart of the 1820s: sepia line on vellum, thin watercolour washes, nothing brighter than sealing wax. */
export const V = {paper: '#EBDCB6', sea: '#D9D2B0', land: '#F1E5C4', ink: '#39291D', soft: '#8A7253', wax: '#B8402F', rose: '#D58A72', sage: '#8FA97F', ochre: '#D7A03C', blue: '#4F7480', navy: '#2F4654', skin: '#F2D9B4', white: '#FBF4DF'};
export const AR = '"Aref Ruqaa", serif', EN = '"Instrument Serif", serif';
export const ik = {stroke: V.ink, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
export type P2 = [number, number];

export const T: React.FC<{x: number; y: number; size: number; c?: string; o?: number; r?: number; anchor?: 'middle' | 'start' | 'end'; halo?: string; children: React.ReactNode}> = ({x, y, size, c = V.ink, o, r = 0, anchor = 'middle', halo, children}) => (
  <text transform={`translate(${x} ${y}) rotate(${r})`} textAnchor={anchor} direction="rtl" fontFamily={AR} fontWeight={700} fontSize={size} fill={c} opacity={o} stroke={halo} strokeWidth={halo ? 14 : 0} paintOrder="stroke" strokeLinejoin="round">{children}</text>
);
export const E: React.FC<{x: number; y: number; size: number; c?: string; o?: number; r?: number; halo?: string; children: React.ReactNode}> = ({x, y, size, c = V.ink, o, r = 0, halo, children}) => (
  <text transform={`translate(${x} ${y}) rotate(${r})`} textAnchor="middle" fontFamily={EN} fontStyle="italic" fontSize={size} fill={c} opacity={o} stroke={halo} strokeWidth={halo ? 12 : 0} paintOrder="stroke">{children}</text>
);
export const G: React.FC<{x?: number; y?: number; s?: number; k?: number; r?: number; o?: number; children: React.ReactNode}> = ({x = 0, y = 0, s = 1, k = 1, r = 0, o, children}) => k <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * k})`} opacity={o}>{children}</g>;
export const D: React.FC<{d: string; k?: number; c?: string; w?: number; fill?: string; o?: number}> = ({d, k = 1, c = V.ink, w = 5, fill = 'none', o}) => k <= 0.001 ? null : (
  <path d={d} pathLength={1} strokeDasharray={k >= 1 ? undefined : `${k} 2`} fill={k >= 1 ? fill : 'none'} stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" opacity={o} />
);
export const wipe = (t: number, a: number, d = 0.5) => prog(t, a, a + d, easeOut);
/** Engraver's hatching, used as a second fill over a tint. */
export const Defs: React.FC = () => (
  <defs>
    <pattern id="h1" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0 H9" stroke={V.ink} strokeWidth={2.4} /></pattern>
    <pattern id="h2" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><path d="M0 0 H13" stroke={V.ink} strokeWidth={2} /></pattern>
    <pattern id="h3" width={10} height={10} patternUnits="userSpaceOnUse"><path d="M0 0 H10" stroke={V.ink} strokeWidth={1.8} /></pattern>
  </defs>
);
/** Tinted shape with a hatched shadow side. */
export const Sh: React.FC<{d: string; c: string; hatch?: string; o?: number; w?: number; id?: string}> = ({d, c, hatch, o = 0.45, w = 5}) => <g><path d={d} fill={c} {...ik} strokeWidth={w} />{hatch && <path d={hatch} fill="url(#h1)" opacity={o} />}</g>;

/* ---------- the chart ---------- */
/** Midpoint displacement: a straight outline becomes a coast. */
const coast = (pts: P2[], seed: number, rough = 0.32, steps = 4) => {
  let p = pts;
  for (let s = 0; s < steps; s++) p = p.flatMap((a, i) => { const b = p[(i + 1) % p.length], dx = b[0] - a[0], dy = b[1] - a[1], q = (rand(seed + i * 7.3 + s * 91) - 0.5) * rough; return [a, [(a[0] + b[0]) / 2 - dy * q, (a[1] + b[1]) / 2 + dx * q] as P2]; });
  return p;
};
const path = (p: P2[]) => `M${p.map(([x, y]) => `${x.toFixed(0)} ${y.toFixed(0)}`).join('L')}Z`;
const RAW: {id: string; tint: string; pts: P2[]}[] = [
  {id: 'ca', tint: V.sage, pts: [[-1700, 1500], [-900, 1500], [-300, 1330], [-40, 1480], [-120, 1900], [-190, 2350], [-90, 2620], [260, 2590], [700, 2560], [1150, 2600], [1560, 2690], [1640, 2950], [1520, 3400], [1480, 3900], [1800, 4200], [2300, 4250], [2800, 4600], [2900, 5400], [-1700, 5400]]},
  {id: 'na', tint: V.ochre, pts: [[1800, -900], [1500, 100], [1100, 400], [900, 800], [690, 1230], [560, 900], [-200, 900], [-900, 1120], [-1700, 1100], [-1700, -900]]},
  {id: 'cuba', tint: V.rose, pts: [[420, 1560], [900, 1600], [1360, 1880], [1200, 1950], [760, 1740]]},
  {id: 'hisp', tint: V.sage, pts: [[1560, 1950], [1900, 1930], [2080, 2080], [1800, 2140], [1580, 2110]]},
  {id: 'gb', tint: V.rose, pts: [[3700, -420], [3980, -300], [3930, 60], [4230, 420], [4260, 660], [4460, 800], [4400, 1130], [4100, 1220], [3780, 1230], [3460, 1360], [3660, 1090], [3560, 800], [3740, 520], [3600, 180]]},
  {id: 'ie', tint: V.sage, pts: [[3180, 420], [3420, 380], [3470, 700], [3300, 900], [3060, 840]]},
  {id: 'eu', tint: V.ochre, pts: [[4560, 1440], [4180, 1620], [3760, 1760], [4060, 2060], [4010, 2520], [3500, 2560], [3420, 3080], [3700, 3260], [4200, 3080], [4500, 2720], [5300, 2700], [6900, 2800], [6900, 700], [5300, 900]]},
  {id: 'af', tint: V.rose, pts: [[3500, 3560], [4300, 3380], [5400, 3480], [6900, 3500], [6900, 5400], [3300, 5400], [3000, 4600]]},
];
const LANDS = RAW.map((l, i) => { const p = coast(l.pts, i * 17 + 3); return {...l, p, d: path(p)}; });
const inside = (p: P2[], x: number, y: number) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const HILLS = Array.from({length: 620}, (_, i) => ({x: -1500 + rand(i) * 8200, y: -700 + rand(i + 900) * 5900, k: rand(i + 77)})).filter((h) => LANDS.some((l) => inside(l.p, h.x, h.y) && inside(l.p, h.x + 50, h.y - 50) && inside(l.p, h.x - 50, h.y + 30))).sort((a, b) => a.y - b.y);
const Hill: React.FC<{k: number}> = ({k}) => k < 0.6
  ? <g><path d="M-34 0 Q-14 -46 0 -50 Q16 -44 38 0" fill={V.land} stroke={V.soft} strokeWidth={3.5} strokeLinecap="round" /><path d="M6 -44 L14 -4 M14 -36 L24 -4 M-2 -40 L2 -12" stroke={V.soft} strokeWidth={2.5} strokeLinecap="round" /></g>
  : <g stroke={V.soft} strokeWidth={3} fill={V.land}><path d="M0 0 V-20" /><path d="M-14 -16 Q-16 -44 0 -46 Q16 -44 14 -16Z" /><path d="M26 6 V-10 M14 -8 Q12 -30 26 -32 Q40 -30 38 -8Z" /></g>;
export const Rose: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={150} fill={V.sea} {...ik} /><circle r={134} fill="none" stroke={V.ink} strokeWidth={2.5} />
    <g transform={`rotate(${Math.sin(t * 0.8) * 2})`}>{Array.from({length: 16}, (_, i) => { const r = i % 4 === 0 ? 215 : i % 2 === 0 ? 150 : 96; return <g key={i} transform={`rotate(${i * 22.5})`}><path d={`M0 ${-r} L20 -34 L0 0Z`} fill={V.land} {...ik} strokeWidth={3} /><path d={`M0 ${-r} L-20 -34 L0 0Z`} fill={i % 4 === 0 ? V.wax : V.blue} {...ik} strokeWidth={3} /></g>; })}<circle r={20} fill={V.ochre} {...ik} strokeWidth={4} /></g>
  </g>
);
const ROSES: [number, number, number][] = [[2550, 760, 1], [2650, 3500, 1.1], [300, 2150, 0.5]];
export const Chart: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-1700} y={-900} width={8600} height={6300} fill={V.sea} />
    <g stroke={V.soft} strokeWidth={2.5} opacity={0.42}>{ROSES.map(([x, y]) => Array.from({length: 16}, (_, i) => { const a = (i * Math.PI) / 16; return <path key={`${x}${i}`} d={`M${x - Math.cos(a) * 7000} ${y - Math.sin(a) * 7000} L${x + Math.cos(a) * 7000} ${y + Math.sin(a) * 7000}`} />; }))}</g>
    {([[128, V.soft], [124, V.sea], [90, V.soft], [85, V.sea], [56, V.ink], [51, V.sea], [28, V.ink], [22, V.sea]] as [number, string][]).map(([w, c], i) => <g key={i} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round">{LANDS.map((l) => <path key={l.id} d={l.d} />)}</g>)}
    {LANDS.map((l) => <g key={l.id}><clipPath id={`c-${l.id}`}><path d={l.d} /></clipPath><path d={l.d} fill={V.land} /><g clipPath={`url(#c-${l.id})`}><path d={l.d} fill="none" stroke={l.tint} strokeWidth={150} opacity={0.22} /><path d={l.d} fill="none" stroke={l.tint} strokeWidth={56} opacity={0.45} /></g><path d={l.d} fill="none" {...ik} strokeWidth={6} /></g>)}
    {HILLS.map((h, i) => <g key={i} transform={`translate(${h.x} ${h.y})`} opacity={0.75}><Hill k={h.k} /></g>)}
    {ROSES.map(([x, y, s]) => <Rose key={x} x={x} y={y} s={s} t={t} />)}
    <T x={2700} y={1720} size={190} c={V.soft} r={-9}>المحيط الأطلسي</T><E x={2730} y={1850} size={90} c={V.soft} r={-9}>Atlantic Ocean</E>
    <T x={900} y={2290} size={92} c={V.soft} r={5}>البحر الكاريبي</T>
    <T x={-420} y={2330} size={74} c={V.ink}>بليز</T><circle cx={-240} cy={2330} r={15} fill={V.wax} {...ik} />
  </g>
);

/* ---------- Poyais ---------- */
const PO = coast([[430, 2440], [1700, 2440], [1720, 2900], [1520, 3260], [1060, 3400], [600, 3290], [480, 2950]], 88, 0.16, 3);
const PD = path(PO);
export const House: React.FC<{c?: string}> = ({c = V.white}) => <g><path d="M-34 0 V-44 H34 V0Z" fill={c} {...ik} strokeWidth={4} /><path d="M-44 -42 L0 -80 L44 -42Z" fill={V.wax} {...ik} strokeWidth={4} /><path d="M-8 0 V-24 H8 V0" fill={V.ink} /><path d="M12 -44 V0 H34 V-44Z" fill="url(#h1)" opacity={0.4} /></g>;
export const Palace: React.FC<{t: number}> = ({t}) => <g><path d="M-120 0 V-84 H120 V0Z" fill={V.white} {...ik} /><path d="M-52 -84 Q-52 -150 0 -154 Q52 -150 52 -84Z" fill={V.ochre} {...ik} /><path d="M-138 -84 H138 V-100 H-138Z" fill={V.white} {...ik} strokeWidth={4} />{[-96, -58, -20, 20, 58, 96].map((x) => <path key={x} d={`M${x} -84 V0`} {...ik} strokeWidth={7} />)}<path d="M60 -84 H120 V0 H60Z" fill="url(#h1)" opacity={0.4} /><path d="M0 -154 V-240" {...ik} /><path d={`M0 -240 q30 ${-10 + Math.sin(t * 5) * 8} 58 0 t44 0 V-190 q-22 10 -44 0 t-58 0Z`} fill={V.sage} {...ik} strokeWidth={4} /></g>;
export const Pier: React.FC = () => <g><path d="M-70 0 H70 M-50 0 V34 M0 0 V34 M50 0 V34" {...ik} strokeWidth={8} fill="none" /><path d="M-14 -6 V-60 h34 v18 h-20 V-6" fill={V.ochre} {...ik} strokeWidth={4} /></g>;
export const CLAIM = PD;
/** The invented territory, in world coordinates. `k` washes it in, `rub` 0..1 rubs it out, leaving the engraver's ghost. */
const RUB: P2[] = [[420, 2620], [1700, 2560], [420, 2790], [1720, 2800], [420, 2980], [1700, 3020], [440, 3170], [1640, 3230], [560, 3380], [1400, 3440]];
const RL = RUB.slice(1).reduce<number[]>((a, p, i) => [...a, a[i] + Math.hypot(p[0] - RUB[i][0], p[1] - RUB[i][1])], [0]);
export const rubAt = (k: number): P2 => { const d = k * RL[RL.length - 1], i = Math.min(RL.length - 2, Math.max(0, RL.findIndex((x) => x >= d) - 1)), u = clamp01((d - RL[i]) / (RL[i + 1] - RL[i])); return [lerp(RUB[i][0], RUB[i + 1][0], u), lerp(RUB[i][1], RUB[i + 1][1], u)]; };
export const Country: React.FC<{t: number; k: number; rub: number}> = ({t, k, rub}) => k <= 0 ? null : (
  <g>
    <g clipPath="url(#c-ca)" opacity={0.75 * clamp01(rub * 3)}><path d={PD} fill="none" stroke={V.soft} strokeWidth={6} strokeDasharray="18 20" /></g>
    {rub < 1 && <g>
      <mask id="rub" maskUnits="userSpaceOnUse" x={200} y={2300} width={1800} height={1300}><rect x={200} y={2300} width={1800} height={1300} fill="#fff" /><path d={`M${RUB.map((p) => p.join(' ')).join('L')}`} fill="none" stroke="#000" strokeWidth={236} strokeLinejoin="round" pathLength={1} strokeDasharray={`${rub} 2`} opacity={rub > 0 ? 1 : 0} /></mask>
      <g mask="url(#rub)"><g clipPath="url(#c-ca)"><path d={PD} fill={V.land} /><path d={PD} fill={V.rose} opacity={0.55 * clamp01(k * 1.5)} /><path d={PD} fill="none" stroke={V.wax} strokeWidth={60} opacity={0.3 * k} /><D d={PD} k={k} c={V.wax} w={10} /></g>
        <G x={1030} y={3000} k={clamp01(k * 2 - 0.8)}><T x={0} y={0} size={210} halo={V.land}>بويايس</T><E x={0} y={96} size={92} halo={V.land}>Poyais</E></G>
        <G x={680} y={2770} s={1.25} k={clamp01(k * 3 - 1)}><House /><g transform="translate(86 14)"><House c={V.ochre} /></g><g transform="translate(-80 20)"><House /></g></G>
        <G x={1320} y={2790} s={1.05} k={clamp01(k * 3 - 1.4)}><Palace t={t} /></G>
        <G x={900} y={3290} s={1.1} k={clamp01(k * 3 - 1.7)}><House /><g transform="translate(90 6)"><House /></g></G>
        <G x={960} y={2590} s={1.1} k={clamp01(k * 3 - 1.9)}><Pier /></G>
      </g></g>}
    {rub > 0 && rub < 1 && (() => { const [x, y] = rubAt(rub); return <g transform={`translate(${x} ${y}) rotate(${-24 + Math.sin(t * 40) * 6})`}><rect x={-110} y={-64} width={220} height={128} rx={26} fill="#6B5A4C" {...ik} strokeWidth={7} /><rect x={-110} y={-64} width={70} height={128} rx={26} fill={V.white} opacity={0.35} /><path d="M20 -58 H92 V58 H20Z" fill="url(#h1)" opacity={0.5} /></g>; })()}
    {rub > 0 && Array.from({length: 26}, (_, i) => { const at = (i + 0.5) / 26; if (rub < at) return null; const [x, y] = rubAt(at); return <path key={i} d={`M${x + (rand(i) - 0.5) * 260} ${y + 60 + rand(i + 5) * 60} q14 -12 30 0 t26 4`} fill="none" stroke="#6B5A4C" strokeWidth={9} strokeLinecap="round" opacity={0.8} />; })}
  </g>
);

/* ---------- people ---------- */
export type Who = 'mac' | 'man' | 'wife' | 'kid' | 'banker' | 'judge' | 'clerk';
export type Mood = 'smile' | 'flat' | 'o' | 'sly' | 'sad' | 'down';
type Face = {who: Who; mood?: Mood; look?: number; talk?: number; blink?: number};
export const Crown: React.FC = () => <g><path d="M-74 0 L-90 -74 L-44 -40 L0 -96 L44 -40 L90 -74 L74 0Z" fill={V.ochre} {...ik} /><path d="M-74 0 H74 V22 H-74Z" fill={V.wax} {...ik} />{[-90, 0, 90].map((x) => <circle key={x} cx={x} cy={x ? -80 : -102} r={11} fill={V.white} {...ik} strokeWidth={4} />)}</g>;
export const Bicorne: React.FC = () => <g><path d="M-138 6 Q-104 -92 0 -104 Q104 -92 138 6 Q70 -22 0 -20 Q-70 -22 -138 6Z" fill={V.navy} {...ik} /><path d="M-128 2 Q-96 -76 0 -88 Q96 -76 128 2" fill="none" stroke={V.ochre} strokeWidth={9} /><path d="M40 -88 q-8 -70 44 -104 q38 10 30 50 q-14 44 -74 54Z" fill={V.white} {...ik} strokeWidth={4} /><path d="M50 -96 q20 -50 46 -72 M62 -94 q24 -30 44 -44" fill="none" stroke={V.soft} strokeWidth={3} /><circle cx={34} cy={-62} r={17} fill={V.wax} {...ik} strokeWidth={4} /></g>;
export const Head: React.FC<Face> = ({who, mood = 'smile', look = 0, talk = 0, blink = 0}) => {
  const open = Math.abs(talk) * 20, o = mood === 'o', lid = mood === 'sly' ? 0.55 : mood === 'down' ? 0.25 : o ? 1.3 : 1, hair = who === 'mac' ? '#7A4326' : who === 'wife' ? '#8A5A2B' : who === 'kid' ? '#B07A35' : '#4A382B';
  return (
    <g>
      <path d="M-26 48 H26 V110 H-26Z" fill={V.skin} {...ik} /><path d="M-26 74 H26 V96 H-26Z" fill="url(#h3)" opacity={0.5} />
      <path d="M-70 -40 Q-74 -104 0 -106 Q74 -104 70 -40 Q74 40 34 72 Q0 92 -34 72 Q-74 40 -70 -40Z" fill={V.skin} {...ik} />
      <path d="M44 -90 Q74 -70 70 -40 Q74 40 34 72 Q54 0 44 -90Z" fill="url(#h1)" opacity={0.32} />
      {[-1, 1].map((s) => <path key={s} d={`M${s * 70} -30 q${s * 20} -8 ${s * 18} 14 q${s * -2} 18 ${s * -18} 14Z`} fill={V.skin} {...ik} strokeWidth={4} />)}
      {who !== 'wife' && who !== 'judge' && who !== 'kid' && [-1, 1].map((s) => <path key={s} d={`M${s * 72} -52 Q${s * 78} 10 ${s * 46} 40 Q${s * 50} 0 ${s * 52} -50Z`} fill={hair} {...ik} strokeWidth={3} />)}
      {who === 'kid' && <path d="M-72 -34 Q-82 -112 0 -114 Q82 -112 72 -34 Q50 -66 16 -68 Q-20 -84 -72 -34Z" fill={hair} {...ik} />}
      {[-28, 28].map((x) => <g key={x}><ellipse cx={x} cy={-22} rx={14} ry={Math.max(1.5, 13 * lid * (1 - blink * 0.92))} fill={V.white} {...ik} strokeWidth={3.5} />{blink < 0.6 && <circle cx={x + look * 7} cy={mood === 'down' ? -18 : -21} r={6.5} fill={V.ink} />}</g>)}
      <path d={mood === 'sly' ? 'M-48 -46 L-12 -40 M10 -52 Q30 -72 50 -54' : mood === 'sad' || mood === 'down' ? 'M-48 -42 L-14 -56 M48 -42 L14 -56' : o ? 'M-48 -60 Q-28 -74 -10 -60 M48 -60 Q28 -74 10 -60' : 'M-48 -48 Q-28 -58 -10 -48 M48 -48 Q28 -58 10 -48'} fill="none" {...ik} strokeWidth={7} />
      <path d="M-2 -22 Q-8 0 -20 14 Q-10 24 8 18" fill="none" {...ik} strokeWidth={4.5} />
      {who === 'mac' && <path d="M-34 32 Q-16 20 0 28 Q16 20 34 32 Q16 40 0 36 Q-16 40 -34 32Z" fill={hair} {...ik} strokeWidth={3} />}
      {open < 4 && !o && <path d={mood === 'smile' ? 'M-22 46 Q0 64 24 44' : mood === 'sly' ? 'M-18 50 Q10 60 32 38' : mood === 'flat' ? 'M-18 50 H18' : 'M-20 56 Q0 42 20 56'} fill="none" {...ik} />}
      {(open >= 4 || o) && <ellipse cy={51} rx={o ? 13 : 17} ry={Math.max(open * 0.8, o ? 14 : 5)} fill={V.ink} />}
      {who === 'mac' && <G y={-70}><Bicorne /></G>}
      {(who === 'banker' || who === 'man') && <g><path d={who === 'banker' ? 'M-66 -76 L-74 -204 Q0 -222 74 -204 L66 -76Z' : 'M-66 -76 L-60 -160 Q0 -178 60 -160 L66 -76Z'} fill={who === 'banker' ? '#4A3D35' : '#8E6B45'} {...ik} /><path d="M28 -84 L34 -206 L74 -204 L66 -80Z" fill="url(#h1)" opacity={0.6} /><path d="M-108 -70 Q0 -44 108 -70 Q100 -92 66 -84 Q0 -68 -66 -84 Q-100 -92 -108 -70Z" fill={who === 'banker' ? '#4A3D35' : '#8E6B45'} {...ik} /></g>}
      {who === 'wife' && <g><path d="M-70 10 Q-112 -60 -76 -112 Q0 -168 76 -112 Q112 -60 70 10 Q74 -72 0 -78 Q-74 -72 -70 10Z" fill={V.ochre} {...ik} /><path d="M40 -122 Q104 -90 70 10 Q74 -60 40 -122Z" fill="url(#h1)" opacity={0.45} /><path d="M-60 60 Q-30 110 0 92 Q30 110 60 60" fill="none" stroke={V.wax} strokeWidth={9} strokeLinecap="round" /><path d="M-70 -26 Q-60 -72 0 -74 Q60 -72 70 -26 Q36 -56 0 -54 Q-36 -56 -70 -26Z" fill={hair} {...ik} strokeWidth={3} /></g>}
      {who === 'judge' && <path d="M-60 -50 Q-40 -74 0 -74 Q40 -74 60 -50 L74 90 Q104 98 104 60 Q120 40 104 20 Q122 -4 104 -26 Q124 -60 88 -90 Q60 -140 0 -136 Q-60 -140 -88 -90 Q-124 -60 -104 -26 Q-122 -4 -104 20 Q-120 40 -104 60 Q-104 98 -74 90Z" fill={V.white} {...ik} />}
      {who === 'clerk' && <path d="M-72 -34 Q-86 -118 0 -118 Q86 -118 72 -34 Q48 -76 0 -76 Q-48 -76 -72 -34Z" fill={hair} {...ik} />}
    </g>
  );
};
const COAT: Record<Who, string> = {mac: V.navy, man: '#9A7B52', wife: V.rose, kid: V.sage, banker: '#5B4C41', judge: '#4B3530', clerk: V.blue};
const Arm: React.FC<{from: P2; to: P2; c: string; bend?: number; cuff?: string}> = ({from, to, c, bend = 34, cuff}) => { const m: P2 = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + bend], d = `M${from.join(' ')} Q${m.join(' ')} ${to.join(' ')}`, a = Math.atan2(to[1] - m[1], to[0] - m[0]); return <g fill="none" strokeLinecap="round"><path d={d} stroke={V.ink} strokeWidth={50} /><path d={d} stroke={c} strokeWidth={40} /><g transform={`translate(${to.join(' ')}) rotate(${(a * 180) / Math.PI})`}><rect x={-20} y={-25} width={18} height={50} rx={5} fill={cuff ?? V.white} {...ik} strokeWidth={4} /><path d="M-2 -18 Q34 -22 34 0 Q34 20 -2 18Z" fill={V.skin} {...ik} strokeWidth={4} /></g></g>; };
/** Feet at 0,0; about 650 to the top of the head without the hat. */
export const Man: React.FC<Face & {l?: P2; r?: P2; walk?: number; tilt?: number; hat?: boolean; children?: React.ReactNode}> = ({who, l = [-112, -200], r = [112, -200], walk = 0, tilt = 0, children, ...face}) => {
  const c = COAT[who], s = Math.sin(walk), dress = who === 'wife' || who === 'judge', mac = who === 'mac';
  return (
    <g>
      <ellipse cx={0} cy={8} rx={130} ry={16} fill="url(#h3)" opacity={0.6} />
      {!dress && [1, -1].map((q) => <g key={q}><path d={`M${q * 34} -220 L${q * 36 + q * s * 56} -10`} stroke={V.ink} strokeWidth={52} strokeLinecap="butt" /><path d={`M${q * 34} -220 L${q * 36 + q * s * 56} -10`} stroke={mac ? V.white : '#B49A72'} strokeWidth={42} /><path d={`M${q * 35 + q * s * 28 - 26} -110 h52 L${q * 36 + q * s * 56 + 26} 0 H${q * 36 + q * s * 56 - 26 - (q < 0 ? 26 : 0)} v0Z`} fill={V.ink} {...ik} /><path d={`M${q * 36 + q * s * 56 - 26} 2 h${52} q24 4 22 12 h-${84}Z`} fill={V.ink} /></g>)}
      <g transform={`rotate(${tilt} 0 -60)`}>
        <path d={dress ? 'M-66 -400 Q0 -424 66 -400 L62 -300 Q120 -120 136 -4 Q0 22 -136 -4 Q-120 -120 -62 -300Z' : 'M-78 -400 Q0 -426 78 -400 L72 -250 L104 -90 Q60 -70 40 -100 L0 -220 L-40 -100 Q-60 -70 -104 -90 L-72 -250Z'} fill={c} {...ik} />
        <path d={dress ? 'M30 -408 L66 -400 L62 -300 Q120 -120 136 -4 Q100 8 66 10 Q70 -200 30 -300Z' : 'M34 -412 L78 -400 L72 -250 L104 -90 Q60 -70 40 -100 L20 -160 Q52 -260 34 -412Z'} fill="url(#h1)" opacity={0.4} />
        {who === 'wife' && <path d="M-58 -296 H58 M-100 -130 Q0 -96 100 -130 M-116 -70 Q0 -36 116 -70" fill="none" stroke={V.white} strokeWidth={8} />}
        {!dress && <g><path d="M-34 -410 L0 -262 L34 -410Z" fill={V.white} {...ik} strokeWidth={4} /><path d="M-24 -400 Q0 -380 24 -400 L16 -350 L0 -330 L-16 -350Z" fill={mac ? V.ink : V.wax} {...ik} strokeWidth={3} /></g>}
        {mac && <g><path d="M-74 -376 L58 -236 L74 -262 L-52 -398Z" fill={V.sage} {...ik} strokeWidth={4} />{[-1, 1].map((q) => <g key={q}><path d={`M${q * 50} -412 Q${q * 104} -414 ${q * 108} -376 H${q * 56}Z`} fill={V.ochre} {...ik} strokeWidth={4} /><path d={`M${q * 62} -376 v22 M${q * 76} -376 v24 M${q * 90} -376 v24 M${q * 104} -376 v22`} stroke={V.ochre} strokeWidth={7} strokeLinecap="round" /></g>)}{[-350, -310, -270].map((y) => <g key={y}><circle cx={-50} cy={y + 20} r={7} fill={V.ochre} {...ik} strokeWidth={2.5} /><circle cx={50} cy={y + 20 - 40} r={7} fill={V.ochre} {...ik} strokeWidth={2.5} /></g>)}<path d="M50 -262 l9 18 l20 3 l-15 14 l4 20 l-18 -10 l-18 10 l4 -20 l-15 -14 l20 -3Z" fill={V.ochre} {...ik} strokeWidth={3} /></g>}
        {who === 'judge' && <path d="M-20 -404 L-34 -290 H34 L20 -404Z" fill={V.white} {...ik} strokeWidth={4} />}
        <G y={-488}><Head who={who} {...face} /></G>
        <Arm from={[-66, -372]} to={l} c={c} cuff={mac ? V.ochre : undefined} /><Arm from={[66, -372]} to={r} c={c} cuff={mac ? V.ochre : undefined} />
        {children}
      </g>
    </g>
  );
};

/* ---------- things ---------- */
export const Trunk: React.FC = () => <g><path d="M-30 -96 q0 -26 30 -26 t30 26" fill="none" {...ik} strokeWidth={8} /><path d="M-90 0 V-94 H90 V0Z" fill="#A67843" {...ik} /><path d="M30 -94 H90 V0 H30Z" fill="url(#h1)" opacity={0.5} /><path d="M-54 -94 V0 M54 -94 V0" stroke={V.ink} strokeWidth={13} /><rect x={-14} y={-62} width={28} height={26} fill={V.ochre} {...ik} strokeWidth={4} /></g>;
export const Bill: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-170} y={-86} width={340} height={172} fill={V.white} {...ik} /><rect x={-156} y={-72} width={312} height={144} fill="none" stroke={V.blue} strokeWidth={4} /><path d="M-156 -72 h64 v144 h-64Z" fill="url(#h2)" opacity={0.35} /><g transform="translate(-124 14) scale(0.36)"><Crown /></g><E x={34} y={-30} size={36} c={V.ink}>Bank of Poyais</E><E x={34} y={24} size={54} c={V.wax}>One Dollar</E><path d="M-40 52 q20 -16 40 0 t40 0 t40 -2" fill="none" stroke={V.ink} strokeWidth={3.5} /></g>;
/** Guidebook, closed (open 0) to open (1). */
export const Book: React.FC<{open: number; t: number}> = ({open, t}) => (
  <g><path d={`M${-250 * open} -170 H250 V180 H${-250 * open}Z`} fill={V.wax} {...ik} strokeWidth={6} /><path d={`M0 -154 Q120 -180 236 -156 V160 Q120 140 0 164Z`} fill={V.white} {...ik} /><path d="M20 -120 H214 M20 -88 H214 M20 -56 H214 M20 -24 H170" stroke={V.soft} strokeWidth={6} strokeDasharray="50 10 70 12" /><T x={118} y={48} size={42}>دليل بويايس</T><E x={118} y={96} size={34} c={V.soft}>Sketch of Poyais</E>
    <g transform={`scale(${lerp(-1, 1, open)} 1)`}><path d="M0 -154 Q-120 -180 -236 -156 V160 Q-120 140 0 164Z" fill={open > 0.5 ? V.white : V.wax} {...ik} />{open > 0.5 ? <g transform="translate(-118 96) scale(0.72)"><path d="M-130 -190 H130 V20 H-130Z" fill={V.sea} {...ik} /><g transform="translate(0 0) scale(0.8)"><Palace t={t} /></g><path d="M-130 0 H130 V20 H-130Z" fill={V.sage} {...ik} strokeWidth={4} /></g> : <g transform="translate(-118 -20) scale(0.8)"><Crown /></g>}</g></g>
);
export const Ship: React.FC<{t: number; c?: string; seed?: number}> = ({t, c = V.white, seed = 0}) => {
  const b = 12 + Math.sin(t * 2.2 + seed) * 5, sail = (x: number, y: number, w: number, h: number) => <g key={`${x}${y}`}><path d={`M${x - w} ${y} H${x + w} Q${x + w - 8 - b} ${y + h / 2} ${x + w} ${y + h} Q${x} ${y + h + b * 1.6} ${x - w} ${y + h} Q${x - w - b} ${y + h / 2} ${x - w} ${y}Z`} fill={c} {...ik} strokeWidth={4.5} /><path d={`M${x + w * 0.3} ${y} H${x + w} Q${x + w - 8 - b} ${y + h / 2} ${x + w} ${y + h} H${x + w * 0.4}Z`} fill="url(#h1)" opacity={0.3} /></g>;
  return <g>
    <path d="M-120 -40 V-420 M20 -40 V-470 M150 -40 V-390 M-230 -70 L-330 -140" {...ik} strokeWidth={9} fill="none" /><path d="M-330 -140 L-120 -400 M-330 -140 L-120 -260 M20 -460 L-120 -390 M20 -460 L150 -380 M150 -380 L240 -90" {...ik} strokeWidth={2.5} fill="none" />
    <path d="M-316 -142 Q-220 -190 -134 -330 L-150 -130Z" fill={c} {...ik} strokeWidth={4.5} />
    {[sail(-120, -390, 48, 80), sail(-120, -292, 60, 100), sail(-120, -172, 70, 84), sail(20, -440, 52, 86), sail(20, -336, 66, 110), sail(20, -206, 78, 104), sail(150, -364, 42, 76), sail(150, -270, 54, 96)]}
    <path d="M-250 -78 H262 L240 20 Q0 60 -196 20Z" fill="#8B5E34" {...ik} strokeWidth={6} /><path d="M-240 -46 H254 L250 -24 H-226Z" fill={V.white} {...ik} strokeWidth={3} /><path d="M60 -78 H262 L240 20 Q150 40 60 42Z" fill="url(#h1)" opacity={0.5} />{[-180, -110, -40, 30, 100, 170].map((x) => <rect key={x} x={x} y={-42} width={16} height={14} fill={V.ink} />)}
    <path d={`M20 -470 V-510 M20 -510 q24 ${-6 + Math.sin(t * 6 + seed) * 8} 46 0 t30 0 V-482 q-16 8 -30 0 t-46 0Z`} fill={V.wax} {...ik} strokeWidth={3.5} />
  </g>;
};
export const Waves: React.FC<{y: number; t: number; n?: number; sp?: number}> = ({y, t, n = 4, sp = 1}) => <g>{Array.from({length: n}, (_, i) => <path key={i} d={`M-240 ${y + i * 42} ${Array.from({length: 15}, () => 'q26 -34 54 -6 q-16 -2 -18 12 q30 10 64 -6').join(' ')}`} transform={`translate(${((t * (26 + i * 10) * sp) % 100) + (i % 2) * 40} 0)`} fill="none" stroke={i % 2 ? V.blue : V.ink} strokeWidth={4.5} strokeLinecap="round" opacity={0.8} />)}</g>;
export const Palm: React.FC<{t: number; s?: number; seed: number}> = ({t, seed}) => { const w = Math.sin(t * 1.4 + seed) * 3; return <g><path d="M-13 0 Q-30 -160 6 -330 L26 -328 Q0 -160 20 0Z" fill="#A98858" {...ik} strokeWidth={4.5} /><path d="M-16 -50 q18 10 32 0 M-20 -110 q18 10 34 0 M-16 -170 q16 10 32 0 M-8 -230 q16 10 28 0 M2 -286 q12 8 24 0" fill="none" {...ik} strokeWidth={3.5} /><g transform={`translate(16 -330) rotate(${w})`}>{[-172, -140, -104, -66, -30, 4, 36].map((a, i) => <g key={a} transform={`rotate(${a + 0})`}><path d="M0 0 Q90 -64 210 6 Q100 -18 0 10Z" fill={i % 2 ? V.sage : '#6F8C62'} {...ik} strokeWidth={4} /><path d="M50 -22 l10 20 M84 -28 l12 20 M118 -26 l12 18 M150 -16 l10 14" stroke={V.ink} strokeWidth={2.5} /></g>)}</g></g>; };
export const Bush: React.FC<{seed: number}> = ({seed}) => <g>{Array.from({length: 7}, (_, i) => <path key={i} d={`M0 0 Q${(i - 3) * 36 - 14} -${120 + rand(seed + i) * 60} ${(i - 3) * 52} -${140 + rand(seed + i) * 90} Q${(i - 3) * 40 + 22} -80 0 0Z`} fill={i % 2 ? '#7B9569' : V.sage} {...ik} strokeWidth={4} />)}</g>;
export const Coin: React.FC = () => <g><circle r={30} fill={V.ochre} {...ik} strokeWidth={4.5} /><circle r={20} fill="none" stroke={V.ink} strokeWidth={2.5} /><text y={13} textAnchor="middle" fontFamily={EN} fontSize={38} fill={V.ink}>£</text></g>;
export const Sack: React.FC = () => <g><path d="M-26 -60 Q-92 0 -76 52 Q-60 80 0 80 Q60 80 76 52 Q92 0 26 -60 L42 -90 Q0 -76 -42 -90Z" fill="#C9A66B" {...ik} /><path d="M20 -50 Q80 0 76 52 Q60 80 14 80 Q50 10 20 -50Z" fill="url(#h1)" opacity={0.45} /><path d="M-30 -60 H30" stroke={V.wax} strokeWidth={10} strokeLinecap="round" /><text y={40} textAnchor="middle" fontFamily={EN} fontSize={70} fill={V.ink}>£</text></g>;
/** Wax-red rubber mark. */
export const Stamp: React.FC<{x: number; y: number; k: number; w: number; size: number; r?: number; children: React.ReactNode}> = ({x, y, k, w, size, r = -8, children}) => k <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lerp(2.2, 1, clamp01(k))})`} opacity={clamp01(k * 1.8)}><rect x={-w / 2} y={-size * 0.82} width={w} height={size * 1.5} rx={16} fill={V.white} stroke={V.wax} strokeWidth={12} /><rect x={-w / 2 + 18} y={-size * 0.82 + 18} width={w - 36} height={size * 1.5 - 36} rx={8} fill="none" stroke={V.wax} strokeWidth={4} /><T x={0} y={size * 0.24} size={size} c={V.wax}>{children}</T></g>;
/** Ribbon label for names. */
export const Ribbon: React.FC<{x: number; y: number; k: number; w: number; ar?: string; en?: string; size?: number; c?: string}> = ({x, y, k, w, ar, en, size = 58, c = V.white}) => <G x={x} y={y} k={k}><path d={`M${-w / 2 - 44} -34 H${-w / 2 + 20} V62 H${-w / 2 - 44} L${-w / 2 - 14} 14Z M${w / 2 + 44} -34 H${w / 2 - 20} V62 H${w / 2 + 44} L${w / 2 + 14} 14Z`} fill={V.ochre} {...ik} /><path d={`M${-w / 2} ${ar && en ? -74 : -50} H${w / 2} V${ar && en ? 62 : 44} H${-w / 2}Z`} fill={c} {...ik} />{ar && <T x={0} y={en ? -8 : 16} size={size}>{ar}</T>}{en && <E x={0} y={ar ? 42 : 16} size={ar ? 42 : size} c={V.soft}>{en}</E>}</G>;
