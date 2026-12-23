import React from 'react';
import {rand} from '../../lib';
import {RED} from '../kit';

/** Travel-poster palette for reel 2. */
export const P = {
  skyTop: '#1E6E78', skyMid: '#62A79B', skyLow: '#F4D9A2',
  sun: '#F2A541', sand: '#E2A65A', sandHi: '#F0C27C', sandLo: '#B9713A',
  cream: '#F8ECCF', ink: '#3B2420', inkSoft: '#6B4436', teal: '#175660', red: RED,
};
type Pt = [number, number];
const poly = (...p: Pt[]) => p.map((q) => q.join(',')).join(' ');
const add = (...p: Pt[]): Pt => [p.reduce((a, q) => a + q[0], 0), p.reduce((a, q) => a + q[1], 0)];
const mul = (p: Pt, k: number): Pt => [p[0] * k, p[1] * k];

const S: Pt = [215, -100];
const C: Pt = [125, 0];

/** Box-kite biplane of 1910, nose to the left. */
export const Biplane: React.FC<{frame: number; pilot?: boolean}> = ({frame, pilot = true}) => {
  const n: Pt = [-150, 95];
  const up: Pt = [0, -150];
  const at = (s: number, c = 0, u = 0) => add(n, mul(S, s), mul(C, c), mul(up, u));
  const wing = (u: number, fill: string) => (
    <polygon points={poly(at(-0.35, 0, u), at(-0.35, 1, u), at(1.35, 1, u), at(1.35, 0, u))} fill={fill} />
  );
  const curtain = (s: number) => (
    <polygon points={poly(at(s, 0.08), at(s, 0.92), at(s, 0.92, 1), at(s, 0.08, 1))} fill={P.cream} opacity={0.93} />
  );
  const strut = (s: number, c: number) => {
    const a = at(s, c), b = at(s, c, 1);
    return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={P.ink} strokeWidth={5} />;
  };
  const tail = (s: number, u: number): Pt => add([330, 5], mul(S, s * 0.5), mul(up, u * 0.55));
  const blur = Math.abs(Math.sin(frame * 1.9));
  return (
    <g>
      {[[0.3, 0.1], [0.75, 0.1], [0.3, 0.9], [0.75, 0.9]].map(([s, u], i) => {
        const a = at(s, 0.9, u), b = tail(s, u);
        return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={P.ink} strokeWidth={5} />;
      })}
      <polygon points={poly(tail(-0.2, 0), add(tail(-0.2, 0), [85, 0]), add(tail(1.2, 0), [85, 0]), tail(1.2, 0))} fill={P.sandHi} />
      <polygon points={poly(tail(1.2, 0), add(tail(1.2, 0), [85, 0]), add(tail(1.2, 1), [85, 0]), tail(1.2, 1))} fill={P.sandHi} />
      <polygon points={poly(add(tail(0.5, 0), [25, 0]), add(tail(0.5, 0), [130, 0]), add(tail(0.5, 1), [130, 0]), add(tail(0.5, 1), [25, 0]))} fill={P.red} />
      <polygon points={poly(tail(-0.2, 0), add(tail(-0.2, 0), [85, 0]), add(tail(-0.2, 1), [85, 0]), tail(-0.2, 1))} fill={P.cream} />
      <polygon points={poly(tail(-0.2, 1), add(tail(-0.2, 1), [85, 0]), add(tail(1.2, 1), [85, 0]), tail(1.2, 1))} fill={P.red} />
      {wing(0, P.sandHi)}
      {strut(1.35, 0.08)}{strut(1.35, 0.92)}
      {curtain(1.0)}
      <ellipse cx={128} cy={12} rx={9 + 9 * blur} ry={86} fill={P.ink} opacity={0.75} />
      <path d="M-300 42 Q-292 14 -240 10 L40 4 Q70 6 70 34 L60 60 L-230 66 Q-292 68 -300 42Z" fill={P.teal} />
      <path d="M-300 42 Q-292 68 -230 66 L60 60 L66 44 L-296 48Z" fill={P.ink} opacity={0.45} />
      {pilot && <Pilot frame={frame} />}
      <polygon points="-372,64 -312,64 -232,24 -292,24" fill={P.red} />
      {strut(0.5, 0.08)}{strut(0.5, 0.92)}
      {curtain(-0.02)}
      {strut(-0.35, 0.08)}{strut(-0.35, 0.92)}
      {wing(1, P.red)}
      <polygon points={poly(at(-0.35, 0, 1), at(-0.35, 1, 1), at(-0.05, 1, 1), at(-0.05, 0, 1))} fill="#D0483A" />
      <g stroke={P.ink} strokeWidth={6}>
        <line x1={-60} y1={62} x2={-40} y2={128} /><line x1={20} y1={62} x2={-10} y2={128} />
      </g>
      {[-30, 58].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i ? 100 : 136}) rotate(${-frame * 9})`}>
          <circle r={30} fill="none" stroke={P.ink} strokeWidth={9} />
          {[0, 60, 120].map((a) => <line key={a} x1={-28} x2={28} stroke={P.ink} strokeWidth={3} transform={`rotate(${a})`} />)}
        </g>
      ))}
    </g>
  );
};

const Pilot: React.FC<{frame: number}> = ({frame}) => {
  const w = (i: number) => Math.sin(frame * 0.45 - i) * (6 + i * 5);
  return (
    <g transform="translate(-105 -6)">
      <path d={`M10 -14 Q50 ${-28 + w(0)} 88 ${-22 + w(1)} T160 ${-30 + w(2)} L156 ${-12 + w(2)} Q120 ${2 + w(1)} 88 ${-4 + w(1)} T8 0Z`} fill={P.cream} />
      <path d="M-34 26 Q-34 -18 0 -20 Q34 -18 36 26Z" fill={P.inkSoft} />
      <circle cx={-4} cy={-44} r={27} fill="#E9B98C" />
      <path d="M-26 -52 Q-24 -80 4 -78 Q34 -74 30 -36 Q22 -22 12 -22 L8 -50Z" fill={P.ink} />
      <rect x={-34} y={-56} width={30} height={14} rx={7} fill={P.sun} stroke={P.ink} strokeWidth={4} />
    </g>
  );
};

/** Single-wing machine, nose to the left. */
export const Monoplane: React.FC<{frame: number; body: string}> = ({frame, body}) => (
  <g>
    <polygon points="-90,-10 40,-10 190,-120 90,-120" fill={P.sandHi} />
    <path d="M-190 14 Q-190 -18 -140 -20 L330 -6 L330 8 L-140 44 Q-190 42 -190 14Z" fill={body} />
    <path d="M-190 14 Q-190 42 -140 44 L330 8 L330 2 L-180 18Z" fill={P.ink} opacity={0.35} />
    <polygon points="270,-4 360,-4 372,-86 320,-86" fill={P.red} />
    <polygon points="-120,22 30,22 -70,108 -210,108" fill={P.cream} />
    <circle cx={-10} cy={-44} r={22} fill={P.ink} />
    <ellipse cx={-198} cy={12} rx={6 + 8 * Math.abs(Math.sin(frame * 1.7))} ry={78} fill={P.ink} opacity={0.75} />
    <g stroke={P.ink} strokeWidth={6}><line x1={-100} y1={40} x2={-90} y2={128} /><line x1={-30} y1={40} x2={-80} y2={128} /></g>
    <circle cx={-86} cy={134} r={28} fill="none" stroke={P.ink} strokeWidth={9} />
  </g>
);

/** 1910 arcaded block. Origin is the base centre. */
export const OldBlock: React.FC<{w: number; floors: number; dome?: boolean; tone?: string}> = ({
  w, floors, dome, tone = P.cream,
}) => {
  const fh = 96, h = floors * fh + 34, n = Math.round(w / 66);
  return (
    <g>
      {dome && <path d={`M-52 ${-h} Q-60 ${-h - 74} 0 ${-h - 112} Q60 ${-h - 74} 52 ${-h}Z`} fill={P.red} />}
      <rect x={-w / 2} y={-h} width={w} height={h} fill={tone} />
      <rect x={w * 0.24} y={-h} width={w * 0.26} height={h} fill={P.ink} opacity={0.2} />
      <rect x={-w / 2 - 10} y={-h - 12} width={w + 20} height={18} fill={P.sandLo} />
      {Array.from({length: floors}, (_, f) => (
        <g key={f}>
          {Array.from({length: n}, (_, i) => {
            const x = -w / 2 + (w / n) * (i + 0.5), y = -f * fh;
            return <path key={i} d={`M${x - 18} ${y} V${y - 44} Q${x} ${y - 78} ${x + 18} ${y - 44} V${y}Z`} fill={f === 0 ? P.ink : P.teal} />;
          })}
          <rect x={-w / 2} y={-f * fh - 5} width={w} height={8} fill={P.sandLo} />
        </g>
      ))}
    </g>
  );
};

/** Present-day apartment tower. */
export const Tower: React.FC<{w: number; h: number; seed: number; tone: string}> = ({w, h, seed, tone}) => {
  const cols = Math.max(2, Math.round(w / 52)), rows = Math.floor(h / 58);
  return (
    <g>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={tone} />
      <rect x={w * 0.26} y={-h} width={w * 0.24} height={h} fill={P.ink} opacity={0.22} />
      {Array.from({length: rows * cols}, (_, i) => {
        const x = -w / 2 + (w / cols) * ((i % cols) + 0.5), y = -h + 30 + Math.floor(i / cols) * 58;
        const lit = rand(seed * 97 + i) > 0.55;
        return <rect key={i} x={x - 14} y={y} width={28} height={30} fill={lit ? P.sun : P.teal} />;
      })}
      <g transform={`translate(${-w * 0.2} ${-h})`}>
        <line y2={-26} stroke={P.ink} strokeWidth={6} /><path d="M-26 -44 Q-8 -14 24 -24Z" fill={P.ink} />
      </g>
    </g>
  );
};

/** Back of a spectator. kind 0 tarboosh, 1 turban, 2 sun hat, 3 straw boater. */
export const Spectator: React.FC<{kind: number; coat: string; tilt: number}> = ({kind, coat, tilt}) => (
  <g>
    <path d="M-120 900 V330 Q-126 116 -52 92 L52 92 Q126 116 120 330 V900Z" fill={coat} />
    <path d="M52 92 Q126 116 120 330 V900 H58Z" fill={P.ink} opacity={0.3} />
    <g transform={`rotate(${tilt} 0 90)`}>
      <rect x={-24} y={50} width={48} height={56} fill="#A86C48" />
      <ellipse cx={0} cy={20} rx={50} ry={56} fill={kind === 2 ? '#5A3426' : '#B97C54'} />
      {kind === 0 && <g transform="translate(0 -48) scale(.5)">
        <path d="M-108 110 L-84 -90 Q0 -116 84 -90 L108 110 Q0 150 -108 110Z" fill={P.red} />
        <path d="M0 -100 L6 30 L30 26 L16 -100Z" fill={P.ink} />
      </g>}
      {kind === 1 && <g><path d="M-62 4 Q-74 -66 0 -72 Q74 -66 62 4 Q0 26 -62 4Z" fill={P.cream} />
        <path d="M-58 -10 Q0 -52 62 -6 M-50 -36 Q0 -72 54 -30" stroke={P.sandLo} strokeWidth={6} fill="none" /></g>}
      {kind === 2 && <g><ellipse cx={0} cy={-8} rx={120} ry={30} fill={P.cream} /><path d="M-54 -12 Q-50 -72 0 -74 Q50 -72 54 -12Z" fill={P.cream} /><path d="M-55 -30 Q0 -14 55 -30 L54 -12 Q0 6 -54 -12Z" fill={P.teal} /></g>}
      {kind === 3 && <g><ellipse cx={0} cy={-14} rx={86} ry={18} fill={P.sun} /><rect x={-52} y={-62} width={104} height={48} fill={P.sun} /><rect x={-52} y={-36} width={104} height={18} fill={P.ink} /></g>}
    </g>
  </g>
);

/** Portrait bust, poster style: flat light, one hard shadow. `goggles` 0 up, 1 on the eyes. */
export const Raymonde: React.FC<{goggles: number; blink: number; scarf: number}> = ({goggles, blink, scarf}) => (
  <g>
    <path d="M-330 1100 V560 Q-330 300 -120 250 L120 250 Q330 300 330 560 V1100Z" fill={P.inkSoft} />
    <path d="M120 250 Q330 300 330 560 V1100 H90Z" fill={P.ink} opacity={0.55} />
    <path d="M-66 130 H66 V280 H-66Z" fill="#D49C6E" />
    <path d={`M-128 232 Q0 310 128 232 L146 300 Q0 380 -146 300Z`} fill={P.cream} />
    <path d={`M96 282 Q${230 + scarf} 250 ${360 + scarf * 2} ${300 - scarf} L${340 + scarf * 2} ${372 - scarf} Q${220 + scarf} 330 90 344Z`} fill={P.cream} />
    <path d="M-150 -20 Q-154 200 0 224 Q154 200 150 -20 Q140 -150 0 -154 Q-140 -150 -150 -20Z" fill="#F0C49A" />
    <path d="M26 -150 Q140 -144 150 -20 Q154 200 0 224 Q58 176 50 96 Q86 84 62 40 Q40 10 48 -30Z" fill="#C98B60" />
    <path d="M-172 60 Q-196 -210 0 -222 Q196 -210 172 60 Q168 116 140 134 Q150 10 126 -60 Q0 -118 -126 -60 Q-150 10 -140 134 Q-168 116 -172 60Z" fill={P.ink} />
    <path d="M-60 -214 Q-86 -140 -74 -84 M60 -214 Q86 -140 74 -84" stroke={P.inkSoft} strokeWidth={6} fill="none" />
    <path d="M-104 -28 Q-66 -52 -28 -30 M34 -30 Q70 -52 106 -28" stroke={P.ink} strokeWidth={9} fill="none" strokeLinecap="round" />
    {[-66, 70].map((x) => (
      <g key={x} transform={`translate(${x} 10)`}>
        <g transform={`scale(1 ${1 - blink * 0.94})`}>
          <path d="M-36 4 Q0 -28 36 4 Q0 22 -36 4Z" fill={P.cream} /><circle cy={-2} r={13} fill={P.teal} /><circle cy={-2} r={6} fill={P.ink} />
        </g>
        <path d={`M-40 ${4 + blink * 4} Q0 ${-32 + blink * 40} 40 ${4 + blink * 4}`} stroke={P.ink} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    ))}
    <path d="M-4 20 Q-20 74 -14 84 Q0 96 22 86" stroke="#A7683F" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M-46 138 Q-18 118 0 128 Q18 118 48 138 Q0 176 -46 138Z" fill={P.red} />
    <path d="M-46 138 Q0 146 48 138" stroke={P.ink} strokeWidth={4} fill="none" />
    <g transform={`translate(0 ${-118 + goggles * 128})`}>
      <path d="M-168 -10 H168 V16 H-168Z" fill={P.sandLo} />
      {[-68, 68].map((x) => (
        <g key={x}><circle cx={x} r={60} fill={P.sun} fillOpacity={goggles > 0.5 ? 0.45 : 1} stroke={P.inkSoft} strokeWidth={15} />
          <path d={`M${x - 36} -8 Q${x - 26} -36 ${x} -38`} stroke={P.cream} strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      ))}
    </g>
  </g>
);

/** The Baron holding the rolled ends of a banner. */
export const Baron: React.FC<{arm: number; brow: number}> = ({arm, brow}) => (
  <g>
    <path d="M-150 480 Q-160 160 -70 120 L70 120 Q160 160 150 480Z" fill={P.ink} />
    <path d="M-34 118 L0 250 L34 118Z" fill={P.cream} /><path d="M-26 128 L0 146 L26 128 L26 164 L0 146 L-26 164Z" fill={P.red} />
    {[-1, 1].map((s) => (
      <g key={s} transform={`scale(${s} 1)`}>
        <path d={`M104 160 Q${190 + arm * 60} ${250 - arm * 70} ${190 + arm * 130} ${230 - arm * 160}`} stroke={P.ink} strokeWidth={62} fill="none" strokeLinecap="round" />
        <circle cx={194 + arm * 134} cy={222 - arm * 164} r={34} fill="#E9B98C" />
      </g>
    ))}
    <path d="M-78 -40 Q-80 110 0 136 Q80 110 78 -40Z" fill="#F0C49A" />
    <path d="M18 -40 H78 Q80 110 0 136 Q40 70 18 -40Z" fill="#C98B60" />
    <path d="M-58 62 Q-20 40 0 52 Q20 40 58 62 Q30 78 0 70 Q-30 78 -58 62Z" fill={P.ink} />
    <path d="M-30 84 Q0 78 30 84 L0 168Z" fill={P.ink} />
    <circle cx={-34} cy={2} r={8} fill={P.ink} /><circle cx={36} cy={2} r={8} fill={P.ink} />
    <circle cx={36} cy={2} r={27} fill="none" stroke={P.sun} strokeWidth={7} /><path d="M60 14 Q86 90 50 170" stroke={P.sun} strokeWidth={4} fill="none" />
    <path d={`M-58 ${-24 - brow * 10} Q-34 ${-40 - brow * 12} -12 ${-24 - brow * 4} M14 ${-30 - brow * 4} Q36 ${-46 - brow * 12} 62 ${-30 - brow * 10}`} stroke={P.ink} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M-120 -44 Q0 -14 120 -44 L120 -60 Q0 -32 -120 -60Z" fill={P.ink} /><path d="M-80 -54 L-88 -226 Q0 -244 88 -226 L80 -54 Q0 -34 -80 -54Z" fill={P.ink} />
    <path d="M-81 -72 Q0 -52 81 -72 L83 -104 Q0 -84 -83 -104Z" fill={P.red} />
  </g>
);

/** City tram/metro car, nose to the left. */
export const Metro: React.FC<{cars: number}> = ({cars}) => (
  <g>
    {Array.from({length: cars}, (_, i) => (
      <g key={i} transform={`translate(${i * 372} 0)`}>
        <path d={i === 0 ? 'M0 0 V-96 Q8 -140 60 -140 H360 V0Z' : 'M0 0 V-140 H360 V0Z'} fill={P.cream} />
        <rect y={-52} width={360} height={26} fill={P.red} />
        {[0, 1, 2, 3].map((j) => <rect key={j} x={24 + j * 84} y={-118} width={62} height={52} fill={P.teal} />)}
        {[60, 300].map((x) => <circle key={x} cx={x} cy={4} r={18} fill={P.ink} />)}
      </g>
    ))}
  </g>
);
