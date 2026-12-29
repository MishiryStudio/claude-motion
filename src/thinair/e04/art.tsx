import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, easeOut, lerp, prog, rand} from '../../lib';

/** Marquetry: every shape is a veneer cut from real grain, faces split into a lit and a shaded wood, brass for anything that moves. */
export const K = {line: '#1E100A', ink: '#2A170C', brass: '#D9A441', brassHi: '#F9DE95', brassLo: '#8A5A1C', red: '#C2402B', cream: '#F6EBD2', glow: '#FFC765'};
const WOODS = ['maple', 'honey', 'cherry', 'walnut', 'ebony', 'green', 'bone'] as const;
export type Wood = (typeof WOODS)[number] | `${(typeof WOODS)[number]}V` | 'brass';
export const w = (x: Wood) => (x === 'brass' ? 'url(#brass)' : `url(#w-${x})`);
export const AR = 'Amiri, serif';
export type P2 = [number, number];
export const ln = {stroke: K.line, strokeWidth: 3.5, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;

export const Defs: React.FC = () => (
  <defs>
    {WOODS.flatMap((n) => ['', 'V'].map((v) => <pattern key={n + v} id={`w-${n}${v}`} width={640} height={640} patternUnits="userSpaceOnUse" patternTransform={v ? 'rotate(90) scale(0.8)' : 'scale(0.8)'}><image href={staticFile(`thinair/wood/${n}.jpg`)} width={641} height={641} /></pattern>))}
    <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={K.brassHi} /><stop offset="0.45" stopColor={K.brass} /><stop offset="1" stopColor={K.brassLo} /></linearGradient>
    <linearGradient id="brassH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FBE6A8" /><stop offset="0.5" stopColor="#D8A548" /><stop offset="1" stopColor="#A87326" /></linearGradient>
    <radialGradient id="glow"><stop offset="0" stopColor="#FFD98A" stopOpacity={0.95} /><stop offset="0.35" stopColor="#FFB347" stopOpacity={0.45} /><stop offset="1" stopColor="#FF9A2E" stopOpacity={0} /></radialGradient>
    <radialGradient id="spot" cx="0.5" cy="0.45" r="0.62"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="0.6" stopColor="#0B0402" stopOpacity={0.25} /><stop offset="1" stopColor="#0B0402" stopOpacity={0.82} /></radialGradient>
  </defs>
);
/** One veneer. `up` lifts it off the panel with a hard shadow. */
export const V: React.FC<{d: string; c: Wood; up?: number; s?: number; o?: number}> = ({d, c, up = 0, s = 3.5, o}) => <g opacity={o}>{up > 0 && <path d={d} transform={`translate(${up * 0.6} ${up})`} fill="#0B0402" opacity={0.42} />}<path d={d} fill={w(c)} {...ln} strokeWidth={s} /></g>;
export const T: React.FC<{x: number; y: number; size: number; c?: string; o?: number; r?: number; cut?: boolean; anchor?: 'middle' | 'start' | 'end'; children: React.ReactNode}> = ({x, y, size, c = K.ink, o, r = 0, cut, anchor = 'middle', children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o} fontFamily={AR} fontWeight={700} fontSize={size} textAnchor={anchor}>{cut && <text y={3} direction="rtl" fill="#FFF1C4" opacity={0.75}>{children}</text>}<text direction="rtl" fill={c}>{children}</text></g>
);
export const G: React.FC<{x?: number; y?: number; s?: number; k?: number; r?: number; o?: number; children: React.ReactNode}> = ({x = 0, y = 0, s = 1, k = 1, r = 0, o, children}) => k <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * k})`} opacity={o}>{children}</g>;
/** Engraved brass plate, screwed on. */
export const Plate: React.FC<{x: number; y: number; k?: number; w: number; h: number; r?: number; ar?: string; en?: string; size?: number; children?: React.ReactNode}> = ({x, y, k = 1, w: W, h, r = 0, ar, en, size = 70, children}) => <G x={x} y={y} k={k} r={r}><rect x={-W / 2 + 6} y={-h / 2 + 10} width={W} height={h} rx={14} fill="#0B0402" opacity={0.45} /><rect x={-W / 2} y={-h / 2} width={W} height={h} rx={14} fill="url(#brassH)" {...ln} /><rect x={-W / 2 + 12} y={-h / 2 + 12} width={W - 24} height={h - 24} rx={8} fill="none" stroke={K.brassLo} strokeWidth={3} />{[-1, 1].flatMap((a) => [-1, 1].map((b) => <g key={`${a}${b}`} transform={`translate(${a * (W / 2 - 24)} ${b * (h / 2 - 24)}) rotate(${a * 30 + b * 20})`}><circle r={9} fill={K.brassHi} stroke={K.brassLo} strokeWidth={2.5} /><path d="M-6 0 H6" stroke={K.brassLo} strokeWidth={3} /></g>))}{ar && <T x={0} y={en ? h * 0.04 : size * 0.33} size={en ? size * 0.92 : size} cut>{ar}</T>}{en && <text y={h / 2 - 18} textAnchor="middle" fontFamily={AR} fontWeight={700} fontSize={Math.max(36, size * 0.44)} fill="#6B2415">{en}</text>}{children}</G>;

export const gearD = (r: number, n: number, tooth = 0.16) => { let d = ''; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, q = (Math.PI * 2) / n, R = r, I = r * (1 - tooth), pt = (A: number, L: number) => `${(Math.cos(A) * L).toFixed(1)} ${(Math.sin(A) * L).toFixed(1)}`; d += `${i ? 'L' : 'M'}${pt(a, I)} L${pt(a + q * 0.14, R)} L${pt(a + q * 0.42, R)} L${pt(a + q * 0.56, I)} `; } return `${d}Z`; };
export const Gear: React.FC<{x: number; y: number; r: number; n: number; a: number; c?: Wood; spokes?: number}> = ({x, y, r, n, a, c = 'brass', spokes = 5}) => (
  <g transform={`translate(${x} ${y})`}><g transform={`translate(${r * 0.05} ${r * 0.09}) rotate(${a})`}><path d={gearD(r, n)} fill="#0B0402" opacity={0.45} /></g>
    <path d={gearD(r, n)} transform={`rotate(${a})`} fill={w(c)} {...ln} /><circle r={r * 0.7} fill="#1A0D07" {...ln} /><g transform={`rotate(${a})`}>{Array.from({length: spokes}, (_, i) => <path key={i} d={`M${-r * 0.07} 0 L${-r * 0.05} ${-r * 0.74} H${r * 0.05} L${r * 0.07} 0Z`} transform={`rotate(${(i * 360) / spokes})`} fill={w(c)} {...ln} strokeWidth={2.5} />)}</g><circle r={r * 0.2} fill={w(c)} {...ln} /><circle r={r * 0.07} fill={K.line} /><circle r={r * 0.77} fill="none" stroke={c === 'brass' ? K.brassHi : '#fff'} strokeWidth={2.5} opacity={0.55} /></g>
);
/** A meshing train: neighbours turn against each other at the right ratio. */
export const Train: React.FC<{t: number; speed?: number}> = ({t, speed = 40}) => <g><Gear x={0} y={0} r={120} n={24} a={t * speed} /><Gear x={184} y={-62} r={82} n={16} a={-t * speed * 1.5 + 8} c="cherry" spokes={4} /><Gear x={-170} y={74} r={72} n={14} a={-t * speed * 1.714 + 4} c="maple" spokes={3} /><Gear x={106} y={128} r={54} n={10} a={-t * speed * 2.4} /></g>;

export const Flame: React.FC<{t: number; s?: number; seed?: number}> = ({t, s = 1, seed = 0}) => { const a = Math.sin(t * 11 + seed) * 5 + Math.sin(t * 17 + seed * 2) * 3; return <g transform={`scale(${s})`}><path d={`M0 0 Q-24 -10 -20 -36 Q-16 -58 ${a} -92 Q14 -60 21 -36 Q24 -10 0 0Z`} fill="#F08A2C" /><path d={`M0 -2 Q-14 -10 -11 -28 Q-8 -44 ${a * 0.7} -62 Q8 -42 12 -28 Q14 -10 0 -2Z`} fill="#FFE08A" /></g>; };
export const Candle: React.FC<{t: number; lit?: number; h?: number}> = ({t, lit = 1, h = 110}) => <g><V d={`M-20 0 V${-h} H20 V0Z`} c="bone" /><path d={`M-20 ${-h} q6 34 10 6 q4 40 12 0`} fill={K.cream} opacity={0.8} /><V d="M-58 0 H58 L44 22 H-44Z" c="brass" /><path d={`M0 ${-h} v-14`} stroke={K.line} strokeWidth={5} />{lit > 0 && <g transform={`translate(0 ${-h - 8})`} opacity={clamp01(lit * 1.5)}><Flame t={t} s={lit} /></g>}</g>;
export const Glow: React.FC<{x: number; y: number; r: number; t: number; o?: number}> = ({x, y, r, t, o = 1}) => <circle cx={x} cy={y} r={r * (1 + Math.sin(t * 9) * 0.02 + Math.sin(t * 23) * 0.012)} fill="url(#glow)" opacity={o} style={{mixBlendMode: 'screen'}} />;

/* ---------- chess ---------- */
export type Chess = 'pawn' | 'king' | 'queen' | 'rook' | 'knight' | 'bishop';
const TOPS: Record<Chess, string> = {
  pawn: 'M-13 -44 Q-20 -62 -10 -70 a22 22 0 1 1 20 0 Q20 -62 13 -44Z',
  rook: 'M-18 -50 L-22 -96 H-30 V-124 H-16 V-112 H-7 V-124 H7 V-112 H16 V-124 H30 V-96 H22 L18 -50Z',
  bishop: 'M-14 -50 Q-34 -92 0 -132 Q34 -92 14 -50Z M-5 -132 a7 7 0 1 1 10 0Z',
  knight: 'M-20 -50 Q-22 -80 4 -92 L-20 -84 Q-40 -86 -36 -100 L-14 -122 Q-12 -138 0 -146 Q6 -134 14 -130 Q36 -104 22 -50Z',
  queen: 'M-18 -56 L-36 -128 L-18 -106 L-10 -140 L0 -110 L10 -140 L18 -106 L36 -128 L18 -56Z',
  king: 'M-18 -56 L-30 -118 Q0 -136 30 -118 L18 -56Z M-6 -126 V-142 H-18 V-154 H-6 V-168 H6 V-154 H18 V-142 H6 V-126Z',
};
export const Piece: React.FC<{k: Chess; c?: Wood; s?: number}> = ({k, c = 'bone', s = 1}) => <g transform={`scale(${s})`}><ellipse cx={8} cy={4} rx={42} ry={10} fill="#0B0402" opacity={0.4} /><V d={TOPS[k]} c={c} /><V d="M-24 -56 H24 V-46 H-24Z M-16 -46 Q-14 -22 -32 -14 H32 Q14 -22 16 -46Z M-38 -14 H38 V2 H-38Z" c={c} />{k === 'knight' && <circle cx={-6} cy={-114} r={4} fill={c === 'ebony' ? K.cream : K.line} />}</g>;
/** Board seen from the front, lying on a table: 8 files, depth compressed. Returns the centre of a square. */
export const sq = (f: number, r: number, W = 640, H = 170): P2 => { const v = (r + 0.5) / 8, y = -H * (1 - (1 - v) ** 1.35), q = lerp(1, 0.72, 1 - (1 - v) ** 1.2); return [((f + 0.5) / 8 - 0.5) * W * q, y]; };
export const Board: React.FC<{W?: number; H?: number}> = ({W = 640, H = 170}) => {
  const row = (v: number): [number, number] => [-H * (1 - (1 - v) ** 1.35), lerp(1, 0.72, 1 - (1 - v) ** 1.2)];
  return <g><V d={`M${-W / 2 - 26} 14 H${W / 2 + 26} L${W * 0.36 + 18} ${-H - 12} H${-W * 0.36 - 18}Z`} c="walnut" up={8} />{Array.from({length: 64}, (_, i) => { const f = i % 8, r = Math.floor(i / 8), [y0, q0] = row(r / 8), [y1, q1] = row((r + 1) / 8), X = (g: number, q: number) => ((g / 8 - 0.5) * W * q).toFixed(1); return <path key={i} d={`M${X(f, q0)} ${y0} H${X(f + 1, q0)} L${X(f + 1, q1)} ${y1} H${X(f, q1)}Z`} fill={w((f + r) % 2 ? 'maple' : 'cherry')} stroke={K.line} strokeWidth={1.5} />; })}</g>;
};

/* ---------- people ---------- */
export type Who = 'turk' | 'nap' | 'kemp' | 'player' | 'guest';
export type Mood = 'flat' | 'smile' | 'o' | 'mad' | 'sly';
type Face = {who: Who; mood?: Mood; look?: number; talk?: number; blink?: number; c?: Wood};
export const Head: React.FC<Face> = ({who, mood = 'flat', look = 0, talk = 0, blink = 0, c}) => {
  const turk = who === 'turk', L: Wood = turk ? 'honey' : 'bone', R: Wood = turk ? 'cherry' : 'maple', open = Math.abs(talk) * 20, o = mood === 'o', hair: Wood = c ?? (who === 'kemp' ? 'bone' : who === 'nap' ? 'walnut' : 'ebony');
  return (
    <g>
      <V d="M-26 60 H26 V120 H-26Z" c={R} />
      <V d="M0 -92 Q-76 -90 -74 -20 Q-72 60 0 92Z" c={L} up={6} /><V d="M0 -92 Q76 -90 74 -20 Q72 60 0 92Z" c={R} up={6} />
      {[-32, 32].map((x) => <g key={x}><ellipse cx={x} cy={-8} rx={17} ry={Math.max(1.5, (o ? 18 : mood === 'sly' ? 8 : 12) * (1 - blink))} fill={K.cream} {...ln} />{blink < 0.6 && <circle cx={x + look * 8} cy={-7} r={7} fill={K.line} />}</g>)}
      <path d={mood === 'mad' ? 'M-56 -44 L-14 -28 M56 -44 L14 -28' : o ? 'M-54 -48 Q-34 -60 -14 -48 M54 -48 Q34 -60 14 -48' : mood === 'sly' ? 'M-54 -34 L-14 -28 M14 -38 Q34 -56 56 -40' : 'M-54 -36 Q-34 -44 -14 -34 M54 -36 Q34 -44 14 -34'} fill="none" stroke={who === 'kemp' ? '#8C7B62' : K.line} strokeWidth={9} strokeLinecap="round" />
      <V d="M0 -20 L-16 24 H0Z" c={L} s={2.5} /><V d="M0 -20 L14 24 H0Z" c={turk ? 'walnut' : 'honey'} s={2.5} />
      {turk && <g><V d="M-64 26 Q-30 34 0 34 Q30 34 64 26 Q58 104 0 128 Q-58 104 -64 26Z" c="ebony" /><V d="M0 34 Q-22 24 -46 42 Q-20 50 0 44 Q20 50 46 42 Q22 24 0 34Z" c="walnut" /></g>}
      {(open >= 4 || o) ? <ellipse cy={54} rx={o ? 13 : 18} ry={Math.max(open * 0.8, o ? 14 : 5)} fill={turk ? '#6B2415' : K.line} /> : !turk && <path d={mood === 'smile' ? 'M-24 50 Q0 68 24 50' : mood === 'mad' ? 'M-20 60 Q0 46 20 60' : mood === 'sly' ? 'M-20 54 Q8 62 28 42' : 'M-18 54 H18'} fill="none" stroke={K.line} strokeWidth={6} strokeLinecap="round" />}
      {turk && <g><V d="M-86 -50 Q-104 -128 -50 -156 Q0 -186 50 -156 Q104 -128 86 -50 Q0 -86 -86 -50Z" c="bone" up={6} /><path d="M-90 -76 Q-20 -128 62 -150 M-92 -104 Q-40 -148 24 -164 M-60 -64 Q30 -100 92 -118" fill="none" stroke={K.line} strokeWidth={3} opacity={0.7} /><V d="M0 -112 Q-30 -170 6 -226 Q34 -170 0 -112Z" c="cherry" /><circle cy={-110} r={17} fill="url(#brass)" {...ln} /></g>}
      {who === 'nap' && <g><V d="M-74 -30 Q-78 -92 0 -94 Q78 -92 74 -30 Q60 -58 26 -60 Q8 -38 -4 -60 Q-50 -62 -74 -30Z" c="walnut" /><V d="M-150 -52 Q-120 -168 0 -180 Q120 -168 150 -52 Q76 -86 0 -82 Q-76 -86 -150 -52Z" c="ebony" up={6} /><circle cx={0} cy={-118} r={19} fill={w('cherry')} {...ln} /><circle cx={0} cy={-118} r={11} fill={w('bone')} {...ln} strokeWidth={2} /><circle cx={0} cy={-118} r={5} fill="#33507A" /></g>}
      {who === 'kemp' && <g><V d="M-78 -10 Q-92 -104 0 -110 Q92 -104 78 -10 Q64 -66 0 -68 Q-64 -66 -78 -10Z" c="bone" up={5} />{[-1, 1].flatMap((s) => [0, 1].map((i) => <ellipse key={`${s}${i}`} cx={s * 86} cy={-14 + i * 28} rx={18} ry={14} fill={w('bone')} {...ln} />))}</g>}
      {(who === 'player' || who === 'guest') && <V d="M-76 -14 Q-88 -104 0 -108 Q88 -104 76 -14 Q66 -60 24 -66 Q-30 -44 -60 -62 Q-70 -40 -76 -14Z" c={hair} />}
      {who === 'player' && <g fill="none" stroke={K.brass} strokeWidth={5}><circle cx={-32} cy={-7} r={25} /><circle cx={32} cy={-7} r={25} /><path d="M-7 -8 H7" /></g>}
    </g>
  );
};
export const Arm: React.FC<{from: P2; to: P2; c: Wood; cuff?: Wood; skin?: Wood; bend?: number; children?: React.ReactNode}> = ({from, to, c, cuff = 'bone', skin = 'maple', bend = 46, children}) => {
  const m: P2 = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + bend], seg = (a: P2, b: P2, ra: number, rb: number) => { const an = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(an), ny = Math.cos(an); return `M${a[0] + nx * ra} ${a[1] + ny * ra} L${b[0] + nx * rb} ${b[1] + ny * rb} L${b[0] - nx * rb} ${b[1] - ny * rb} L${a[0] - nx * ra} ${a[1] - ny * ra}Z`; }, an = (Math.atan2(to[1] - m[1], to[0] - m[0]) * 180) / Math.PI;
  return <g><V d={seg(from, m, 34, 27)} c={c} up={6} /><V d={seg(m, to, 27, 20)} c={c} up={6} /><circle cx={m[0]} cy={m[1]} r={27} fill={w(c)} {...ln} /><circle cx={m[0]} cy={m[1]} r={8} fill="url(#brass)" {...ln} strokeWidth={2} /><g transform={`translate(${to.join(' ')}) rotate(${an})`}><V d="M-14 -28 H8 V28 H-14Z" c={cuff} /><V d="M8 -20 Q48 -26 50 -4 Q50 20 8 20Z" c={skin} />{children}</g></g>;
};
/** Bust and torso; origin at the seat, about 470 to the crown of the head. */
export const Bust: React.FC<Face & {l?: P2; r?: P2; tilt?: number; heart?: number; t?: number; behind?: React.ReactNode; hand?: React.ReactNode}> = ({who, l = [-130, -60], r = [130, -60], tilt = 0, heart = 0, t = 0, hand, ...face}) => {
  const c: Wood = who === 'turk' ? 'cherryV' : who === 'nap' ? 'greenV' : who === 'kemp' ? 'greenV' : who === 'player' ? 'boneV' : 'walnutV', skin: Wood = who === 'turk' ? 'honey' : 'maple';
  return (
    <g transform={`rotate(${tilt})`}>
      <V d="M-86 -290 Q0 -322 86 -290 Q126 -270 122 -200 L106 0 H-106 L-122 -200 Q-126 -270 -86 -290Z" c={c} up={8} />
      {who === 'turk' && <g><V d="M-40 -304 L-74 0 H-30 L-10 -296Z M40 -304 L74 0 H30 L10 -296Z" c="bone" /><V d="M-10 -296 L-30 0 H30 L10 -296Z" c="greenV" /><V d="M-108 -84 H108 V-44 H-108Z" c="honey" /></g>}
      {who === 'nap' && <g><V d="M-46 -302 L-58 0 H58 L46 -302Z" c="bone" /><V d="M-58 -300 L-20 -170 L-64 -190Z M58 -300 L20 -170 L64 -190Z" c="cherry" />{[-1, 1].map((s) => <V key={s} d={`M${s * 74} -296 Q${s * 132} -290 ${s * 134} -246 H${s * 84}Z`} c="brass" />)}{[-140, -90, -40].map((y) => <circle key={y} cy={y} r={7} fill="url(#brass)" {...ln} strokeWidth={2} />)}</g>}
      {who === 'kemp' && <g><V d="M-40 -302 L-52 0 H52 L40 -302Z" c="honey" /><V d="M-24 -304 H24 L34 -220 L0 -190 L-34 -220Z" c="bone" /></g>}
      {who === 'player' && <g><V d="M-60 -298 L-84 0 H84 L60 -298 L0 -170Z" c="walnutV" /><V d="M-34 -304 L0 -262 L34 -304 L26 -330 H-26Z" c="cherry" /></g>}
      {who === 'guest' && <V d="M-26 -304 L0 -200 L26 -304Z" c="bone" />}
      {heart > 0 && <g><rect x={-52} y={-250} width={104} height={104} fill="#120805" {...ln} /><clipPath id="heart"><rect x={-52} y={-250} width={104} height={104} /></clipPath><g clipPath="url(#heart)"><Gear x={-8} y={-204} r={40} n={12} a={t * 90} /><Gear x={40} y={-166} r={26} n={8} a={-t * 135} c="maple" spokes={3} /></g><g transform={`translate(-52 -250) scale(${lerp(1, -0.55, heart)} 1)`}><V d="M0 0 H104 V104 H0Z" c={heart > 0.6 ? 'walnut' : 'greenV'} /></g></g>}
      <G y={-400}><Head who={who} {...face} /></G>
      <Arm from={[-92, -256]} to={l} c={c} skin={skin} cuff={who === 'player' ? 'bone' : who === 'turk' ? 'bone' : 'bone'} /><Arm from={[92, -256]} to={r} c={c} skin={skin}>{hand}</Arm>
    </g>
  );
};

/* ---------- the cabinet: 860 wide, 430 high, top edge at y=0 ---------- */
export const Cabinet: React.FC<{open?: [number, number, number]; inside?: React.ReactNode; t: number; board?: boolean}> = ({open = [0, 0, 0], inside, t, board = true}) => {
  const door = (x: number, W: number, k: number, flip: boolean) => { const s = Math.cos(k * 2.1), W2 = W * s; return <g transform={`translate(${flip ? x + W : x} 0)`}><path d={`M0 52 L${(flip ? -1 : 1) * W2} ${52 - k * 14} V${352 + k * 14} L0 352Z`} fill={w(k > 0.72 ? 'walnutV' : 'honeyV')} {...ln} />{s > 0.25 && <g><path d={`M${(flip ? -1 : 1) * W2 * 0.12} 82 H${(flip ? -1 : 1) * W2 * 0.88} V322 H${(flip ? -1 : 1) * W2 * 0.12}Z`} fill={w('cherryV')} {...ln} /><circle cx={(flip ? -1 : 1) * W2 * 0.94} cy={200} r={10} fill="url(#brass)" {...ln} strokeWidth={2} /></g>}</g>; };
  return (
    <g>
      <V d="M-430 0 H430 V430 H-430Z" c="walnut" up={14} /><V d="M-402 52 H402 V352 H-402Z" c="ebony" />
      <clipPath id="cab"><rect x={-402} y={52} width={804} height={300} /></clipPath><g clipPath="url(#cab)">{inside ?? <g><rect x={-402} y={52} width={804} height={300} fill="#150A05" /><g transform="translate(-262 200) scale(0.92)"><Train t={t} /></g><g transform="translate(60 190) scale(0.8)"><Gear x={0} y={0} r={130} n={26} a={-t * 28} /><Gear x={186} y={40} r={88} n={17} a={t * 43} c="maple" spokes={4} /><Gear x={330} y={-20} r={74} n={14} a={-t * 52} c="cherry" /></g><path d="M-402 70 H402" stroke="url(#brassH)" strokeWidth={14} /></g>}</g>
      {door(-402, 262, open[0], false)}{door(-128, 262, open[1], false)}{door(140, 262, open[2], true)}
      <V d="M-430 366 H430 V430 H-430Z" c="cherry" /><circle cy={398} r={13} fill="url(#brass)" {...ln} />
      <V d="M-452 -26 H452 V14 H-452Z" c="honey" up={8} />
      {[-380, 380].map((x) => <g key={x} transform={`translate(${x} 430)`}><V d="M-26 0 H26 L14 40 H-14Z" c="brass" /></g>)}
      {board && <g transform="translate(0 -30)"><Board W={600} H={110} /></g>}
    </g>
  );
};
export const Pipe: React.FC = () => <g><path d="M0 0 L-60 -250" stroke={K.line} strokeWidth={18} strokeLinecap="round" /><path d="M0 0 L-60 -250" stroke="#7A4A24" strokeWidth={11} strokeLinecap="round" /><V d="M-90 -250 H-34 L-44 -300 H-82Z" c="brass" /></g>;
/** Theatre-of-wood backdrop: panels, a frame and a floor. */
export const Room: React.FC<{wall?: Wood; floor?: number}> = ({wall = 'walnutV', floor = 1330}) => <g><rect x={-60} y={300} width={1200} height={floor - 300} fill={w(wall)} />{[60, 390, 720].map((x) => <g key={x}><path d={`M${x} 420 h300 v${floor - 520} h-300Z`} fill={w('greenV')} stroke={K.line} strokeWidth={4} /><path d={`M${x + 18} 438 h264 v${floor - 556} h-264Z`} fill="none" stroke={K.brass} strokeWidth={4} opacity={0.75} /></g>)}<rect x={-60} y={floor} width={1200} height={400} fill={w('honey')} /><path d={`M-60 ${floor} H1140 M-60 ${floor + 60} H1140 M-60 ${floor + 140} H1140`} stroke={K.line} strokeWidth={4} opacity={0.6} /></g>;
export const wipe = (t: number, a: number, d = 0.5) => prog(t, a, a + d, easeOut);
export const Fire: React.FC<{t: number; k: number}> = ({t, k}) => <g>{Array.from({length: 15}, (_, i) => { const h = k * (2.6 + rand(i) * 2.6) * (1 + Math.sin(t * (7 + rand(i + 4) * 6) + i) * 0.14); return h > 0.05 && <g key={i} transform={`translate(${-60 + i * 86} ${1420 + (i % 2) * 20}) scale(${h * 1.1} ${h})`}><Flame t={t + i} seed={i} /></g>; })}</g>;
