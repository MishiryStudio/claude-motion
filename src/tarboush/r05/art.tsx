import React from 'react';
import {clamp01, lerp} from '../../lib';

/** Assembly-manual inks. Red is kept for the forbidden thing. */
export const K = {page: '#E4EBEE', sheet: '#F7F9F7', line: '#1B2C4D', khaki: '#BFA66B', dark: '#8A7443', skin: '#F0DCC4', shade: '#DCC2A4', hair: '#5A3A25', steel: '#B7C6CF', red: '#C22A22', blue: '#7FA8C9'};
export const TECH = 'Alexandria, sans-serif';
const S = {stroke: K.line, strokeWidth: 7, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;

export const Txt: React.FC<{x: number; y: number; size: number; c?: string; a?: 'middle' | 'start' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, size, c = K.line, a = 'middle', o, children}) => (
  <text x={x} y={y} textAnchor={a} direction="rtl" fontFamily={TECH} fontWeight={800} fontSize={size} fill={c} opacity={o}>{children}</text>
);
/** Numbered balloon with its leader line, drawn on by k. */
export const Tag: React.FC<{n: string; from: [number, number]; to: [number, number]; k: number; c?: string}> = ({n, from, to, k, c = K.line}) => (
  <g opacity={clamp01(k * 4)}>
    <path d={`M${from.join(' ')}L${lerp(from[0], to[0], clamp01(k))} ${lerp(from[1], to[1], clamp01(k))}`} stroke={c} strokeWidth={6} /><circle cx={from[0]} cy={from[1]} r={10} fill={c} />
    <g transform={`translate(${to.join(' ')}) scale(${clamp01(k * 2 - 1)})`}><circle r={46} fill={K.sheet} stroke={c} strokeWidth={7} /><Txt x={0} y={19} size={52} c={c}>{n}</Txt></g>
  </g>
);

export const TACHE = 'M0 -10 Q-30 -40 -74 -22 Q-118 -2 -150 -34 Q-158 24 -104 36 Q-40 46 0 16 Q40 46 104 36 Q158 24 150 -34 Q118 -2 74 -22 Q30 -40 0 -10Z';
export const Tache: React.FC<{c?: string}> = ({c = K.hair}) => (
  <g><path d={TACHE} fill={c} {...S} /><path d="M-22 6 Q-70 18 -122 6 M22 6 Q70 18 122 6" fill="none" stroke={K.line} strokeWidth={4} opacity={0.5} strokeLinecap="round" /></g>
);
export const Cap: React.FC = () => (
  <g>
    <path d="M-168 -118 Q-206 -196 -120 -226 Q0 -262 120 -226 Q206 -196 168 -118 Q0 -150 -168 -118Z" fill={K.khaki} {...S} /><path d="M-168 -118 Q0 -152 168 -118 L164 -74 Q0 -108 -164 -74Z" fill={K.dark} {...S} />
    <path d="M-140 -82 Q0 -116 140 -82 Q110 -38 0 -44 Q-110 -38 -140 -82Z" fill={K.line} {...S} /><circle cy={-140} r={24} fill="#E8C75A" {...S} /><path d="M-9 -140 H9 M0 -149 V-131" stroke={K.line} strokeWidth={5} />
  </g>
);
/** Catalogue head, front view, about 330 × 430. brow: 0 calm, 1 worried. look: pupils -1..1. */
export const Face: React.FC<{cap?: boolean; beard?: number; foam?: number; tache?: number; brow?: number; look?: number; lookY?: number; hair?: string; mouth?: number; blank?: boolean; blink?: boolean}> = ({cap, beard = 0, foam = 0, tache = 0, brow = 0, look = 0, lookY = 0, hair = K.hair, mouth = 0, blank, blink}) => (
  <g>
    <path d="M-62 150 L-62 262 L62 262 L62 150Z" fill={K.shade} {...S} />
    {[-1, 1].map((s) => <path key={s} d={`M${s * 142} -30 q${s * 44} -10 ${s * 34} 44 q${s * -8} 36 ${s * -40} 24`} fill={K.skin} {...S} />)}
    <path d="M-146 -70 Q-150 90 -96 160 Q-50 212 0 212 Q50 212 96 160 Q150 90 146 -70 Q140 -196 0 -200 Q-140 -196 -146 -70Z" fill={K.skin} {...S} />
    <path d="M96 160 Q150 90 146 -70 L112 -60 Q118 70 62 180Z" fill={K.shade} />
    {!cap && <path d="M-148 -58 Q-164 -212 0 -222 Q164 -212 148 -58 Q132 -128 84 -140 Q-40 -120 -96 -146 Q-138 -120 -148 -58Z" fill={hair} {...S} />}
    {!blank && (
      <>
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 58} -28)`}>
            {blink ? <path d="M-24 2 Q0 14 24 2" fill="none" {...S} /> : <><ellipse rx={26} ry={20} fill="#fff" {...S} strokeWidth={6} /><circle cx={look * 11} cy={lookY * 8} r={10} fill={K.line} /></>}
            <path d={`M-30 ${-42 + s * brow * 12} Q0 ${-58 - brow * 6} 30 ${-42 - s * brow * 12}`} fill="none" stroke={hair} strokeWidth={14} strokeLinecap="round" />
          </g>
        ))}
        <path d="M-6 -30 Q-10 26 -26 40 Q-8 58 20 46" fill="none" {...S} /><path d={`M-40 ${128 - mouth * 6} Q0 ${128 + mouth * 22} 40 ${128 - mouth * 6}`} fill="none" {...S} />
      </>
    )}
    {beard > 0 && <g opacity={clamp01(beard * 2)} transform={`translate(0 ${(1 - beard) * 420}) rotate(${(1 - beard) * 24})`}><path d="M-146 30 Q-150 240 0 268 Q150 240 146 30 Q112 96 58 102 Q0 96 -58 102 Q-112 96 -146 30Z M-44 122 Q0 108 44 122 Q30 152 0 152 Q-30 152 -44 122Z" fillRule="evenodd" fill={hair} {...S} /><path d="M-80 140 L-70 200 M-30 176 L-24 236 M30 176 L26 236 M80 140 L70 200" stroke={K.line} strokeWidth={4} opacity={0.5} /></g>}
    {foam > 0 && <path opacity={clamp01(foam * 3)} d="M-140 40 Q-160 90 -124 120 Q-130 170 -84 180 Q-60 226 0 214 Q60 226 84 180 Q130 170 124 120 Q160 90 140 40 Q110 60 96 92 Q50 74 0 96 Q-50 74 -96 92 Q-110 60 -140 40Z" fill="#fff" {...S} />}
    {tache > 0 && <g transform={`translate(0 78) scale(${tache})`}><Tache c={hair} /></g>}
    {cap && <Cap />}
  </g>
);
/** Cut-throat razor. Edge along the bottom, pivot at 0,0. `open` in degrees. */
export const Razor: React.FC<{open?: number}> = ({open = 150}) => (
  <g>
    <g transform={`rotate(${open})`}><path d="M-10 -16 H300 Q330 0 300 18 H-10 Q-30 0 -10 -16Z" fill={K.red} {...S} /><circle cx={270} r={7} fill={K.sheet} /></g>
    <path d="M-20 -14 L-70 -20 L-86 -46 H-370 Q-392 -20 -384 30 H-96 L-70 12 L-20 12Z" fill={K.steel} {...S} /><path d="M-380 14 H-100" stroke="#fff" strokeWidth={8} /><circle r={15} fill={K.sheet} {...S} />
  </g>
);
export const Ban: React.FC<{r: number}> = ({r}) => (
  <g fill="none" stroke={K.red} strokeWidth={r * 0.17}><circle r={r} /><path d={`M${-r * 0.7} ${-r * 0.7}L${r * 0.7} ${r * 0.7}`} /></g>
);
export const Check: React.FC<{k: number; c?: string; s?: number}> = ({k, c = K.line, s = 1}) => <path transform={`scale(${s})`} d="M-34 2 L-8 30 L40 -34" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp01(k)} fill="none" stroke={c} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />;

// ---- the soldier as a kit. Origin is the middle of the figure, 760 tall ----
export const Boots: React.FC = () => <g>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M22 250 H98 V330 Q150 336 152 372 H22Z" fill={K.hair} {...S} /><path d="M22 372 H152 V388 H22Z" fill={K.line} {...S} /><path d="M52 270 H90 M52 290 H90 M52 310 H92" stroke={K.sheet} strokeWidth={5} /></g>)}</g>;
export const Tunic: React.FC<{c?: string}> = ({c = K.khaki}) => (
  <g>
    {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M14 60 H112 L104 256 H18Z" fill={K.dark} {...S} /><path d="M112 -130 Q168 -120 172 -60 L178 90 H120Z" fill={c} {...S} /><circle cx={150} cy={106} r={24} fill={K.skin} {...S} /></g>)}
    <path d="M-60 -146 Q-120 -140 -126 -110 L-120 84 H120 L126 -110 Q120 -140 60 -146 L0 -118Z" fill={c} {...S} />
    <path d="M0 -118 V84" {...S} strokeWidth={5} />{[-80, -40, 0].map((y) => <circle key={y} cx={16} cy={y} r={8} fill="#E8C75A" stroke={K.line} strokeWidth={4} />)}
    {[-1, 1].map((s) => <path key={s} d={`M${s * 36} -84 H${s * 98} V-34 H${s * 36}Z`} fill={K.dark} {...S} strokeWidth={5} />)}
    <path d="M-122 20 H122 V50 H-122Z" fill={K.hair} {...S} /><path d="M-22 14 H22 V56 H-22Z" fill="#E8C75A" {...S} />
  </g>
);
export const MiniHead: React.FC<{tache?: boolean; cap?: boolean; look?: number}> = ({tache, cap = true, look = 0}) => <g transform="translate(0 -236) scale(0.5)"><Face cap={cap} tache={tache ? 1 : 0} look={look} /></g>;
export const Trooper: React.FC<{tache?: boolean; coat?: string; look?: number}> = ({tache, coat, look}) => <g><Boots /><MiniHead tache={tache} look={look} /><Tunic c={coat} /></g>;
