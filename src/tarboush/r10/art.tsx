import React from 'react';
import {clamp01, lerp, rand} from '../../lib';

export const K = {sand: '#D9B577', deep: '#8D6536', shade: '#4A2C10', lit: '#F9E3B4', olive: '#6B6D45', olive2: '#4C4F32', canvas: '#CDBB8E', canvas2: '#A8966A', wood: '#8A5A2E', blue: '#2F6F86', ochre: '#A8472C', sea: '#2C7F8C', white: '#F6F0E2', red: '#B3231F'};
export const MIL = 'Tajawal, sans-serif';
export type Pt = [number, number];
const S = {stroke: '#2B2414', strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;

/** A line drawn in sand with a finger: near wall dark, far wall lit. */
export const Groove: React.FC<{d: string; w?: number; k?: number; o?: number}> = ({d, w = 18, k = 1, o = 1}) => k <= 0.002 ? null : (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
    {([[w * 0.32, w * 0.36, K.lit, 0.85, w], [-w * 0.26, -w * 0.3, K.shade, 0.6, w], [0, 0, K.deep, 1, w * 0.86]] as const).map(([x, y, c, op, sw], i) => <path key={i} d={d} transform={`translate(${x} ${y})`} stroke={c} strokeWidth={sw} opacity={op} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - clamp01(k)} />)}
  </g>
);
/** Anything standing on the table: its shadow falls down and to the right by its height. */
export const On: React.FC<{x: number; y: number; s?: number; r?: number; h?: number; sh: React.ReactNode; children: React.ReactNode; o?: number}> = ({x, y, s = 1, r = 0, h = 14, sh, children, o = 1}) => (
  <g opacity={o}><g transform={`translate(${x + h} ${y + h * 1.2}) rotate(${r}) scale(${s})`} opacity={0.42} fill={K.shade}>{sh}</g><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g></g>
);
export const Txt: React.FC<{x: number; y: number; size: number; c?: string; o?: number; children: React.ReactNode}> = ({x, y, size, c = K.shade, o, children}) => <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={MIL} fontWeight={900} fontSize={size} fill={c} opacity={o}>{children}</text>;
/** Paper flag on a pin. */
export const Flag: React.FC<{x: number; y: number; w: number; k: number; c?: string; size?: number; children: React.ReactNode}> = ({x, y, w, k, c = K.white, size = 56, children}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M6 6 L46 56" stroke={K.shade} strokeWidth={8} opacity={0.4} strokeLinecap="round" /><rect x={-w / 2 + 14} y={-104} width={w} height={92} fill={K.shade} opacity={0.35} /><rect x={-w / 2} y={-118} width={w} height={92} rx={5} fill={c} /><Txt x={0} y={-72 + size * 0.35} size={size} c={c === K.white ? K.shade : K.white}>{children}</Txt><path d="M0 -26 V0" stroke="#33312C" strokeWidth={7} /><circle r={9} fill={K.red} /></g>
);
// tanks point up; about 200 × 330
export const TankSh = <path d="M-100 -150 H-60 V-138 H60 V-150 H100 V160 H-100Z M-8 -230 H8 V-60 H-8Z" />;
export const Tank: React.FC = () => (
  <g>
    {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><rect x={58} y={-150} width={42} height={310} rx={8} fill={K.olive2} {...S} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M62 ${-136 + i * 20} H96`} stroke="#2B2414" strokeWidth={5} />)}</g>)}
    <path d="M-60 -138 H60 V146 H-60Z" fill={K.olive} {...S} /><path d="M-60 -92 H60 M-48 100 H48 M-48 116 H48 M-48 132 H48" stroke="#2B2414" strokeWidth={4} />
    <path d="M-9 -230 H9 V-50 H-9Z" fill={K.olive2} {...S} /><path d="M-13 -238 H13 V-216 H-13Z" fill={K.olive2} {...S} /><path d="M-46 -56 Q0 -84 46 -56 L54 30 Q0 66 -54 30Z" fill="#7D7F54" {...S} /><circle cx={16} cy={-2} r={19} fill={K.olive2} {...S} /><path d="M-34 -48 Q0 -66 34 -50" stroke="#A9AB7C" strokeWidth={6} fill="none" />
  </g>
);
/** The same outline in hessian over palm sticks, pegged at the corners. `lift` peels the lower right corner. */
export const Canvas: React.FC<{lift?: number; t?: number; frame?: number; cloth?: number}> = ({lift = 0, t = 0, frame = 1, cloth = 1}) => {
  const f = Math.sin(t * 9) * 5 * (0.3 + lift);
  return (
    <g>
      <g stroke={K.wood} strokeWidth={13} strokeLinecap="round" opacity={clamp01(frame * 3)}>
        {([[-92, -146, -92, 156], [92, -146, 92, 156], [-92, -146, 92, -146], [-92, 156, 92, 156], [-92, 4, 92, 4], [-92, -146, 92, 156], [0, -228, 0, -60]] as const).map(([a, b, c, d], i) => { const k = clamp01(frame * 3.4 - i * 0.36); return k > 0 && <path key={i} d={`M${a} ${b}L${lerp(a, c, k)} ${lerp(b, d, k)}`} />; })}
      </g>
      {cloth > 0 && <g>
        <clipPath id={`roll${Math.round(cloth * 100)}`}><rect x={-140} y={-250} width={280} height={lerp(0, 440, cloth)} /></clipPath>
        <g clipPath={`url(#roll${Math.round(cloth * 100)})`}>
          <path d={`M-104 -152 Q0 ${-146 + f} 104 -152 L102 ${lerp(160, 20, lift)} L${lerp(100, -34, lift)} 162 Q-40 ${158 - f} -104 162Z`} fill={K.canvas} {...S} />
          <path d="M-12 -232 H12 V-50 H-12Z" fill={K.canvas} {...S} /><path d={`M-50 -58 Q0 -80 50 -58 L56 ${28 + f} Q0 60 -56 28Z`} fill="#DCCB9F" {...S} />
          <path d={`M-62 -150 V158 M62 -150 V${lerp(158, 40, lift)}`} stroke={K.canvas2} strokeWidth={7} strokeDasharray="16 11" fill="none" /><circle cx={16} cy={-6} r={17} fill={K.canvas2} /><path d="M-96 -96 H96 M-96 92 H40" stroke={K.canvas2} strokeWidth={4} strokeDasharray="10 9" />
          {lift > 0.02 && <path d={`M102 ${lerp(160, 20, lift)} L${lerp(100, -34, lift)} 162 Q${lerp(100, -10, lift)} ${lerp(160, 60, lift) + f * 2} ${lerp(100, 10, lift)} ${lerp(160, 30, lift) + f * 2}Z`} fill="#EBDDB6" {...S} />}
        </g>
        {([[-104, -152, -1, -1], [104, -152, 1, -1], [-104, 162, -1, 1]] as const).map(([x, y, a, b], i) => <g key={i} opacity={band01(cloth, 0.8)}><path d={`M${x} ${y} l${a * 46} ${b * 40}`} stroke={K.white} strokeWidth={5} /><circle cx={x + a * 46} cy={y + b * 40} r={9} fill={K.wood} /></g>)}
      </g>}
    </g>
  );
};
const band01 = (x: number, a: number) => clamp01((x - a) / (1 - a));
export const LorrySh = <path d="M-92 -170 H92 V186 H-92Z" />;
/** Half of the lorry-shaped cover; side −1 or 1. Together they hide a tank. */
export const Cover: React.FC<{side: -1 | 1}> = ({side: s}) => (
  <g transform={`scale(${s} 1)`}><path d="M0 -64 H106 V184 H0Z" fill="#B7A377" {...S} />{[-30, 20, 70, 120, 164].map((y) => <path key={y} d={`M0 ${y} Q56 ${y - 12} 106 ${y}`} stroke="#8D7A50" strokeWidth={7} fill="none" />)}<path d="M0 -176 H74 Q88 -176 90 -156 V-72 H0Z" fill="#8B8458" {...S} /><path d="M0 -140 H72 V-108 H0Z" fill="#C9D6D2" {...S} /><rect x={90} y={-160} width={14} height={46} rx={5} fill="#3A3524" /></g>
);
export const Block: React.FC<{x: number; y: number; c: string; s?: number; k?: number}> = ({x, y, c, s = 15, k = 1}) => k <= 0 ? null : <g transform={`translate(${x} ${y - (1 - k) * 60})`} opacity={clamp01(k * 2)}><rect x={-s / 2 + 5} y={-s / 2 + 7} width={s} height={s * 1.5} fill={K.shade} opacity={0.42} /><rect x={-s / 2} y={-s / 2} width={s} height={s * 1.5} fill={c} /><path d={`M${-s / 2} ${-s / 2} h${s} v${s * 0.36} h${-s}Z`} fill="#fff" opacity={0.28} /></g>;
export const PlaneSh = <path d="M-10 -80 Q0 -96 10 -80 L14 -34 L150 -8 V22 L14 18 L9 78 L44 96 V110 L0 104 L-44 110 V96 L-9 78 L-14 18 L-150 22 V-8 L-14 -34Z" />;
export const Can: React.FC<{x: number; y: number; k: number; i: number}> = ({x, y, k, i}) => k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${(rand(i) - 0.5) * 9}) scale(${lerp(1.8, 1, k)})`} opacity={clamp01(k * 3)}><rect x={-20} y={-24} width={56} height={62} fill={K.shade} opacity={0.4} /><rect x={-28} y={-34} width={56} height={62} rx={5} fill="#9AA0A0" stroke="#3A3C3A" strokeWidth={4} /><path d="M-20 -26 L20 20 M20 -26 L-20 20" stroke="#6F7675" strokeWidth={5} /><circle cx={16} cy={-24} r={7} fill="#3A3C3A" /></g>;
