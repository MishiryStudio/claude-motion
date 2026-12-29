import React from 'react';
import {staticFile} from 'remotion';
import {clamp01, lerp, rand} from '../../lib';

/** Oil on canvas: no outlines, only strokes. Forms turn from a lit pigment to a shaded one, and the whole surface is repainted a few times a second. */
export const HEX = {umber: '#2e2016', brown: '#5e3d24', ochre: '#b67d2d', yellow: '#e5b848', cream: '#ead9b2', white: '#f3ead4', skin: '#dfa878', skinD: '#ad6d46', blue: '#2a4a88', blueL: '#7397c2', red: '#a8301f', green: '#56653f', grey: '#7a766d', greyL: '#bdb5a2', black: '#1a1411', sky: '#9fb4bd'} as const;
export type Pig = keyof typeof HEX;
export const AR = 'Katibeh, serif', EN = '"Playfair Display", serif';
export type P2 = [number, number];
export const q = (c: Pig) => `url(#o-${c})`;
export const BOIL = 7; // frames per repaint
export const Defs: React.FC<{f: number}> = ({f}) => {
  const n = Math.floor(f / BOIL);
  return <defs>
    {(Object.keys(HEX) as Pig[]).flatMap((c, i) => [['', 0.85], ['B', 1.9]].map(([k, s]) => <pattern key={c + k} id={`o-${c}${k}`} width={512} height={512} patternUnits="userSpaceOnUse" patternTransform={`translate(${Math.floor(rand(n * 3 + i) * 90)} ${Math.floor(rand(n * 5 + i + 40) * 90)}) scale(${s})`}><image href={staticFile(`thinair/oil/${c}.jpg`)} width={513} height={513} /></pattern>))}
    <filter id="rough" x="-5%" y="-5%" width="110%" height="110%" filterUnits="objectBoundingBox"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={n % 5} /><feDisplacementMap in="SourceGraphic" scale={9} xChannelSelector="R" yChannelSelector="G" /></filter>
    <radialGradient id="vig" cx="0.45" cy="0.5" r="0.72"><stop offset="0.45" stopColor="#120a05" stopOpacity={0} /><stop offset="1" stopColor="#120a05" stopOpacity={0.72} /></radialGradient>
    <radialGradient id="lamp"><stop offset="0" stopColor="#FFE7A6" stopOpacity={0.9} /><stop offset="0.5" stopColor="#F6C760" stopOpacity={0.35} /><stop offset="1" stopColor="#F6C760" stopOpacity={0} /></radialGradient>
  </defs>;
};
/** A painted shape; `sh` is a second pass of shadow pigment over part of it. */
export const P: React.FC<{d: string; c: Pig; big?: boolean; o?: number}> = ({d, c, big, o}) => <path d={d} fill={big ? `url(#o-${c}B)` : q(c)} opacity={o} />;
/** One loaded stroke of the brush. */
export const B: React.FC<{d: string; c: Pig; w: number; o?: number; k?: number}> = ({d, c, w, o, k = 1}) => k <= 0 ? null : <path d={d} fill="none" stroke={q(c)} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} pathLength={k < 1 ? 1 : undefined} strokeDasharray={k < 1 ? '1 1.2' : undefined} strokeDashoffset={k < 1 ? 1 - k : undefined} />;
export const G: React.FC<{x?: number; y?: number; s?: number; k?: number; r?: number; o?: number; sx?: number; children: React.ReactNode}> = ({x = 0, y = 0, s = 1, k = 1, r = 0, o, sx = 1, children}) => k <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * k * sx} ${s * k})`} opacity={o}>{children}</g>;
export const T: React.FC<{x?: number; y?: number; size: number; c?: Pig | string; en?: boolean; r?: number; o?: number; children: React.ReactNode}> = ({x = 0, y = 0, size, c = 'cream', en, r = 0, o, children}) => <text transform={`translate(${x} ${y}) rotate(${r})`} direction={en ? 'ltr' : 'rtl'} textAnchor="middle" fontFamily={en ? EN : AR} fontWeight={en ? 700 : 400} style={{fontFeatureSettings: '"lnum"'}} fontSize={size} fill={c in HEX ? q(c as Pig) : c} opacity={o}>{children}</text>;

export const Brush: React.FC<{x: number; y: number; c: Pig; s?: number; r?: number}> = ({x, y, c, s = 1, r = 28}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-13 -120 L-7 -430 Q0 -450 7 -430 L13 -120Z" fill={q('ochre')} /><path d="M4 -120 L4 -430 L7 -430 L13 -120Z" fill={q('brown')} /><path d="M-22 -62 L-15 -124 H15 L22 -62Z" fill={q('greyL')} /><path d="M-22 -80 H22" stroke={q('grey')} strokeWidth={6} /><path d="M-22 -64 Q-34 -20 0 8 Q34 -20 22 -64Z" fill={q(c)} /></g>;
const zig = (x: number, y: number, w: number, h: number, rows: number): P2[] => { const o: P2[] = []; for (let i = 0; i < rows; i++) { const a = y + (h * (i + 0.35)) / rows, b = y + (h * (i + 0.75)) / rows; o.push(i % 2 ? [x + w, a] : [x, a], i % 2 ? [x, b] : [x + w, b]); } return o; };
const at = (pts: P2[], k: number): P2 => { const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); let u = seg.reduce((a, b) => a + b, 0) * clamp01(k); for (let i = 0; i < seg.length; i++) { if (u <= seg[i]) return [lerp(pts[i][0], pts[i + 1][0], u / seg[i]), lerp(pts[i][1], pts[i + 1][1], u / seg[i])]; u -= seg[i]; } return pts[pts.length - 1]; };
/** Children appear under a brush that works across the area in rows. */
export const Painted: React.FC<{id: string; k: number; x: number; y: number; w: number; h: number; rows?: number; c?: Pig; tool?: number; children: React.ReactNode}> = ({id, k, x, y, w, h, rows = 6, c = 'blue', tool = 1, children}) => {
  if (k <= 0) return null; if (k >= 1) return <>{children}</>;
  const pts = zig(x, y, w, h, rows), [bx, by] = at(pts, k), sw = (h / rows) * 1.55, d = `M${pts.map((p) => p.join(' ')).join(' L')}`;
  return <><mask id={id} maskUnits="userSpaceOnUse" x={x - sw} y={y - sw} width={w + sw * 2} height={h + sw * 2}><path d={d} fill="none" stroke="#fff" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - k} filter="url(#rough)" /></mask><g mask={`url(#${id})`}>{children}</g>{tool > 0 && <Brush x={bx} y={by} c={c} s={tool} />}</>;
};
export const Frame: React.FC<{w: number; h: number; t?: number; children?: React.ReactNode; bg?: Pig}> = ({w, h, t = 46, children, bg = 'umber'}) => <g><path d={`M${-w / 2 - t + 14} ${-h / 2 - t + 22} h${w + 2 * t} v${h + 2 * t} h${-w - 2 * t}Z`} fill="#0c0704" opacity={0.5} /><P d={`M${-w / 2 - t} ${-h / 2 - t} h${w + 2 * t} v${h + 2 * t} h${-w - 2 * t}Z`} c="ochre" /><path d={`M${-w / 2 - t * 0.7} ${h / 2 + t * 0.7} V${-h / 2 - t * 0.7} H${w / 2 + t * 0.7}`} fill="none" stroke={q('yellow')} strokeWidth={t * 0.26} /><path d={`M${-w / 2 - t * 0.7} ${h / 2 + t * 0.7} H${w / 2 + t * 0.7} V${-h / 2 - t * 0.7}`} fill="none" stroke={q('brown')} strokeWidth={t * 0.26} />{[-1, 1].flatMap((a) => [-1, 1].map((b) => <circle key={`${a}${b}`} cx={a * (w / 2 + t / 2)} cy={b * (h / 2 + t / 2)} r={t * 0.42} fill={q('yellow')} />))}<P d={`M${-w / 2} ${-h / 2} h${w} v${h} h${-w}Z`} c={bg} />{children}</g>;

export type Who = 'han' | 'cop' | 'nazi' | 'fedora' | 'judge' | 'lady' | 'buyer';
export type Mood = 'plead' | 'smile' | 'flat' | 'o' | 'mad' | 'sad';
const COAT: Record<Who, [Pig, Pig]> = {han: ['greyL', 'grey'], cop: ['blue', 'black'], nazi: ['sky', 'grey'], fedora: ['brown', 'umber'], judge: ['umber', 'black'], lady: ['yellow', 'ochre'], buyer: ['green', 'umber']};
export const Head: React.FC<{who: Who; mood?: Mood; look?: number; talk?: number; blink?: number; tilt?: number}> = ({who, mood = 'flat', look = 0, talk = 0, blink = 0, tilt = 0}) => {
  const x = look * 10, fat = who === 'nazi' ? 1.18 : 1, m = clamp01(talk);
  return <g transform={`rotate(${tilt}) scale(${fat} 1)`}>
    <P d="M-34 60 H34 L40 118 H-40Z" c="skinD" />
    <P d="M-76 -20 Q-92 -10 -80 26 Q-70 34 -66 20Z M76 -20 Q92 -10 80 26 Q70 34 66 20Z" c="skinD" />
    <P d="M-72 -56 Q-60 -104 0 -106 Q60 -104 72 -56 Q80 26 40 72 Q0 104 -40 72 Q-80 26 -72 -56Z" c="skin" />
    <P d="M20 -104 Q62 -98 72 -56 Q80 26 40 72 Q18 90 0 92 Q44 40 42 -20 Q42 -70 20 -104Z" c="skinD" o={0.85} />
    <B d="M-50 24 q10 16 24 10" c="red" w={16} o={0.35} /><B d="M-44 -70 q30 -18 60 -8" c="cream" w={15} o={0.55} />
    {[-28, 28].map((e) => <g key={e} transform={`translate(${e + x * 0.5} -8)`}><B d="M-14 0 h28" c="white" w={18 * (1 - blink * 0.85)} />{blink < 0.6 && <circle cx={x * 0.55} cy={1} r={8} fill={HEX.black} />}<B d={mood === 'mad' ? `M-20 ${e < 0 ? -30 : -16} L20 ${e < 0 ? -16 : -30}` : mood === 'plead' || mood === 'sad' ? `M-20 ${e < 0 ? -18 : -34} L20 ${e < 0 ? -34 : -18}` : mood === 'o' ? 'M-20 -32 q20 -12 40 0' : 'M-20 -24 q20 -8 40 0'} c={who === 'han' ? 'grey' : 'umber'} w={11} /></g>)}
    <B d={`M${x * 0.8 + 2} -4 q${10 + x * 0.4} 22 ${2} 32 q-8 4 -14 0`} c="skinD" w={11} /><B d={`M${x * 0.8 - 4} 2 v18`} c="cream" w={6} o={0.6} />
    {who === 'han' && <B d={`M${x * 0.7 - 24} 42 q24 -10 48 0`} c="grey" w={11} />}
    {m > 0.05 || mood === 'o' ? <ellipse cx={x * 0.7} cy={62} rx={17} ry={5 + Math.max(m, mood === 'o' ? 0.7 : 0) * 15} fill={HEX.umber} /> : <B d={mood === 'smile' ? `M${x * 0.7 - 24} 56 q24 20 48 0` : mood === 'sad' || mood === 'plead' ? `M${x * 0.7 - 20} 66 q20 -14 40 0` : mood === 'mad' ? `M${x * 0.7 - 20} 62 h40` : `M${x * 0.7 - 20} 60 q20 6 40 0`} c="red" w={9} />}
    {who === 'han' && <><P d="M-78 -20 Q-96 -112 -10 -126 Q84 -128 80 -22 Q72 -54 50 -78 Q0 -100 -40 -78 Q-66 -60 -78 -20Z" c="greyL" /><B d="M-60 -76 Q-20 -116 50 -92 M-66 -56 Q-50 -90 -20 -98" c="white" w={12} /><B d="M40 -104 Q74 -84 76 -40" c="grey" w={16} /></>}
    {who === 'cop' && <><P d="M-84 -58 Q-104 -128 0 -136 Q104 -128 84 -58Z" c="blue" /><P d="M-82 -76 H82 V-50 H-82Z" c="black" /><P d="M-74 -54 Q0 -18 74 -54 Q70 -28 0 -22 Q-70 -28 -74 -54Z" c="black" /><circle cy={-98} r={15} fill={q('yellow')} /></>}
    {who === 'nazi' && <><P d="M-92 -60 Q-124 -138 0 -152 Q124 -138 92 -60Z" c="greyL" /><P d="M-86 -80 H86 V-52 H-86Z" c="umber" /><B d="M-80 -68 h160" c="yellow" w={9} /><P d="M-78 -56 Q0 -18 78 -56 Q72 -26 0 -20 Q-72 -26 -78 -56Z" c="black" /></>}
    {(who === 'fedora' || who === 'buyer') && <><P d="M-74 -62 L-60 -146 Q-20 -164 2 -142 Q30 -162 62 -144 L74 -62Z" c={who === 'buyer' ? 'green' : 'brown'} /><P d="M-74 -88 H74 V-62 H-74Z" c="black" /><P d="M-124 -52 Q-40 -78 0 -68 Q60 -78 122 -58 Q118 -34 60 -36 Q0 -24 -76 -34 Q-122 -34 -124 -52Z" c={who === 'buyer' ? 'umber' : 'umber'} /></>}
    {who === 'judge' && <><P d="M-84 30 Q-104 -116 0 -124 Q104 -116 84 30 Q66 20 66 -40 Q0 -84 -66 -40 Q-66 20 -84 30Z" c="umber" /></>}
    {who === 'lady' && <><P d="M-80 20 Q-104 -128 4 -134 Q104 -128 78 -20 Q60 -66 0 -72 Q-60 -66 -66 -20Z" c="blue" /><B d="M-66 -60 Q0 -104 66 -62" c="blueL" w={22} /><P d="M-60 -100 Q-150 -60 -120 90 Q-100 100 -86 60 Q-100 -20 -50 -70Z" c="yellow" /><circle cx={-76} cy={48} r={11} fill={q('white')} /></>}
  </g>;
};
export const Arm: React.FC<{from: P2; to: P2; c: Pig; sh: Pig; bend?: number; w?: number; hand?: React.ReactNode; up?: boolean}> = ({from, to, c, sh, bend = 1, w = 66, hand}) => {
  const dx = to[0] - from[0], dy = to[1] - from[1], l = Math.hypot(dx, dy) || 1, b = Math.max(20, 300 - l) * 0.5 * bend, cx = (from[0] + to[0]) / 2 - (dy / l) * b, cy = (from[1] + to[1]) / 2 + (dx / l) * b, d = `M${from[0]} ${from[1]} Q${cx} ${cy} ${to[0]} ${to[1]}`, a = Math.atan2(to[1] - cy, to[0] - cx);
  return <g><B d={d} c={sh} w={w + 10} /><B d={d} c={c} w={w - 10} /><g transform={`translate(${to[0]} ${to[1]}) rotate(${(a * 180) / Math.PI})`}><B d="M2 0 h10" c="white" w={w * 0.86} /><P d="M22 -26 Q72 -34 78 0 Q72 34 22 26Z" c="skin" /><B d="M40 -26 q10 -18 26 -12" c="skin" w={15} /><B d="M34 18 q20 8 34 -4" c="skinD" w={9} /></g>{hand && <g transform={`translate(${to[0] + Math.cos(a) * 54} ${to[1] + Math.sin(a) * 54})`}>{hand}</g>}</g>;
};
/** Half figure, waist at the origin, about 560 tall. */
export const Bust: React.FC<{who: Who; mood?: Mood; look?: number; talk?: number; blink?: number; tilt?: number; l?: P2 | null; r?: P2 | null; lh?: React.ReactNode; rh?: React.ReactNode; bend?: P2}> = ({who, l = [-170, -20], r = [170, -20], lh, rh, bend = [1, -1], ...h}) => {
  const [c, sh] = COAT[who], f = who === 'nazi' ? 1.35 : 1;
  return <g>
    <G x={0} y={-420}><Head who={who} {...h} /></G>
    <g transform={`scale(${f} 1)`}><P d="M-128 -270 Q-60 -320 0 -320 Q60 -320 128 -270 Q150 -120 146 20 H-146 Q-150 -120 -128 -270Z" c={sh} /><P d="M-124 -266 Q-60 -314 -20 -316 Q20 -150 10 20 H-138 Q-144 -120 -124 -266Z" c={c} />
      {who !== 'lady' && <><P d="M-40 -318 L0 -170 L40 -318Z" c="white" /><P d="M-12 -300 H12 L18 -220 L0 -180 L-18 -220Z" c={who === 'han' ? 'red' : who === 'judge' ? 'white' : 'black'} /><B d="M-44 -314 L-6 -160 M44 -314 L6 -160" c={sh} w={18} /></>}
      {who === 'cop' && [-110, -60, -10].map((y) => <circle key={y} cx={14} cy={y} r={9} fill={q('yellow')} />)}
      {who === 'nazi' && <><B d="M-84 -200 h44 M-84 -178 h44" c="red" w={13} />{[-86, -62, -38].map((x) => <circle key={x} cx={x} cy={-146} r={12} fill={q('yellow')} />)}<P d="M-146 -36 H146 V6 H-146Z" c="brown" /><circle cy={-15} r={18} fill={q('yellow')} /></>}
      {who === 'lady' && <P d="M-50 -318 Q0 -270 50 -318 L30 -250 H-30Z" c="white" />}
      <B d="M-104 -250 Q-120 -150 -118 -40" c={who === 'han' ? 'white' : who === 'cop' ? 'blueL' : c} w={13} o={0.7} /></g>
    {l && <Arm from={[-112 * f, -236]} to={l} c={c} sh={sh} bend={bend[0]} hand={lh} />}{r && <Arm from={[112 * f, -236]} to={r} c={sh} sh={who === 'cop' ? 'blue' : 'umber'} bend={bend[1]} hand={rh} />}
  </g>;
};
/** Not a real Vermeer, which is rather the point: a girl, a window, blue and yellow. */
export const Vermeer: React.FC<{sign?: React.ReactNode}> = ({sign}) => <g><clipPath id="vm"><rect x={-230} y={-290} width={460} height={580} /></clipPath><g clipPath="url(#vm)"><P d="M-230 -290 H230 V290 H-230Z" c="greyL" /><P d="M40 -290 H230 V290 H-20Z" c="grey" o={0.8} /><P d="M-230 -250 L-130 -210 V60 L-230 130Z" c="white" /><B d="M-230 -110 L-130 -90 M-182 -230 V90" c="brown" w={10} /><P d="M60 -230 H200 V-90 H60Z" c="ochre" /><P d="M76 -214 H184 V-106 H76Z" c="green" /><G x={20} y={250} s={0.94}><Bust who="lady" look={-0.8} l={[-110, -120]} r={[60, -110]} bend={[-0.6, 0.8]} /></G><P d="M-230 200 H230 V290 H-230Z" c="red" /><B d="M-220 226 H220" c="blue" w={26} /><P d="M-190 130 Q-196 210 -150 214 Q-104 210 -110 130Z" c="cream" /></g>{sign}</g>;
