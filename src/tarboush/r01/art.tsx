import React from 'react';
import {clamp01, easeIn, easeOut, lerp, prog, rand} from '../../lib';

export const P = {cream: '#F3E4C6', cream2: '#E6D0A6', tan: '#CFAE7C', skin: '#D9A877', skin2: '#C08E5E', red: '#C3261F', red2: '#971A17', ink: '#231A1C', ink2: '#3C2E31', white: '#FCF6E8', gold: '#E0A33A', gold2: '#B97A20'};
export const KUFI = '"Noto Kufi Arabic", sans-serif';
/** A layer of paper: everything inside casts one hard-edged shadow. */
export const Sheet: React.FC<{h?: number; children: React.ReactNode; tf?: string; o?: number}> = ({h = 9, children, tf, o}) => <g transform={tf} opacity={o}><g style={{filter: `drop-shadow(${h * 0.7}px ${h}px ${h * 0.28}px rgba(58,26,16,0.42))`}}>{children}</g></g>;
/** Stands up from its base like a pop-up book; the paper is darker until it is upright. */
export const Pop: React.FC<{x: number; y: number; k: number; s?: number; r?: number; h?: number; children: React.ReactNode}> = ({x, y, k, s = 1, r = 0, h, children}) => k <= 0.01 ? null : (
  <Sheet h={h} tf={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * k})`}><g style={{filter: k < 0.98 ? `brightness(${lerp(0.6, 1, clamp01(k))})` : undefined}}>{children}</g></Sheet>
);
export const T: React.FC<{x: number; y: number; size: number; c?: string; o?: number; children: React.ReactNode}> = ({x, y, size, c = P.ink, o, children}) => <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={KUFI} fontWeight={900} fontSize={size} fill={c} opacity={o}>{children}</text>;
export const Tag: React.FC<{x: number; y: number; w: number; k: number; c?: string; size?: number; r?: number; children: React.ReactNode}> = ({x, y, w, k, c = P.ink, size = 50, r = -2, children}) => (
  <Pop x={x} y={y} k={k} r={r}><path d={`M${-w / 2} -88 L${w / 2 - 6} -94 L${w / 2} -4 L${-w / 2 + 8} 0Z`} fill={c} /><T x={0} y={-46 + size * 0.34} size={size} c={c === P.white || c === P.gold ? P.ink : P.white}>{children}</T></Pop>
);
/** The hero: base centre at 0,0, about 240 wide and 260 high. */
export const Fez: React.FC<{swing?: number}> = ({swing = 0}) => (
  <g><path d="M-122 -8 L-90 -240 L0 -256 L90 -240 L122 -8 L60 16 L-62 16Z" fill={P.red} /><path d="M34 -250 L90 -240 L122 -8 L60 16 L48 17Z" fill={P.red2} /><path d="M-90 -240 L0 -256 L90 -240 L4 -222Z" fill="#DB3F33" /><g transform={`translate(0 -240) rotate(${swing})`}><path d="M-6 -6 L70 -8 L118 40 L106 48 L64 8 L-4 8Z" fill={P.ink} /><path d="M100 38 L124 36 L136 140 L122 132 L114 144 L104 134 L92 142Z" fill={P.ink} /></g></g>
);
export const TopHat: React.FC = () => <g><path d="M-62 -10 L-70 -150 L68 -156 L62 -10Z" fill={P.ink} /><path d="M-63 -44 L63 -44 L62 -14 L-62 -14Z" fill={P.ink2} /><path d="M-106 -14 L104 -18 L98 10 L-98 12Z" fill={P.ink} /></g>;
/** Faceless guest, shoulders at 0; head top is at −330. */
export const Man: React.FC<{hat: 'top' | 'fez' | 'none'; coat?: string; swing?: number; lift?: number}> = ({hat, coat = P.ink, swing = 0, lift = 0}) => (
  <g>
    <path d="M-34 -150 H34 V-60 H-34Z" fill={P.skin2} /><path d="M-62 -300 L60 -304 L66 -200 L30 -136 L-26 -134 L-64 -196Z" fill={P.skin} /><path d="M10 -303 L60 -304 L66 -200 L30 -136 L6 -135Z" fill={P.skin2} opacity={0.6} /><path d="M-30 -186 L2 -196 L36 -186 L30 -172 L2 -180 L-26 -172Z" fill={P.ink} />
    <path d="M-160 120 L-140 -60 L-40 -104 L0 -40 L40 -104 L140 -60 L160 120Z" fill={coat} /><path d="M-40 -104 L0 -20 L40 -104 L22 -112 L0 -80 L-22 -112Z" fill={P.white} /><path d="M-30 -84 L0 -68 L30 -84 V-48 L0 -62 L-30 -48Z" fill={hat === 'fez' || lift ? P.red : P.ink2} /><path d="M-40 -104 L-76 -40 L0 100 L76 -40 L40 -104 L0 -6Z" fill={P.ink2} />
    {hat === 'none' && <path d="M-68 -260 L-60 -318 L20 -330 L70 -300 L66 -262 L48 -288 L-46 -284Z" fill={P.ink} />}
    {hat === 'top' && <g transform="translate(0 -282) scale(0.86)"><TopHat /></g>}{hat === 'fez' && <g transform="translate(0 -272) scale(0.6)"><Fez swing={swing} /></g>}
  </g>
);
/** Walks to the left. */
export const Walker: React.FC<{p: number}> = ({p}) => {
  const a = Math.sin(p) * 26;
  return <g><g transform={`rotate(${-a} 0 -210)`}><path d="M-26 -220 H26 L18 -6 H-50 L-46 -30 H-16Z" fill={P.ink2} /></g><g transform={`rotate(${a} 0 -210)`}><path d="M-26 -220 H26 L18 -6 H-50 L-46 -30 H-16Z" fill={P.ink} /></g><path d="M-62 -470 L62 -474 L78 -190 L-70 -190Z" fill={P.ink} /><path d="M-62 -470 L-30 -470 L-54 -330Z" fill={P.white} /><g transform={`rotate(${-a * 0.8} 6 -450)`}><path d="M-18 -456 H30 L22 -250 H-14Z" fill={P.ink2} /><path d="M-14 -252 H22 L18 -218 H-14Z" fill={P.skin} /></g><path d="M-44 -590 L44 -594 L46 -490 L-20 -474 L-46 -506 L-62 -536Z" fill={P.skin} /><g transform="translate(2 -574) scale(0.46)"><Fez swing={8 + a * 0.3} /></g></g>;
};
export const Hand: React.FC<{c?: string; sleeve?: string}> = ({c = P.skin, sleeve = P.ink}) => <g><path d="M-52 10 L-46 -92 L-60 -140 L-30 -158 L-16 -196 L22 -200 L42 -150 L56 -84 L48 10Z" fill={c} /><path d="M-30 -158 L-16 -196 L22 -200 L18 -120 L-22 -116Z" fill={P.skin2} opacity={0.45} /><path d="M-66 0 L64 -6 L82 420 H-82Z" fill={sleeve} /><path d="M-68 -8 L66 -14 L68 30 L-68 34Z" fill={P.white} /></g>;
export const Pointer: React.FC = () => <g><path d="M0 -14 L150 -20 L158 8 L70 18 L72 66 L-10 72Z" fill={P.white} /><path d="M-300 -40 L4 -30 L0 88 L-300 104Z" fill={P.ink} /></g>;
export const Coin: React.FC<{x: number; y: number; s?: number; r?: number; flat?: boolean}> = ({x, y, s = 1, r = 0, flat}) => flat ? <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-72 -14 L72 -14 L70 14 L-70 14Z" fill={P.gold2} /><path d="M-72 -14 L-50 -24 L50 -24 L72 -14 L50 -5 L-50 -5Z" fill={P.gold} /></g> : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d={`M${Array.from({length: 14}, (_, i) => `${Math.cos((i / 14) * 6.283) * 76} ${Math.sin((i / 14) * 6.283) * 76}`).join('L')}Z`} fill={P.gold} /><circle r={58} fill="none" stroke={P.gold2} strokeWidth={6} /><T x={0} y={14} size={44}>قرش</T></g>
);
export const Scissors: React.FC<{open: number}> = ({open}) => <g>{([1, -1] as const).map((s) => <g key={s} transform={`rotate(${s * open * 17})`}><path d={`M0 -${14} L300 ${-4 * s} L300 ${4 * s} L0 14Z`} fill={s > 0 ? '#8F989A' : '#B9C1C0'} /><path d={`M-10 ${-12 * s} L-150 ${26 * s} L-140 ${50 * s} L0 ${14 * s}Z`} fill={P.ink} /><circle cx={-196} cy={52 * s} r={52} fill="none" stroke={P.ink} strokeWidth={26} /></g>)}<circle r={13} fill={P.ink} /></g>;
export const Factory: React.FC<{gate: number; stamp?: boolean}> = ({gate}) => (
  <g>
    <path d="M-400 0 V-330 L-270 -430 V-330 L-140 -430 V-330 L-10 -430 V-330 L120 -430 V-330 L250 -430 V-330 H400 V0Z" fill={P.red} /><path d="M-400 -300 H400 V-268 H-400Z" fill={P.red2} />
    {[-320, -210, 210, 320].map((x) => <g key={x}><path d={`M${x - 38} -220 H${x + 38} V-90 H${x - 38}Z`} fill={P.cream} /><path d={`M${x - 38} -160 H${x + 38} M${x} -220 V-90`} stroke={P.red2} strokeWidth={8} /></g>)}
    <path d="M-124 0 V-200 L0 -254 L124 -200 V0Z" fill={P.ink} />{([-1, 1] as const).map((s) => <g key={s} transform={`translate(${s * 112} 0) scale(${s * lerp(1, 0.16, gate)} 1)`}><path d="M0 0 V-194 L-112 -240 V0Z" fill={P.tan} /><path d="M-18 -30 V-170 M-56 -30 V-186 M-94 -30 V-200" stroke={P.gold2} strokeWidth={9} /></g>)}
  </g>
);
export const Law: React.FC<{size?: number}> = ({size = 74}) => <g><path d="M-210 -270 L206 -276 L212 268 L-206 276Z" fill={P.white} /><path d="M-170 -236 H170 M-170 206 H60 M-170 236 H0" stroke={P.tan} strokeWidth={9} /><T x={0} y={-140} size={size}>قانون</T><T x={0} y={-56} size={size} c={P.red}>1925</T></g>;
export const zig = (y: number, flip = false) => { const n = 18, w = 1080 / n; return Array.from({length: n * 2 + 1}, (_, i) => `${i * w / 2} ${y + (i % 2 ? (flip ? 26 : -26) : 0)}`).join('L'); };

/** Title words, each on its own strip of paper, unfolding one after another. */
export const Strips: React.FC<{t: number; a: number; b: number; ar: string; en: string; size: number; red?: boolean; seed: number}> = ({t, a, b, ar, en, size, seed}) => {
  if (t < a || t > b) return null;
  const out = prog(t, b - 0.3, b, easeIn), words = ar.split(' ');
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 118, direction: 'rtl', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 12px', transform: `translateY(${-out * 520}px)`}}>
      {words.map((w, i) => { const k = prog(t, a + i * 0.09, a + i * 0.09 + 0.42, easeOut), j = seed * 9 + i; return (
        <div key={i} style={{filter: 'drop-shadow(5px 8px 2px rgba(58,26,16,0.42))', transform: `rotate(${(rand(j) - 0.5) * 4.4}deg) scaleY(${k})`, transformOrigin: 'top'}}><div style={{background: (i + seed) % 2 ? P.red : P.ink, color: P.white, fontFamily: KUFI, fontWeight: 900, fontSize: size, lineHeight: 1.5, whiteSpace: 'nowrap', padding: '0 24px 8px', clipPath: `polygon(0 ${rand(j + 1) * 7}%, 100% ${rand(j + 2) * 7}%, ${99 - rand(j + 3)}% ${100 - rand(j + 4) * 6}%, ${1 + rand(j + 5)}% ${100 - rand(j + 6) * 6}%)`}}>{w}</div></div>); })}
      <div style={{flexBasis: '100%', height: 0}} />
      <div style={{filter: 'drop-shadow(4px 6px 2px rgba(58,26,16,0.4))', transform: `rotate(-1deg) scaleY(${prog(t, a + 0.35, a + 0.75, easeOut)})`, transformOrigin: 'top'}}><div style={{direction: 'ltr', background: P.white, color: P.red, fontFamily: KUFI, fontWeight: 900, fontSize: 42, lineHeight: 1.5, padding: '0 24px 4px'}}>{en}</div></div>
    </div>
  );
};
