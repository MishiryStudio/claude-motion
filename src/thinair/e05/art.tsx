import React from 'react';
import {clamp01, lerp, rand} from '../../lib';

/** Newsprint: black ink, halftone dots and one red that never quite lands in register. */
export const K = {paper: '#E8DEC4', white: '#F5EEDB', ink: '#1C1815', red: '#B8321F', grey: '#8C8270', line: '#1C1815'};
export const AR = '"Markazi Text", serif', EN = '"Old Standard TT", serif', BL = 'UnifrakturCook, serif';
export type P2 = [number, number];
export type Fill = 'white' | 'h1' | 'h2' | 'h3' | 'hatch' | 'ink' | 'red' | 'paper' | 'none' | 'wood';
export const f = (x: Fill) => (x === 'none' ? 'none' : x === 'ink' ? K.ink : x === 'red' ? K.red : x === 'white' ? K.white : x === 'paper' ? K.paper : `url(#n-${x})`);
export const ln = {stroke: K.ink, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
export const Defs: React.FC = () => (
  <defs>
    {([['h1', 14, 2.6], ['h2', 13, 4.1], ['h3', 12, 5.4]] as const).map(([n, s, r]) => <pattern key={n} id={`n-${n}`} width={s} height={s} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={s} height={s} fill={K.white} /><circle cx={s / 2} cy={s / 2} r={r} fill={K.ink} /></pattern>)}
    <pattern id="n-hatch" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><rect width={12} height={12} fill={K.white} /><rect width={12} height={4.5} fill={K.ink} /></pattern>
    <pattern id="n-wood" width={90} height={22} patternUnits="userSpaceOnUse"><rect width={90} height={22} fill={K.white} /><path d="M0 4 H60 M20 12 H90 M0 19 H30 M50 19 H80" stroke={K.ink} strokeWidth={3.4} /></pattern>
    <radialGradient id="n-age" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stopColor="#8A6A35" stopOpacity={0} /><stop offset="1" stopColor="#8A6A35" stopOpacity={0.38} /></radialGradient>
  </defs>
);
/** One engraved shape. Red is printed first and slightly off, black on top. */
export const I: React.FC<{d: string; c?: Fill; s?: number; o?: number}> = ({d, c = 'white', s = 5, o}) => c === 'red' ? <g opacity={o}><path d={d} fill={K.red} transform="translate(5 4)" /><path d={d} fill="none" {...ln} strokeWidth={s} /></g> : <path d={d} fill={f(c)} {...ln} strokeWidth={s} opacity={o} />;
export const G: React.FC<{x?: number; y?: number; s?: number; sx?: number; k?: number; r?: number; o?: number; children: React.ReactNode}> = ({x = 0, y = 0, s = 1, sx = 1, k = 1, r = 0, o, children}) => k <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * k * sx} ${s * k})`} opacity={o}>{children}</g>;
export const T: React.FC<{x?: number; y?: number; size: number; c?: string; en?: boolean | 'bl'; o?: number; r?: number; anchor?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x = 0, y = 0, size, c = K.ink, en, o, r = 0, anchor = 'middle', children}) => <text transform={`translate(${x} ${y}) rotate(${r})`} direction={en ? 'ltr' : 'rtl'} textAnchor={anchor} fontFamily={en === 'bl' ? BL : en ? EN : AR} fontWeight={700} fontSize={size} fill={c} opacity={o}>{children}</text>;
/** Column of body copy nobody reads: ragged little bars. */
export const Copy: React.FC<{x: number; y: number; w: number; n: number; seed?: number; head?: number}> = ({x, y, w, n, seed = 0, head = 0}) => <g fill={K.ink}>{head > 0 && <rect x={x + w * 0.1} y={y - 42} width={w * 0.8} height={20} />}{Array.from({length: n}, (_, i) => { let q = 0; const words: React.ReactNode[] = [], end = (i + 1) % 7 === 0 ? w * 0.55 : w; for (let j = 0; q < end - 14; j++) { const l = Math.min(14 + rand(seed + i * 13 + j * 7) * 42, end - q); words.push(<rect key={j} x={x + w - q - l} y={y + i * 19} width={l} height={7.5} rx={2} />); q += l + 8; } return <g key={i} opacity={0.62}>{words}</g>; })}</g>;
/** Rubber stamp or printed label. */
export const Tag: React.FC<{x: number; y: number; k?: number; w: number; h?: number; r?: number; size?: number; red?: boolean; en?: string; children: string}> = ({x, y, k = 1, w, h = 110, r = 0, size = 78, red, en, children}) => <G x={x} y={y} k={k} r={r}><rect x={-w / 2 + 9} y={-h / 2 + 11} width={w} height={h} fill={K.ink} /><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={red ? K.red : K.white} {...ln} /><T y={en ? -h / 2 + size * 0.86 : size * 0.3} size={size} c={red ? K.white : K.ink}>{children}</T>{en && <T en y={h / 2 - 15} size={size * 0.42} c={red ? K.white : K.red}>{en}</T>}</G>;
export const Stamp: React.FC<{x: number; y: number; k: number; r?: number; w: number; size?: number; children: string}> = ({x, y, k, r = -9, w, size = 130, children}) => k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lerp(2.3, 1, clamp01(k))})`} opacity={clamp01(k * 2)}><rect x={-w / 2} y={-size * 0.62} width={w} height={size * 1.24} rx={10} fill={K.white} fillOpacity={0.7} stroke={K.red} strokeWidth={14} /><T y={size * 0.27} size={size} c={K.red}>{children}</T></g>;

export type Hat = 'bowler' | 'cap' | 'guard' | 'fedora' | 'scarf' | 'none' | 'top';
export type Mood = 'smile' | 'flat' | 'o' | 'sly' | 'grin' | 'sad';
const HATS: Record<Exclude<Hat, 'none'>, React.ReactNode> = {
  bowler: <g><I d="M-62 -40 Q-66 -118 0 -120 Q66 -118 62 -40Z" c="h3" /><I d="M-62 -58 H62 V-38 H-62Z" c="ink" /><I d="M-94 -40 Q0 -16 94 -40 Q98 -26 80 -22 Q0 -4 -80 -22 Q-98 -26 -94 -40Z" c="ink" /></g>,
  top: <g><I d="M-58 -40 L-64 -170 Q0 -184 64 -170 L58 -40Z" c="ink" /><I d="M-59 -72 H59 V-46 H-59Z" c="red" /><I d="M-96 -44 Q0 -18 96 -44 Q100 -28 82 -24 Q0 -6 -82 -24 Q-100 -28 -96 -44Z" c="ink" /></g>,
  cap: <g><I d="M-74 -36 Q-84 -104 0 -106 Q88 -104 76 -44 Q0 -58 -74 -36Z" c="hatch" /><I d="M-20 -46 Q50 -60 96 -30 Q60 -20 -10 -32Z" c="ink" /></g>,
  guard: <g><I d="M-70 -56 Q-96 -112 0 -122 Q96 -112 70 -56Z" c="h3" /><I d="M-64 -62 H64 V-38 H-64Z" c="ink" /><I d="M-58 -40 Q0 -8 62 -36 Q70 -16 40 -18 Q0 -10 -40 -18Z" c="ink" /><circle cy={-82} r={16} fill={K.red} {...ln} strokeWidth={4} /></g>,
  fedora: <g><I d="M-60 -42 L-52 -112 Q-20 -128 0 -108 Q24 -128 54 -110 L60 -42Z" c="h2" /><I d="M-60 -64 H60 V-40 H-60Z" c="ink" /><I d="M-108 -34 Q-40 -54 0 -44 Q50 -54 106 -40 Q104 -20 60 -20 Q0 -8 -70 -18 Q-108 -18 -108 -34Z" c="h3" /></g>,
  scarf: <I d="M-66 -10 Q-86 -98 0 -100 Q86 -98 66 -10 Q80 60 40 84 Q70 -10 40 -46 Q0 -64 -40 -46 Q-70 -10 -40 84 Q-80 60 -66 -10Z" c="red" />,
};
export const HatOnly: React.FC<{hat: Exclude<Hat, 'none'>}> = ({hat}) => <>{HATS[hat]}</>;
export const Head: React.FC<{hat?: Hat; mood?: Mood; look?: number; talk?: number; blink?: number; stache?: boolean; tilt?: number; hair?: Fill}> = ({hat = 'none', mood = 'smile', look = 0, talk = 0, blink = 0, stache, tilt = 0, hair = 'ink'}) => {
  const lx = look * 9, m = clamp01(talk);
  return (
    <g transform={`rotate(${tilt})`}>
      <I d="M-66 -24 Q-74 18 -52 14 L-56 -20Z M66 -24 Q74 18 52 14 L56 -20Z" c="white" />
      <I d="M-58 -44 Q0 -84 58 -44 Q64 26 30 62 Q0 82 -30 62 Q-64 26 -58 -44Z" />
      <path d="M22 -62 Q58 -50 58 -44 Q64 26 30 62 Q18 72 6 74 Q46 30 22 -62Z" fill="url(#n-h1)" />
      <path d={`M-60 -14 Q-66 -72 0 -80 Q66 -72 60 -14 Q50 -46 0 -52 Q-50 -46 -60 -14Z`} fill={f(hair)} {...ln} strokeWidth={3} />
      {[-24, 24].map((x) => <g key={x} transform={`translate(${x + lx * 0.5} -10)`}><ellipse rx={13} ry={14 * (1 - blink)} fill={K.white} stroke={K.ink} strokeWidth={4} />{blink < 0.6 && <circle cx={lx * 0.7} cy={2} r={6.5} fill={K.ink} />}{(mood === 'sly' || mood === 'grin') && <path d="M-15 -7 H15 L13 -17 H-13Z" fill={K.white} stroke={K.ink} strokeWidth={3} />}</g>)}
      <path d={mood === 'sly' || mood === 'grin' ? 'M-42 -34 L-12 -27 M12 -34 L42 -42' : mood === 'sad' ? 'M-42 -28 L-14 -38 M14 -38 L42 -28' : mood === 'o' ? 'M-40 -42 Q-24 -52 -10 -42 M10 -42 Q24 -52 40 -42' : 'M-40 -34 Q-24 -42 -10 -34 M10 -34 Q24 -42 40 -34'} transform={`translate(${lx * 0.4} 0)`} fill="none" {...ln} strokeWidth={7} />
      <path d={`M${lx} -6 q14 20 ${2 - lx * 0.4} 26`} fill="none" {...ln} strokeWidth={4.5} />
      {m > 0.05 ? <ellipse cx={lx * 0.7} cy={46} rx={15 + m * 5} ry={4 + m * 13} fill={K.ink} /> : mood === 'grin' ? <path d={`M${-28 + lx * 0.6} 36 Q${lx * 0.6} 48 ${30 + lx * 0.6} 34 Q${22 + lx * 0.6} 62 ${lx * 0.6} 62 Q${-22 + lx * 0.6} 60 ${-28 + lx * 0.6} 36Z`} fill={K.white} {...ln} strokeWidth={4} /> : mood === 'o' ? <ellipse cx={lx * 0.7} cy={48} rx={11} ry={13} fill={K.ink} /> : <path d={`M${-20 + lx * 0.6} ${mood === 'sad' ? 54 : 44} Q${lx * 0.6} ${mood === 'sad' ? 38 : mood === 'flat' ? 45 : 58} ${22 + lx * 0.6} ${mood === 'sad' ? 54 : mood === 'sly' ? 36 : 44}`} fill="none" {...ln} strokeWidth={5.5} />}
      {stache && <path d={`M${lx * 0.6} 26 Q-16 16 -30 28 Q-46 36 -54 20 Q-52 50 -24 42 Q-8 40 ${lx * 0.6} 32 Q8 40 24 42 Q52 50 54 20 Q46 36 30 28 Q16 16 ${lx * 0.6} 26Z`} fill={K.ink} />}
      {hat !== 'none' && HATS[hat]}
    </g>
  );
};
export const Arm: React.FC<{from: P2; to: P2; c: Fill; bend?: number; w?: number; hand?: React.ReactNode}> = ({from, to, c, bend = 1, w = 46, hand}) => {
  const mx = (from[0] + to[0]) / 2, my = (from[1] + to[1]) / 2, dx = to[0] - from[0], dy = to[1] - from[1], q = Math.hypot(dx, dy) || 1, b = Math.max(0, 260 - q) * 0.42 * bend, cx = mx - (dy / q) * b, cy = my + (dx / q) * b, d = `M${from[0]} ${from[1]} Q${cx} ${cy} ${to[0]} ${to[1]}`, a = (Math.atan2(to[1] - cy, to[0] - cx) * 180) / Math.PI;
  return <g><path d={d} fill="none" stroke={K.ink} strokeWidth={w + 10} strokeLinecap="round" /><path d={d} fill="none" stroke={f(c)} strokeWidth={w} strokeLinecap="round" /><g transform={`translate(${to[0]} ${to[1]}) rotate(${a})`}><I d="M4 -24 H20 V24 H4Z" s={4} /><I d="M20 -20 Q58 -26 60 0 Q58 26 20 20Z" s={4} /><path d="M34 -21 Q38 -36 50 -33 Q58 -26 44 -12" fill={K.white} {...ln} strokeWidth={4} /></g>{hand && <g transform={`translate(${to[0]} ${to[1]}) rotate(${a}) translate(44 0) rotate(${-a})`}>{hand}</g>}</g>;
};
/** Full figure, feet at the origin, about 640 tall. walk is a phase in radians. */
export const Man: React.FC<{hat?: Hat; coat?: Fill; mood?: Mood; look?: number; talk?: number; blink?: number; stache?: boolean; tilt?: number; l?: P2; r?: P2; lh?: React.ReactNode; rh?: React.ReactNode; walk?: number; dress?: boolean; bend?: [number, number]; long?: boolean}> = ({hat = 'bowler', coat = 'h3', mood, look, talk, blink, stache, tilt, l = [-120, -210], r = [120, -210], lh, rh, walk, dress, bend = [1, -1], long}) => {
  const sw = walk === undefined ? 0 : Math.sin(walk) * 62, bob = walk === undefined ? 0 : -Math.abs(Math.cos(walk)) * 12;
  const leg = (s: number, x: number) => <g><path d={`M${s * 30} -230 Q${s * 30 + x * 0.3} -120 ${s * 30 + x} -24`} fill="none" stroke={K.ink} strokeWidth={56} strokeLinecap="round" /><path d={`M${s * 30} -230 Q${s * 30 + x * 0.3} -120 ${s * 30 + x} -24`} fill="none" stroke={f('h2')} strokeWidth={44} strokeLinecap="round" /><I d={`M${s * 30 + x - 28} -30 H${s * 30 + x + 18} Q${s * 30 + x + 56} -16 ${s * 30 + x + 52} 0 H${s * 30 + x - 30}Z`} c="ink" /></g>;
  return (
    <g>{!dress && <g>{leg(-1, sw)}{leg(1, -sw)}</g>}<g transform={`translate(0 ${bob})`}>
      <Arm from={[-78, -418]} to={l} c={coat} bend={bend[0]} hand={lh} />
      {dress ? <I d="M-70 -450 Q0 -476 70 -450 L82 -300 L140 -6 Q0 18 -140 -6 L-82 -300Z" c={coat} /> : <I d={`M-92 -432 Q-40 -466 0 -466 Q40 -466 92 -432 L${long ? 118 : 96} ${long ? -96 : -206} H${long ? -118 : -96}Z`} c={coat} />}
      {!dress && <g><I d="M-30 -462 L0 -330 L30 -462Z" /><I d="M-9 -448 H9 L14 -380 L0 -356 L-14 -380Z" c="red" s={4} /><path d={`M-30 -462 L-52 -390 L0 -322 L52 -390 L30 -462 M0 -322 V${long ? -96 : -206}`} fill="none" {...ln} />{[-280, -240].map((y) => <circle key={y} cx={16} cy={y} r={6} fill={K.white} {...ln} strokeWidth={3} />)}</g>}
      {dress && <I d="M-54 -300 H54 L74 -40 H-74Z" c="white" />}
      <Arm from={[78, -418]} to={r} c={coat} bend={bend[1]} hand={rh} />
      <G y={-528}><Head hat={hat} mood={mood} look={look} talk={talk} blink={blink} stache={stache} tilt={tilt} /></G>
    </g></g>
  );
};
/** Brooklyn Bridge, seen along the river. Origin is mid-deck; towers at +-span/2. */
export const Bridge: React.FC<{span?: number; t?: number; draw?: number; r?: string}> = ({span = 560, draw = 1}) => {
  const a = span / 2, L = 900, cable = (x: number) => (Math.abs(x) <= a ? -40 - 250 * (x / a) ** 2 : Math.max(-14, -290 + ((Math.abs(x) - a) / (L - a)) * 300));
  const xs = Array.from({length: 61}, (_, i) => -L + i * 30), shown = xs.filter((x) => Math.abs(x) <= L * draw);
  return <g>
    {shown.map((x) => <path key={x} d={`M${x} 0 V${cable(x)}`} stroke={K.ink} strokeWidth={2.6} />)}
    {[-a, a].map((x) => shown.filter((q) => Math.abs(q - x) < 230 && Math.abs(q - x) > 40).map((q) => <path key={`${x}${q}`} d={`M${x} -286 L${q} 0`} stroke={K.ink} strokeWidth={2} />))}
    {[0, 9].map((q) => <path key={q} d={`M${shown.map((x) => `${x} ${cable(x) - q}`).join(' L')}`} fill="none" stroke={K.ink} strokeWidth={q ? 4 : 7} />)}
    <I d={`M${-L * draw} -4 H${L * draw} V26 H${-L * draw}Z`} c="h2" /><path d={`M${-L * draw} 11 H${L * draw}`} stroke={K.ink} strokeWidth={3} />
    {[-a, a].map((x) => <g key={x} transform={`translate(${x} 0) scale(1 ${clamp01(draw * 1.4)})`}><path d="M-74 250 L-66 -330 H66 L74 250Z M-46 -20 V-190 Q-44 -240 -26 -256 Q-8 -240 -8 -190 V-20Z M8 -20 V-190 Q8 -240 26 -256 Q44 -240 46 -190 V-20Z" fillRule="evenodd" fill={f('h1')} {...ln} /><path d="M30 -330 H66 L74 250 H40 L36 20 H60 V-20 H46 V-190 Q44 -240 30 -254Z" fill={f('h3')} /><I d="M-82 -352 H82 V-326 H-82Z" /><I d="M-84 -10 H84 V24 H-84Z" /><path d="M-70 60 H-20 M10 90 H56 M-60 130 H0 M20 160 H70 M-66 200 H-10" stroke={K.ink} strokeWidth={4} /></g>)}
  </g>;
};
export const River: React.FC<{y: number; t: number; h?: number}> = ({y, t, h = 260}) => <g><rect x={0} y={y} width={1080} height={h} fill={f('h1')} />{Array.from({length: 26}, (_, i) => { const x = ((rand(i) * 1300 + t * (20 + 30 * rand(i + 5))) % 1300) - 110, q = y + 16 + rand(i + 40) * (h - 30); return <path key={i} d={`M${x} ${q} q${18} -12 36 0 q18 12 36 0`} fill="none" stroke={K.ink} strokeWidth={4.5} />; })}<path d={`M0 ${y} H1080`} stroke={K.ink} strokeWidth={5} /></g>;
export const Coin: React.FC<{x: number; y: number; r?: number; a?: number}> = ({x, y, r = 34, a = 0}) => <g transform={`translate(${x} ${y}) scale(${Math.max(0.15, Math.abs(Math.cos(a)))} 1)`}><circle r={r} fill={K.white} {...ln} /><circle r={r * 0.74} fill="none" stroke={K.ink} strokeWidth={3} /><T en y={r * 0.36} size={r * 1.1}>$</T></g>;
export const Case: React.FC = () => <g><path d="M-26 -4 V-20 Q0 -34 26 -20 V-4" fill="none" {...ln} strokeWidth={8} /><I d="M-74 0 H74 V96 H-74Z" c="wood" /><path d="M-40 0 V96 M40 0 V96" stroke={K.ink} strokeWidth={9} /></g>;
