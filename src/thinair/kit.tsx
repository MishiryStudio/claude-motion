import React from 'react';
import {AbsoluteFill} from 'remotion';
import {easeIn, easeInOut, easeOut, prog, sp} from '../lib';

const INK = '#2A2320', CREAM = '#F8ECCF', TEAL = '#1F6E74', TEAL2 = '#195C62', RED = '#C8372B', GOLD = '#F0B53C';
const FONT = 'Rakkas, serif';

/** Season three's mark: a sealed jar of nothing, with a price tag on it. */
export const AirJar: React.FC<{swing?: number}> = ({swing = 0}) => (
  <g stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-110 -150 Q-160 -120 -160 -60 V170 Q-160 220 -110 220 H110 Q160 220 160 170 V-60 Q160 -120 110 -150Z" fill="#CFE6E2" />
    <path d="M-122 -60 V120" stroke="#fff" strokeWidth={18} opacity={0.8} /><path d="M-50 40 q30 -30 60 0 t60 0 M-60 100 q30 -30 60 0 t60 0" fill="none" opacity={0.35} />
    <rect x={-124} y={-206} width={248} height={62} rx={14} fill={GOLD} />
    <g transform={`translate(96 -150) rotate(${swing})`}><path d="M0 0 L22 74" fill="none" strokeWidth={6} /><path d="M22 66 L92 104 V214 H-48 V104Z" fill={CREAM} /><circle cx={22} cy={98} r={9} fill={INK} /><text x={22} y={182} textAnchor="middle" direction="rtl" fontFamily={FONT} fontSize={62} fill={RED} stroke="none">للبيع</text></g>
  </g>
);

/** Season ident, 1.4 s; off when the timeline says card: false. It irises out of and back into the picture. */
export const Ident: React.FC<{f: number; t: number; fps: number; ident: {start: number; end: number; card?: boolean}}> = ({f, t, fps, ident}) => {
  const {start, end} = ident;
  const k = prog(t, start - 0.3, start + 0.1, easeInOut) - prog(t, end - 0.12, end + 0.28, easeInOut);
  if (k <= 0 || ident.card === false) return null;
  const pop = sp(f, start - 0.05, {damping: 10, stiffness: 190, mass: 0.7}, fps), txt = prog(t, start + 0.12, start + 0.55, easeOut), out = prog(t, end - 0.18, end, easeIn);
  return (
    <AbsoluteFill style={{clipPath: `circle(${k * 1180}px at 540px 880px)`, background: TEAL}}>
      <svg viewBox="0 0 1080 1920">
        {Array.from({length: 20}, (_, i) => <path key={i} d="M0 0 L-90 -1500 L90 -1500Z" fill={TEAL2} transform={`translate(540 880) rotate(${i * 18 + t * 10})`} />)}
        <circle cx={540} cy={790} r={320 * pop} fill={RED} /><g transform={`translate(540 790) rotate(${(1 - pop) * -20}) scale(${1.12 * pop * (1 - out)})`}><AirJar swing={Math.sin((t - start) * 8) * 18 * Math.exp(-(t - start) * 1.1)} /></g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1140, textAlign: 'center', fontFamily: FONT, opacity: 1 - out, transform: `translateY(${(1 - txt) * 60}px)`}}>
        <div style={{fontSize: 190, lineHeight: 1.15, color: CREAM, textShadow: `7px 8px 0 ${INK}`}}>باعوا الهوا</div>
        <div style={{fontSize: 60, letterSpacing: 2, color: GOLD}}>They Sold Thin Air</div>
      </div>
    </AbsoluteFill>
  );
};
