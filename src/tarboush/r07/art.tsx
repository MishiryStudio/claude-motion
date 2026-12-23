import React from 'react';
import {clamp01, lerp, rand} from '../../lib';

/** Dyed leather against a lamp: near-black where it is whole, colour where it is scraped thin, light where it is cut. */
export const K = {leather: '#22100A', light: '#FFDF98', ruby: '#B3231F', teal: '#1F6F6B', gold: '#D88A1C', dim: '#5A2413', thin: '#F2BE78'};
export const KUFI = '"Reem Kufi", sans-serif';

export const Word: React.FC<{x: number; y: number; size: number; c?: string; o?: number; children: React.ReactNode}> = ({x, y, size, c = K.leather, o, children}) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={KUFI} fontWeight={700} fontSize={size} fill={c} opacity={o}>{children}</text>
);
/** Punched holes: a row of diamonds from a to b. */
export const Holes: React.FC<{a: [number, number]; b: [number, number]; n: number; r?: number; c?: string}> = ({a, b, n, r = 7, c = K.light}) => (
  <path fill={c} d={Array.from({length: n}, (_, i) => { const k = n < 2 ? 0 : i / (n - 1), x = lerp(a[0], b[0], k), y = lerp(a[1], b[1], k); return `M${x} ${y - r}L${x + r * 0.7} ${y}L${x} ${y + r}L${x - r * 0.7} ${y}Z`; }).join('')} />
);
export const Rod: React.FC<{x: number; y: number; dx?: number}> = ({x, y, dx = 0}) => <path d={`M${x} ${y}L${x + dx} ${y + 1400}`} stroke={K.leather} strokeWidth={7} opacity={0.55} />;

const FACE = 'M-28 74 L-24 42 Q-48 46 -52 30 L-48 20 L-56 14 L-50 6 L-58 0 L-74 -12 Q-60 -26 -58 -44 Q-54 -88 -6 -92 Q48 -92 52 -44 Q54 -6 30 24 L32 74Z';
const Head: React.FC<{lady?: boolean; hat?: 'tarboosh' | 'cap'}> = ({lady, hat}) => (
  <g>
    <path d={FACE} fill={K.thin} stroke={K.leather} strokeWidth={6} strokeLinejoin="round" /><path d="M-52 -29 Q-38 -42 -20 -30 Q-36 -22 -52 -29Z" fill={K.leather} /><circle cx={-39} cy={-32} r={3.6} fill={K.light} />
    <path d="M-54 -46 Q-38 -58 -20 -46" fill="none" stroke={K.leather} strokeWidth={5} /><path d="M-51 14 L-30 11" stroke={lady ? K.ruby : K.leather} strokeWidth={6} strokeLinecap="round" />
    {lady ? (
      <g><path d="M-60 -50 Q-66 -112 4 -114 Q76 -112 72 -34 Q74 20 44 40 Q4 34 -12 6 Q14 -2 14 -26 Q-4 -52 -60 -50Z" fill={K.leather} /><path d="M-60 -62 Q-6 -66 66 -28 L68 -48 Q0 -90 -56 -82Z" fill={K.gold} /><Holes a={[-40, -72]} b={[52, -46]} n={6} r={6} />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={44 + Math.cos(i * 1.257) * 15} cy={-50 + Math.sin(i * 1.257) * 15} r={12} fill={K.teal} />)}<circle cx={44} cy={-50} r={9} fill={K.light} /><path d="M-2 40 L-2 62" stroke={K.gold} strokeWidth={9} strokeLinecap="round" /><path d="M20 -92 Q48 -88 58 -62 M30 6 Q50 2 58 -14" stroke={K.thin} strokeWidth={3} fill="none" opacity={0.6} /></g>
    ) : (
      <g>{hat === 'tarboosh' ? <><path d="M-60 -58 L-46 -146 L38 -146 L56 -58Z" fill={K.ruby} /><path d="M0 -146 Q50 -150 66 -110 L70 -66" stroke={K.leather} strokeWidth={7} fill="none" /><path d="M-26 6 L-62 2 L-56 12 L-28 16Z" fill={K.leather} /></>
        : <><path d="M-84 -58 Q-60 -72 -56 -84 Q-30 -118 20 -112 Q70 -100 60 -56 Q0 -72 -84 -58Z" fill={K.teal} /><Holes a={[-30, -88]} b={[40, -82]} n={4} r={6} /></>}
        <path d="M20 -56 Q30 -20 26 10 L44 -6 Q56 -30 54 -58Z" fill={K.leather} /></g>
    )}
  </g>
);
/** Two-piece arm hung from the shoulder. Angles in degrees, 0 hangs down, positive swings to the left. */
const Arm: React.FC<{x: number; y: number; a: number; b: number; c: string; rod?: boolean; prop?: React.ReactNode}> = ({x, y, a, b, c, rod = true, prop}) => {
  const rad = (d: number) => (d * Math.PI) / 180, ex = -Math.sin(rad(a)) * 104, ey = Math.cos(rad(a)) * 104, hx = ex - Math.sin(rad(a + b)) * 118, hy = ey + Math.cos(rad(a + b)) * 118;
  return (
    <g transform={`translate(${x} ${y})`}>
      {rod && <Rod x={hx} y={hy} dx={-hx * 0.4} />}
      <g transform={`rotate(${a})`}><path d="M-22 -14 Q0 -30 22 -14 L15 108 Q0 122 -15 108Z" fill={c} /><Holes a={[0, 22]} b={[0, 78]} n={3} r={6} /></g>
      <g transform={`translate(${ex} ${ey}) rotate(${a + b})`}><path d="M-15 -8 Q0 -18 15 -8 L10 92 L18 112 L10 116 L8 134 L0 118 L-4 138 L-10 118 L-20 128 L-10 92Z" fill={K.thin} stroke={K.leather} strokeWidth={5} strokeLinejoin="round" />{prop && <g transform="translate(0 118)">{prop}</g>}</g>
      <circle r={7} fill={K.light} /><circle cx={ex} cy={ey} r={6} fill={K.light} />
    </g>
  );
};
export type Pose = [number, number, number, number];
/** Full puppet facing left. Feet at y = 560, neck at 0. */
export const Puppet: React.FC<{lady?: boolean; hat?: 'tarboosh' | 'cap'; pose: Pose; nod?: number; tint?: string; prop?: React.ReactNode; prop2?: React.ReactNode}> = ({lady, hat, pose, nod = 0, tint, prop, prop2}) => {
  const c = tint ?? (lady ? K.ruby : K.dim);
  return (
    <g>
      <Rod x={6} y={300} />
      <Arm x={34} y={66} a={pose[2]} b={pose[3]} c={c} prop={prop2} />
      {lady ? (
        <g><path d="M-20 420 L-26 540 L-54 556 H-6 L0 420Z M18 420 L20 540 L-6 556 H42 L40 420Z" fill={K.leather} />
          <path d="M-26 34 Q-62 60 -58 120 L-54 290 L-74 470 Q-56 492 -37 470 Q-18 492 0 470 Q18 492 37 470 Q56 492 74 470 L58 290 L58 120 Q62 60 30 34Z" fill={K.leather} /><path d="M-56 262 L58 262 L62 300 L-60 300Z" fill={K.gold} />
          <Holes a={[-32, 281]} b={[34, 281]} n={5} r={8} /><path d={Array.from({length: 7}, (_, i) => `M${-46 + i * 15} 316 L${-62 + i * 20} 456 L${-52 + i * 20} 456Z`).join('')} fill={K.ruby} /><path d="M-18 52 L4 128 L26 52Z" fill={K.ruby} />
          <Holes a={[-30, 150]} b={[-30, 240]} n={4} r={6} /><Holes a={[34, 150]} b={[34, 240]} n={4} r={6} /><Holes a={[2, 150]} b={[2, 240]} n={4} r={9} c={K.gold} /></g>
      ) : (
        <g><path d="M-44 290 L-52 536 L-86 556 H-16 L0 330 L14 536 L-14 556 H54 L50 290Z" fill={K.leather} /><path d="M-30 34 Q-74 54 -70 120 L-66 330 H66 L70 120 Q74 54 34 34Z" fill={K.leather} />
          <path d="M-20 44 L2 150 L26 44Z" fill={K.light} /><path d="M-6 60 L2 140 L12 60Z" fill={c} /><Holes a={[2, 180]} b={[2, 300]} n={4} r={7} /><path d="M-54 220 H-24 V232 H-54Z M28 220 H56 V232 H28Z" fill={c} /></g>
      )}
      <g transform={`translate(0 -30) rotate(${nod} 0 60)`}><Head lady={lady} hat={hat} /></g>
      <Arm x={-30} y={66} a={pose[0]} b={pose[1]} c={c} prop={prop} />
    </g>
  );
};
/** A cine camera on a tripod, facing left. */
export const CineCam: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M-6 60 L-96 420 M6 60 L104 420 M0 60 V400" stroke={K.leather} strokeWidth={17} strokeLinecap="round" /><rect x={-92} y={-76} width={186} height={140} rx={8} fill={K.leather} /><path d="M-92 -44 L-160 -64 V48 L-92 28Z" fill={K.leather} />
    {[-48, 50].map((x, i) => <g key={x} transform={`translate(${x} -124) rotate(${t * 130 * (i ? 1 : -1)})`}><circle r={58} fill={K.leather} />{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.257) * 33} cy={Math.sin(j * 1.257) * 33} r={12} fill={i ? K.gold : K.light} />)}<circle r={8} fill={K.light} /></g>)}
    <rect x={-60} y={-46} width={80} height={70} fill={K.teal} /><Holes a={[-46, -11]} b={[6, -11]} n={3} r={12} />
    <g transform={`translate(66 0) rotate(${t * 380})`}><path d="M-5 0 H5 V44 H-5Z" fill={K.gold} /><circle cy={46} r={10} fill={K.gold} /></g>
  </g>
);
export const Mega: React.FC = () => <g transform="rotate(12)"><path d="M-14 -16 L-14 20 L-150 66 V-66Z" fill={K.gold} /><path d="M-150 -66 V66 L-164 70 V-70Z" fill={K.leather} /><Holes a={[-120, 0]} b={[-40, 0]} n={4} r={9} /></g>;
export const Clapper: React.FC<{open?: number; n: string}> = ({open = 0, n}) => (
  <g><rect x={-130} y={-60} width={260} height={180} rx={8} fill={K.leather} /><Word x={0} y={74} size={120} c={K.light}>{n}</Word><g transform={`translate(-130 -62) rotate(${-open})`}><rect x={0} y={-44} width={260} height={42} fill={K.leather} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${18 + i * 64} -6 L${44 + i * 64} -40 h26 L${44 + i * 64} -6Z`} fill={K.light} />)}</g></g>
);
/** Palm, minaret, tower blocks: painted flats at the back of the screen. */
export const Palm: React.FC<{x: number; y: number; s: number; sway?: number}> = ({x, y, s, sway = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway})`}><path d="M-12 0 Q-4 -160 6 -300 L20 -300 Q14 -140 16 0Z" fill={K.leather} />{Array.from({length: 9}, (_, i) => <path key={i} transform={`translate(12 -300) rotate(${-190 + i * 25})`} d="M0 0 Q70 -36 150 6 Q80 -8 0 12Z" fill={i % 2 ? K.teal : K.leather} />)}</g>
);
export const Minaret: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 0 V-250 H-46 V-270 H46 V-250 H34 V0Z M-24 -270 V-410 H-34 V-426 H34 V-410 H24 V-270Z M-14 -426 V-480 Q-24 -510 0 -546 Q24 -510 14 -480 V-426Z" fill={K.leather} /><path d="M0 -546 V-580" stroke={K.leather} strokeWidth={6} /><path d="M9 -606 A16 16 0 1 0 9 -582 A12 12 0 1 1 9 -606Z" fill={K.leather} /><Holes a={[0, -230]} b={[0, -40]} n={5} r={13} /><Holes a={[0, -390]} b={[0, -300]} n={3} r={9} c={K.gold} /></g>
);
export const Curtain: React.FC<{k: number; t: number}> = ({k, t}) => (
  <g>{[-1, 1].map((s) => { const w = lerp(60, 560, clamp01(k)); return (
    <g key={s} transform={s > 0 ? 'translate(1080 0) scale(-1 1)' : undefined}>
      {Array.from({length: 7}, (_, i) => { const a = (w * i) / 7, b = (w * (i + 1)) / 7, q = Math.sin(t * 1.6 + i) * 6; return <path key={i} d={`M${a} -20 H${b} Q${b + q + 6} 960 ${b + q} 1960 H${a + q} Q${a + q} 960 ${a} -20Z`} fill={i % 2 ? '#7E1814' : '#5C100E'} stroke={i % 2 ? '#7E1814' : '#5C100E'} strokeWidth={3} />; })}
      <path d={`M${w} -20 q${8} 980 0 1980`} stroke={K.gold} strokeWidth={9} fill="none" />
    </g>); })}</g>
);
export const Stars: React.FC<{n: number; y: number; h: number}> = ({n, y, h}) => <g>{Array.from({length: n}, (_, i) => <Holes key={i} a={[90 + rand(i) * 900, y + rand(i + 40) * h]} b={[0, 0]} n={1} r={6 + rand(i + 9) * 10} />)}</g>;
