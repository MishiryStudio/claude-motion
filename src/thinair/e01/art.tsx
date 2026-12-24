import React from 'react';
import {clamp01, lerp, rand} from '../../lib';

/** Old tram tickets: one dark ink on cheap coloured stock, with a second colour printed slightly off register. */
export const P = {ink: '#2A2320', cream: '#F4E7C8', pink: '#EDB9A6', sage: '#BFCFA9', sky: '#AFCBD0', must: '#EBC566', buff: '#E4CFA2', lilac: '#CDBBD0', red: '#C8372B', green: '#2F6B57', skin: '#D79C6C', skin2: '#BE8254', white: '#FBF4E2', khaki: '#A98F58', navy: '#3A4A63', wood: '#1E3A33', wood2: '#17302A', gold: '#E0A634'};
export const RK = 'Rakkas, serif';
export const st = {stroke: P.ink, strokeWidth: 7, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;

export const T: React.FC<{x: number; y: number; size: number; c?: string; o?: number; r?: number; children: React.ReactNode}> = ({x, y, size, c = P.ink, o, r = 0, children}) => (
  <text transform={`translate(${x} ${y}) rotate(${r})`} textAnchor="middle" direction="rtl" fontFamily={RK} fontSize={size} fill={c} opacity={o}>{children}</text>
);
/** Placed at its base, scaled by a spring value. */
export const G: React.FC<{x?: number; y?: number; s?: number; k?: number; r?: number; children: React.ReactNode}> = ({x = 0, y = 0, s = 1, k = 1, r = 0, children}) => k <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * k})`}>{children}</g>;

export const Bubble: React.FC<{x: number; y: number; w: number; h: number; k: number; tail: [number, number]; size?: number; c?: string; children: React.ReactNode}> = ({x, y, w, h, k, tail, size = 80, c = P.white, children}) => (
  <G x={x} y={y} k={k}>
    <path d={`M-34 ${h * 0.3} L${tail[0]} ${tail[1]} L40 ${h * 0.3}Z`} fill={c} {...st} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.42} fill={c} {...st} />
    <path d={`M-28 ${h * 0.3} L${tail[0] * 0.8} ${tail[1] * 0.8} L34 ${h * 0.3}Z`} fill={c} />
    <T x={0} y={size * 0.33} size={size}>{children}</T>
  </G>
);
export const Stamp: React.FC<{x: number; y: number; k: number; r?: number; w: number; size: number; c?: string; children: React.ReactNode}> = ({x, y, k, r = -10, w, size, c = P.red, children}) => k <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lerp(2.3, 1, clamp01(k))})`} opacity={clamp01(k * 1.8)}>
    <rect x={-w / 2} y={-size * 0.72} width={w} height={size * 1.44} rx={16} fill={P.white} stroke={c} strokeWidth={12} /><rect x={-w / 2 + 16} y={-size * 0.72 + 16} width={w - 32} height={size * 1.44 - 32} rx={8} fill="none" stroke={c} strokeWidth={4} />
    <T x={0} y={size * 0.34} size={size} c={c}>{children}</T>
  </g>
);

export type Mood = 'smile' | 'flat' | 'open' | 'o' | 'sly' | 'mad';
export type Kind = 'hef' | 'ram' | 'kom';
type Face = {kind: Kind; mood?: Mood; look?: number; talk?: number; blink?: number; sweat?: number};
/** Head only, chin near y=70, about 190 wide. */
export const Head: React.FC<Face> = ({kind, mood = 'smile', look = 0, talk = 0, blink = 0, sweat = 0}) => {
  const open = Math.abs(talk) * 20, wide = mood === 'o' || mood === 'open', eye = kind === 'hef' ? 24 : 17;
  return (
    <g>
      <path d="M-34 60 H34 V120 H-34Z" fill={P.skin2} {...st} />
      <circle cx={-90} cy={4} r={19} fill={P.skin} {...st} /><circle cx={90} cy={4} r={19} fill={P.skin} {...st} />
      <path d={kind === 'ram' ? 'M-84 -60 H84 V10 Q76 92 0 100 Q-76 92 -84 10Z' : 'M-90 -60 H90 V14 Q90 96 0 98 Q-90 96 -90 14Z'} fill={P.skin} {...st} />
      {[-36, 36].map((x) => <g key={x}><ellipse cx={x} cy={-14} rx={eye} ry={(wide ? eye * 1.2 : mood === 'sly' ? eye * 0.55 : eye) * (1 - blink * 0.92)} fill={P.white} {...st} strokeWidth={6} />{blink < 0.6 && <circle cx={x + look * eye * 0.5} cy={-13} r={kind === 'hef' ? 9 : 8} fill={P.ink} />}</g>)}
      {mood === 'sly' && <path d="M-66 -44 L-12 -34 M12 -44 Q40 -66 66 -52" fill="none" {...st} strokeWidth={10} />}
      {mood === 'mad' && <path d="M-68 -58 L-14 -36 M68 -58 L14 -36" fill="none" {...st} strokeWidth={12} />}
      {mood !== 'sly' && mood !== 'mad' && <path d={`M-62 ${wide ? -62 : -50} Q-38 ${wide ? -74 : -58} -14 ${wide ? -60 : -46} M62 ${wide ? -62 : -50} Q38 ${wide ? -74 : -58} 14 ${wide ? -60 : -46}`} fill="none" {...st} strokeWidth={9} />}
      <path d="M-6 -4 Q-20 24 2 26" fill="none" {...st} strokeWidth={6} />
      {mood === 'smile' && open < 5 && <path d="M-30 58 Q0 80 30 58" fill="none" {...st} />}
      {mood === 'sly' && open < 5 && <path d="M-26 62 Q14 76 40 48" fill="none" {...st} />}
      {(mood === 'flat' || mood === 'mad') && open < 5 && <path d={mood === 'mad' ? 'M-26 72 Q0 56 26 72' : 'M-24 64 H24'} fill="none" {...st} />}
      {(open >= 5 || wide) && <ellipse cx={0} cy={66} rx={wide ? 20 : 26} ry={Math.max(open, wide ? 18 : 6)} fill="#5B1D1A" {...st} strokeWidth={5} />}
      {kind === 'hef' && <path d="M-58 48 Q-34 18 0 36 Q34 18 58 48 Q28 56 0 46 Q-28 56 -58 48Z" fill={P.ink} />}
      {kind === 'ram' && <path d="M-38 42 Q-18 30 -3 38 M38 42 Q18 30 3 38" fill="none" stroke={P.ink} strokeWidth={8} strokeLinecap="round" />}
      {kind === 'kom' && <path d="M-74 36 Q-50 56 0 34 Q50 56 74 36 Q50 26 0 28 Q-50 26 -74 36Z" fill={P.ink} />}
      {kind === 'hef' && <g><path d="M-98 -44 Q-112 -120 -44 -138 Q40 -160 90 -112 Q112 -84 98 -44 Q0 -76 -98 -44Z" fill={P.white} {...st} /><path d="M-96 -66 Q0 -132 88 -110 M-60 -130 Q30 -120 98 -62" fill="none" {...st} strokeWidth={5} /></g>}
      {kind === 'ram' && <g transform="rotate(7)"><path d="M-80 -54 L-60 -170 Q0 -184 60 -170 L80 -54 Q0 -40 -80 -54Z" fill={P.red} {...st} /><path d="M0 -176 Q70 -186 84 -130 L82 -86" fill="none" {...st} /></g>}
      {kind === 'kom' && <g><path d="M-100 -66 Q-116 -130 0 -140 Q116 -130 100 -66Z" fill={P.navy} {...st} /><path d="M-94 -76 H94 V-50 H-94Z" fill={P.ink} /><path d="M-96 -50 Q0 -14 96 -50Z" fill={P.ink} {...st} /><circle cx={0} cy={-94} r={17} fill={P.gold} {...st} strokeWidth={5} /></g>}
      {sweat > 0 && <path d={`M104 ${-60 + sweat * 60} q-18 28 0 36 q18 -8 0 -36Z`} fill={P.sky} {...st} strokeWidth={5} opacity={1 - sweat * 0.6} />}
    </g>
  );
};
const Arm: React.FC<{from: [number, number]; to: [number, number]; c: string; bend?: number}> = ({from, to, c, bend = 40}) => {
  const mx = (from[0] + to[0]) / 2, my = (from[1] + to[1]) / 2 + bend, d = `M${from[0]} ${from[1]} Q${mx} ${my} ${to[0]} ${to[1]}`;
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={P.ink} strokeWidth={64} /><path d={d} stroke={c} strokeWidth={50} /><circle cx={to[0]} cy={to[1]} r={28} fill={P.skin} {...st} /></g>;
};
/** Full figure, feet at 0,0, about 640 high. Hands are targets in the figure's own space. */
export const Guy: React.FC<Face & {l?: [number, number]; r?: [number, number]; walk?: number; tilt?: number; children?: React.ReactNode}> = ({kind, l = [-120, -190], r = [120, -190], walk = 0, tilt = 0, children, ...face}) => {
  const c = kind === 'hef' ? '#7FA0A6' : kind === 'ram' ? '#6B4A55' : P.khaki, s = Math.sin(walk);
  return (
    <g>
      <path d={`M-38 -60 L${-42 + s * 34} 0 M38 -60 L${42 - s * 34} 0`} fill="none" stroke={P.ink} strokeWidth={36} strokeLinecap="round" />
      <path d={`M${-70 + s * 34} 6 h54 M${16 - s * 34} 6 h54`} stroke={P.ink} strokeWidth={22} strokeLinecap="round" />
      <g transform={`rotate(${tilt} 0 -60)`}>
        <path d={kind === 'hef' ? 'M-78 -400 Q0 -430 78 -400 L132 -34 Q0 -10 -132 -34Z' : 'M-84 -396 Q0 -428 84 -396 L92 -130 L84 -44 H8 L0 -120 L-8 -44 H-84 L-92 -130Z'} fill={c} {...st} />
        {kind === 'hef' && <path d="M0 -412 V-250 M-60 -330 L-80 -60 M56 -330 L84 -60" fill="none" {...st} strokeWidth={5} opacity={0.65} />}
        {kind === 'ram' && <g><path d="M-34 -414 L0 -290 L34 -414Z" fill={P.white} {...st} strokeWidth={5} /><path d="M-10 -404 H10 L14 -316 L0 -296 L-14 -316Z" fill={P.green} {...st} strokeWidth={4} /><path d="M-40 -410 L-58 -330 L0 -260 L58 -330 L40 -410" fill="none" {...st} strokeWidth={5} /></g>}
        {kind === 'kom' && <g>{[-370, -310, -250, -190].map((y) => <circle key={y} cx={0} cy={y} r={9} fill={P.gold} {...st} strokeWidth={4} />)}<path d="M-72 -396 L74 -180" stroke={P.ink} strokeWidth={18} /><path d="M34 -196 h104 v92 h-104Z" fill="#8A4E2C" {...st} /><path d="M34 -196 h104 l-20 42 h-64Z" fill="#A86438" {...st} strokeWidth={5} /></g>}
        <G y={-500}><Head kind={kind} {...face} /></G>
        <Arm from={[-74, -368]} to={l} c={c} /><Arm from={[74, -368]} to={r} c={c} />
        {children}
      </g>
    </g>
  );
};

/** Cairo tram, wheels on y=0, 860 wide. `roll` is distance travelled. */
export const Tram: React.FC<{roll?: number; children?: React.ReactNode; crowd?: number; t?: number}> = ({roll = 0, children, crowd = 1, t = 0}) => (
  <g>
    <path d="M60 -470 L190 -610 H290" fill="none" {...st} strokeWidth={9} />
    {[-270, 270].map((x) => <g key={x}>{[-62, 62].map((d) => <g key={d} transform={`translate(${x + d} -44) rotate(${roll / 0.78})`}><circle r={46} fill="#6C625A" {...st} /><circle r={14} fill={P.ink} /><path d="M-40 0 H40 M0 -40 V40" {...st} strokeWidth={6} /></g>)}</g>)}
    <path d="M-430 -90 H430 V-230 H-430Z" fill={P.green} {...st} />
    <path d="M-430 -230 H430 V-430 H-430Z" fill={P.cream} {...st} />
    {[-340, -204, -68, 68, 204, 340].map((x, i) => (
      <g key={x}><clipPath id={`tw${i}`}><rect x={x - 52} y={-404} width={104} height={154} rx={12} /></clipPath><rect x={x - 52} y={-404} width={104} height={154} rx={12} fill="#6E8F93" />
        <g clipPath={`url(#tw${i})`}>{crowd > 0 && <g transform={`translate(${x + (rand(i) - 0.5) * 24} ${-268 + Math.sin(t * 7 + i * 1.7) * 5}) scale(0.5)`}><Head kind={(['kom', 'ram', 'hef'] as Kind[])[Math.floor(rand(i + 5) * 3)]} mood="flat" look={Math.sin(t + i)} /></g>}</g>
        <rect x={x - 52} y={-404} width={104} height={154} rx={12} fill="none" {...st} /></g>
    ))}
    <path d="M-456 -430 Q-440 -474 -380 -474 H380 Q440 -474 456 -430Z" fill="#3F8068" {...st} />
    <path d="M-450 -90 H450 V-66 H-450Z" fill={P.ink} />
    <path d="M-430 -206 H430" stroke={P.gold} strokeWidth={7} /><circle cx={0} cy={-160} r={52} fill={P.white} {...st} /><T x={0} y={-140} size={64} c={P.red}>30</T>
    {children}
  </g>
);
export const Note: React.FC<{c?: string}> = ({c = P.sage}) => <g><rect x={-70} y={-36} width={140} height={72} rx={5} fill={c} {...st} strokeWidth={5} /><circle r={21} fill="none" {...st} strokeWidth={4} /><path d="M-56 -22 h20 M36 22 h20" {...st} strokeWidth={4} /></g>;
export const Cash: React.FC<{n: number}> = ({n}) => <g>{Array.from({length: n}, (_, i) => <g key={i} transform={`translate(${(rand(i) - 0.5) * 12} ${-i * 15})`}><path d="M-92 0 L-60 -34 H92 L60 0Z" fill={i % 2 ? P.sage : '#A8BD92'} {...st} strokeWidth={4} /></g>)}</g>;
export const Coin: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><circle r={46} fill="#D9D3C4" {...st} /><circle r={33} fill="none" {...st} strokeWidth={4} /><T x={0} y={16} size={44}>قرش</T></g>;
export const Cig: React.FC<{t: number}> = ({t}) => <g><rect x={-60} y={-9} width={92} height={18} rx={5} fill={P.white} {...st} strokeWidth={5} /><rect x={-60} y={-9} width={30} height={18} rx={5} fill={P.gold} {...st} strokeWidth={5} /><path d={`M42 -12 q${Math.sin(t * 3) * 18} -34 4 -62 q${-Math.sin(t * 3) * 22} -30 6 -64`} fill="none" stroke={P.ink} strokeWidth={5} strokeLinecap="round" opacity={0.45} /></g>;

/** Building row used behind street scenes, drawn as one-colour engraving. */
export const Street: React.FC<{x: number; c: string}> = ({x, c}) => (
  <g transform={`translate(${x} 0)`}>{Array.from({length: 9}, (_, i) => { const w = 210, h = 380 + rand(i + 2) * 230; return <g key={i} transform={`translate(${i * w - 260} 1130)`}><path d={i % 3 === 1 ? `M0 0 V${-h} Q${w / 2} ${-h - 110} ${w - 8} ${-h} V0Z` : `M0 0 V${-h} H${w - 8} V0Z`} fill={c} {...st} strokeWidth={5} />{Array.from({length: Math.floor(h / 120)}, (_, r) => [48, 128].map((cx) => <path key={`${r}${cx}`} d={`M${cx - 20} ${-h + 100 + r * 112} v-46 q20 -30 40 0 v46Z`} fill={P.ink} opacity={0.32} />))}</g>; })}</g>
);

/** The ticket itself: scalloped tear lines, double rule, printed header and fare strip. */
export const Ticket: React.FC<{paper: string; no: number; hole: number; children: React.ReactNode; id: string}> = ({paper, no, hole, children, id}) => {
  const n = 24, w = 960 / n, edge = (y: number, dir: 1 | -1) => Array.from({length: n}, () => `a${w * 0.27} ${w * 0.27} 0 0 0 ${dir * w * 0.54} 0 h${dir * w * 0.46}`).join(' ');
  const hx = 936, hy = 216, hr = 34 * hole;
  const out = `M60 110 ${edge(110, 1)} V1440 ${edge(1440, -1)}Z`;
  return (
    <g>
      <path d={out} fill="#0B1916" opacity={0.45} transform="translate(12 16)" />
      <path fillRule="evenodd" d={`${out} M${hx - hr} ${hy} a${hr} ${hr} 0 1 0 ${hr * 2} 0 a${hr} ${hr} 0 1 0 ${-hr * 2} 0Z`} fill={paper} />
      <clipPath id={`tk${id}`}><path d="M100 420 H980 V1330 H100Z" /></clipPath><g clipPath={`url(#tk${id})`}>{children}</g>
      <path d="M100 420 H980 V1330 H100Z" fill="none" {...st} strokeWidth={6} /><path d="M84 140 H996 V1410 H84Z" fill="none" stroke={P.ink} strokeWidth={3} />
      <T x={184} y={192} size={34} c={P.red}>{`No ${String(4730 + no).padStart(6, '0')}`}</T><T x={540} y={192} size={36}>ترام القاهرة · خط 30</T>
      {Array.from({length: 10}, (_, i) => <g key={i}><rect x={100 + i * 88} y={1346} width={88} height={50} fill={i === no ? P.ink : 'none'} stroke={P.ink} strokeWidth={3} /><T x={144 + i * 88} y={1385} size={36} c={i === no ? paper : P.ink}>{i + 1}</T></g>)}
      {hole > 0 && <circle cx={hx} cy={hy} r={hr} fill="none" stroke={P.ink} strokeWidth={3} opacity={0.5} />}
    </g>
  );
};
export const Punch: React.FC<{k: number; bite: number}> = ({k, bite}) => k <= 0 ? null : (
  <g transform={`translate(${936 + (1 - k) * 420} ${216 - (1 - k) * 120}) rotate(${-14 + (1 - k) * 20})`}>
    <g transform={`rotate(${lerp(-13, 0, bite)} 150 0)`}><path d="M-40 -46 L150 -34 Q300 -60 420 -150 L446 -108 Q320 10 150 0 L-34 -14Z" fill="#B9B4A8" {...st} /></g>
    <g transform={`rotate(${lerp(13, 0, bite)} 150 0)`}><path d="M-40 46 L150 34 Q300 60 420 150 L446 108 Q320 -10 150 0 L-34 14Z" fill="#D6D1C4" {...st} /></g><circle cx={150} cy={0} r={18} fill={P.gold} {...st} />
  </g>
);
