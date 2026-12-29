import React from 'react';
import {clamp01, lerp} from '../../lib';

/** A toy box: painted wooden blocks seen from above at one fixed angle. */
export const K = {sky: '#F7C948', mint: '#8FD3C1', rose: '#F4A79D', blue: '#8EC5E8', sand: '#F3DDA9', lilac: '#C3B1E1', cream: '#FFF6E0', ink: '#2B2A4C', red: '#E4502F', teal: '#159A8C', navy: '#34467A', yellow: '#FFC93C', green: '#5DB35A', wood: '#D9A25F', brick: '#C4573A', skin: '#F2C29B', grey: '#A9B0C3', dark: '#3A3956'};
export const AR = '"Baloo Bhaijaan 2", sans-serif', EN = 'Fredoka, sans-serif';
const C = 0.866, S = 0.5;
/** Grid to screen: x runs down-right, y runs down-left, z is up. */
export const P = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * S - z];
const pts = (a: [number, number][]) => a.map((p) => p.map((q) => q.toFixed(1)).join(',')).join(' ');
export const shade = (hex: string, k: number) => { const v3 = hex[0] === '#' ? [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) : hex.match(/\d+/g)!.map(Number), m = k < 0 ? [30, 24, 66] : [255, 255, 255], a = Math.abs(k); return `rgb(${v3.map((v, i) => Math.round(lerp(v, m[i], a))).join(',')})`; };
export type BoxP = {x?: number; y?: number; z?: number; w: number; d: number; h: number; c: string; l?: React.ReactNode; r?: React.ReactNode; t?: React.ReactNode};
/** One block. `l` and `r` are painted on the two visible sides (0..w or 0..d across, 0..h down), `t` on the top. */
export const Box: React.FC<BoxP> = ({x = 0, y = 0, z = 0, w, d, h, c, l, r, t}) => {
  const A = P(x, y, z + h), B = P(x + w, y, z + h), D = P(x, y + d, z + h), E = P(x + w, y + d, z + h), b = P(x + w, y, z), dd = P(x, y + d, z), e = P(x + w, y + d, z), ln = {strokeWidth: 2, strokeLinejoin: 'round'} as const;
  return <g><polygon points={pts([D, E, e, dd])} fill={c} stroke={c} {...ln} /><polygon points={pts([E, B, b, e])} fill={shade(c, -0.24)} stroke={shade(c, -0.24)} {...ln} /><polygon points={pts([A, B, E, D])} fill={shade(c, 0.3)} stroke={shade(c, 0.3)} {...ln} />
    <path d={`M${D} L${E} L${B} M${E} L${e}`} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={2.5} strokeLinejoin="round" />
    {l && <g transform={`matrix(${C} ${S} 0 1 ${D[0]} ${D[1]})`}>{l}</g>}{r && <g transform={`matrix(${C} ${-S} 0 1 ${E[0]} ${E[1]})`}>{r}</g>}{t && <g transform={`matrix(${C} ${S} ${-C} ${S} ${A[0]} ${A[1]})`}>{t}</g>}</g>;
};
export const G: React.FC<{x?: number; y?: number; s?: number; k?: number; r?: number; o?: number; children: React.ReactNode}> = ({x = 0, y = 0, s = 1, k = 1, r = 0, o, children}) => k <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * k})`} opacity={o}>{children}</g>;
/** Same, placed on the grid. */
export const At: React.FC<{p: [number, number, number?]; s?: number; k?: number; children: React.ReactNode}> = ({p, s = 1, k = 1, children}) => { const [a, b] = P(p[0], p[1], p[2] ?? 0); return <G x={a} y={b} s={s} k={k}>{children}</G>; };
export const T: React.FC<{x?: number; y?: number; size: number; c?: string; en?: boolean; o?: number; anchor?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x = 0, y = 0, size, c = K.ink, en, o, anchor = 'middle', children}) => <text x={x} y={y} direction={en ? 'ltr' : 'rtl'} textAnchor={anchor} fontFamily={en ? EN : AR} fontWeight={en ? 700 : 800} fontSize={size} fill={c} opacity={o}>{children}</text>;
/** A flat painted sign with a thick lower edge, like a toy button. */
export const Tag: React.FC<{x: number; y: number; k?: number; w: number; h?: number; r?: number; size?: number; c?: string; ink?: string; en?: string; children: string}> = ({x, y, k = 1, w, h = 116, r = 0, size: sz = 74, c = K.cream, ink = K.ink, en, children}) => { const size = Math.min(sz, (w - 46) / (children.replace(/[\u064B-\u0652]/g, '').length * 0.46), en ? (h - 24) / 1.55 : 999); return <G x={x} y={y} k={k} r={r}><rect x={-w / 2} y={-h / 2 + 14} width={w} height={h} rx={26} fill={shade(c, -0.42)} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={c} /><rect x={-w / 2 + 9} y={-h / 2 + 8} width={w - 18} height={h - 18} rx={19} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={4} /><T y={en ? -h / 2 + size * 0.9 : size * 0.28} size={size} c={ink}>{children}</T>{en && <T en y={h / 2 - 16} size={Math.min(46, h * 0.24)} c={ink} o={0.85}>{en}</T>}</G>; };
export const Windows: React.FC<{w: number; h: number; n: number; c?: string}> = ({w, h, n, c = K.cream}) => <>{Array.from({length: n}, (_, i) => <rect key={i} x={(i + 0.24) * (w / n)} y={h * 0.24} width={(w / n) * 0.52} height={h * 0.54} rx={2} fill={c} />)}</>;
/** Floors stacked one by one; `n` may be fractional: the last one is still falling into place. */
export const Tower: React.FC<{n: number; w?: number; d?: number; fh?: number; c?: string; win?: number; tiers?: number[]; roof?: boolean; sq?: number}> = ({n, w = 200, d = 200, fh = 44, c = K.red, win = 4, tiers = [], roof, sq = 1}) => <g>{Array.from({length: Math.ceil(n)}, (_, i) => {
  const inset = tiers.filter((q) => i >= q).length * w * 0.12, u = clamp01(n - i), a = w - inset * 2, b = d - inset * 2, H = fh * sq;
  return <Box key={i} x={-a / 2} y={-b / 2} z={i * H + (1 - u) * (1 - u) * 500} w={a} d={b} h={H - 1} c={i % 2 ? c : shade(c, 0.1)} l={<Windows w={a} h={H} n={win} />} r={<Windows w={b} h={H} n={win} c={shade(K.cream, -0.2)} />} />;
})}{roof && <><Box x={-w / 2 - 8} y={-d / 2 - 8} z={Math.floor(n) * fh * sq} w={w + 16} d={d + 16} h={14} c={K.cream} /></>}</g>;

export type Hat = 'top' | 'cowboy' | 'cap' | 'wig' | 'hard' | 'none' | 'bun';
export type Mood = 'smile' | 'flat' | 'o' | 'sly' | 'sad' | 'grin';
type PP = {f?: 'L' | 'R'; c?: string; legs?: string; hat?: Hat; hc?: string; mood?: Mood; look?: number; talk?: number; blink?: number; stache?: boolean; specs?: boolean; a?: [number, number]; walk?: number; hair?: string; tie?: string; skin?: string; robe?: boolean; hop?: number; shut?: boolean};
/** A block person, feet on the grid point. `a` swings each arm: -1 down, 0 straight out at us, 1 up. */
export const Man: React.FC<PP> = ({f = 'L', c = K.teal, legs = K.dark, hat = 'none', hc = K.ink, mood = 'smile', look = 0, talk = 0, blink = 0, stache, specs, a = [-1, -1], walk, hair = '#5A3825', tie, skin = K.skin, robe, hop = 0, shut}) => {
  // a runs along the shoulders, b towards the front; both visible sides work the same way
  const B = (q: number, b: number, z: number, wa: number, wb: number, h: number, col: string, front?: React.ReactNode, key?: string) => f === 'L' ? <Box key={key} x={q} y={b} z={z + hop} w={wa} d={wb} h={h} c={col} l={front} /> : <Box key={key} x={b} y={q} z={z + hop} w={wb} d={wa} h={h} c={col} r={front} />;
  const st = walk === undefined ? 0 : Math.sin(walk) * 18, m = clamp01(talk), lx = look * 8, Z = 66;
  const arm = (i: 0 | 1) => { const u = a[i], q = i ? 46 : -68, h = Math.max(24, Math.abs(u) * 84), out = (1 - Math.abs(u)) * 62; return <g key={i}>{B(q, -13, u > 0 ? Z + 70 : Z + 94 - h, 22, 26 + out, h, c)}{B(q, -13 + (Math.abs(u) < 0.5 ? 26 + out : 0), u > 0 ? Z + 70 + h : Math.abs(u) < 0.5 ? Z + 70 : Z + 94 - h - 18, 22, Math.abs(u) < 0.5 ? 18 : 26, Math.abs(u) < 0.5 ? 24 : 18, skin)}</g>; };
  const eye = shut ? 1 : blink;
  return <g>
    {robe ? B(-50, -30, 0, 100, 60, Z, c) : <>{B(-42, -17 + st, 0, 36, 36, Z, legs)}{B(6, -17 - st, 0, 36, 36, Z, legs)}</>}
    {arm(0)}
    {B(-46, -27, Z, 92, 54, 96, c, <>{tie && <path d="M46 0 L58 16 L46 66 L34 16Z" fill={tie} />}{!tie && <path d="M46 6 V90" stroke={shade(c, -0.35)} strokeWidth={4} />}<path d="M28 0 L46 24 L64 0Z" fill={K.cream} opacity={tie ? 0 : 1} /></>)}
    {arm(1)}
    {B(-43, -39, Z + 96, 86, 78, 78, skin, <g>
      <path d="M0 0 H86 V14 H0Z" fill={hat === 'wig' ? '#fff' : hair} />
      {[26, 60].map((x) => <g key={x} transform={`translate(${x} 35)`}>{eye > 0.6 ? <path d="M-9 0 H9" stroke={K.ink} strokeWidth={5} strokeLinecap="round" /> : <><ellipse rx={11} ry={12 * (1 - eye)} fill="#fff" /><circle cx={lx * 0.7} cy={1} r={6} fill={K.ink} /></>}{specs && <circle r={15} fill="none" stroke={K.ink} strokeWidth={4} />}</g>)}
      {specs && <path d="M40 35 H46" stroke={K.ink} strokeWidth={4} />}
      <path d={mood === 'sly' ? 'M14 20 L36 26 M50 26 L72 18' : mood === 'sad' ? 'M14 26 L34 18 M52 18 L72 26' : mood === 'o' ? 'M14 18 H36 M50 18 H72' : 'M16 22 H36 M50 22 H70'} stroke={hat === 'wig' ? '#B9BCCB' : hair} strokeWidth={6} strokeLinecap="round" />
      {m > 0.05 ? <ellipse cx={43} cy={63} rx={11} ry={3 + m * 8} fill="#7A2430" /> : mood === 'o' ? <circle cx={43} cy={63} r={8} fill="#7A2430" /> : mood === 'grin' ? <path d="M26 57 H60 Q56 73 43 73 Q30 73 26 57Z" fill="#fff" stroke={K.ink} strokeWidth={3} /> : <path d={mood === 'sad' ? 'M30 68 Q43 56 56 68' : mood === 'flat' ? 'M31 63 H55' : 'M29 60 Q43 72 57 60'} fill="none" stroke={K.ink} strokeWidth={5} strokeLinecap="round" />}
      {stache && <path d="M43 50 Q28 44 18 58 Q32 60 43 54 Q54 60 68 58 Q58 44 43 50Z" fill={hair} />}
    </g>)}
    {hat === 'none' && B(-45, -41, Z + 172, 90, 82, 14, hair)}
    {hat === 'bun' && <>{B(-45, -41, Z + 172, 90, 82, 16, hair)}{B(-18, -20, Z + 188, 36, 36, 24, hair)}</>}
    {hat === 'top' && <>{B(-62, -56, Z + 170, 124, 112, 9, hc)}{B(-38, -34, Z + 179, 76, 68, 74, hc, <rect y={54} width={76} height={18} fill={K.red} />)}</>}
    {hat === 'cowboy' && <>{B(-70, -62, Z + 170, 140, 124, 10, hc)}{B(-36, -32, Z + 180, 72, 64, 40, hc, <rect y={26} width={72} height={12} fill={K.cream} />)}</>}
    {hat === 'cap' && <>{B(-45, -41, Z + 172, 90, 82, 20, hc)}{B(-40, 41, Z + 172, 80, 26, 7, hc)}</>}
    {hat === 'hard' && <>{B(-52, -48, Z + 170, 104, 96, 8, K.yellow)}{B(-38, -34, Z + 178, 76, 68, 26, K.yellow)}</>}
    {hat === 'wig' && <>{B(-52, -44, Z + 172, 104, 86, 20, '#F1EEF6')}{B(-58, -34, Z + 116, 14, 66, 60, '#F1EEF6')}{B(44, -34, Z + 116, 14, 66, 60, '#F1EEF6')}</>}
  </g>;
};
export const Bill: React.FC<{r?: number; s?: number}> = ({r = 0, s = 1}) => <g transform={`rotate(${r}) scale(${s})`}><Box x={-34} y={-19} w={68} d={38} h={7} c={K.green} t={<><rect x={5} y={5} width={58} height={28} fill="none" stroke={K.cream} strokeWidth={3} /><circle cx={34} cy={19} r={9} fill={K.cream} /></>} /></g>;
export const Shadow: React.FC<{w: number; d?: number; o?: number}> = ({w, d = w, o = 0.18}) => <polygon points={pts([P(-w / 2, -d / 2), P(w / 2 + 40, -d / 2), P(w / 2 + 40, d / 2), P(-w / 2, d / 2)])} fill={K.ink} opacity={o} />;
/** The playing board everything stands on. */
export const Board: React.FC<{w?: number; d?: number; c: string; h?: number; grid?: number; t?: React.ReactNode}> = ({w = 620, d = 620, c, h = 46, grid = 62, t}) => <Box x={-w / 2} y={-d / 2} z={-h} w={w} d={d} h={h} c={c} t={<><path d={Array.from({length: Math.floor(w / grid) + 1}, (_, i) => `M${i * grid} 0 V${d}`).join(' ') + Array.from({length: Math.floor(d / grid) + 1}, (_, i) => `M0 ${i * grid} H${w}`).join(' ')} stroke={shade(c, -0.2)} strokeOpacity={0.35} strokeWidth={3} />{t}</>} />;
export const Tree: React.FC<{c?: string}> = ({c = K.green}) => <><Box x={-9} y={-9} w={18} d={18} h={34} c={K.wood} /><Box x={-34} y={-34} z={34} w={68} d={68} h={48} c={c} /><Box x={-22} y={-22} z={82} w={44} d={44} h={34} c={c} /></>;
export const Derrick: React.FC<{k?: number}> = ({k = 1}) => { const n = Math.floor(k * 7); return <>{Array.from({length: n}, (_, i) => { const a = 78 - i * 9, z = i * 52; return <g key={i}><Box x={-a} y={-a} z={z} w={16} d={16} h={52} c={K.dark} /><Box x={a - 16} y={-a} z={z} w={16} d={16} h={52} c={K.dark} /><Box x={-a} y={a - 16} z={z} w={16} d={16} h={52} c={K.dark} /><Box x={-a} y={-a} z={z + 40} w={a * 2} d={12} h={12} c={K.wood} /><Box x={-a} y={a - 14} z={z + 40} w={a * 2} d={14} h={12} c={K.wood} /><Box x={a - 14} y={-a} z={z + 40} w={14} d={a * 2} h={12} c={K.wood} /><Box x={a - 16} y={a - 16} z={z} w={16} d={16} h={52} c={K.dark} /></g>; })}</>; };
