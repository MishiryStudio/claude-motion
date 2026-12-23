import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import tl from '../../../tarboush/r03.json';
import {band, clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, Ident, SF, SeasonGrain, Title, useSeasonFonts} from '../kit';
import '@fontsource/aref-ruqaa/arabic-700.css';
import '@fontsource/aref-ruqaa/latin-700.css';

export const R03 = tl;
const FPS = tl.fps, W = 1080, H = 1920;
const L = Object.fromEntries(tl.lines.map((l) => [l.id, l])) as Record<string, (typeof tl.lines)[number]>;
const at = (id: string, k: number) => lerp(L[id].start, L[id].end, k);
/** Chalk box for reel 3. */
const K = {white: '#F1EFE6', yellow: '#F5D66B', blue: '#8FC1D6', red: '#E04A38', slate: '#262C32'};
const HAND = '"Aref Ruqaa", serif';
type Pt = [number, number];

/** Hand-drawn polyline: subdivided and nudged so no stroke is ruler-straight. */
const hand = (pts: Pt[], amp = 3, seed = 1) => {
  let d = `M${pts[0][0]} ${pts[0][1]}`, n = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
    const steps = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / 46));
    for (let j = 1; j <= steps; j++) {
      n++;
      d += ` L${(lerp(ax, bx, j / steps) + (rand(seed * 31 + n) - 0.5) * amp * 2).toFixed(1)} ${(lerp(ay, by, j / steps) + (rand(seed * 57 + n) - 0.5) * amp * 2).toFixed(1)}`;
    }
  }
  return d;
};
const ring = (x: number, y: number, r: number, seed = 1, turns = 1.12): Pt[] =>
  Array.from({length: 30}, (_, i) => {
    const a = (i / 29) * Math.PI * 2 * turns - 1.2, q = r * (1 + (rand(seed + i) - 0.5) * 0.06 + i * 0.002);
    return [x + Math.cos(a) * q, y + Math.sin(a) * q];
  });

/** One chalk stroke, drawn on by k. */
const Ch: React.FC<{d: string; k?: number; w?: number; c?: string; o?: number; dash?: string}> = ({d, k: k0 = 1, w = 8, c = K.white, o = 1, dash}) => {
  const k = clamp01(k0);
  return k <= 0.002 ? null : (
    <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round" opacity={o}>
      {dash ? (
        <>
          <mask id={`m${d.length}${w}`} maskUnits="userSpaceOnUse" x={-600} y={-600} width={2400} height={3200}>
            <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} stroke="#fff" strokeWidth={w * 3} />
          </mask>
          <path d={d} strokeWidth={w} strokeDasharray={dash} mask={`url(#m${d.length}${w})`} />
        </>
      ) : (
        <>
          <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} strokeWidth={w} />
          <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} strokeWidth={w * 0.4} transform={`translate(${w * 0.45} ${-w * 0.4})`} opacity={0.6} />
        </>
      )}
    </g>
  );
};

const Head: React.FC<{x: number; y: number; r: number; k: number; c: string; s?: number}> = ({x, y, r, k, c, s = 46}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><Ch d={hand([[s, -s], [0, 0], [s, s]], 2, 4)} k={k} c={c} w={13} /></g>
);
const Word: React.FC<{x: number; y: number; size: number; c?: string; k?: number; children: React.ReactNode}> = ({x, y, size, c = K.white, k = 1, children}) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={HAND} fontWeight={700} fontSize={size} fill={c} opacity={clamp01(k)}>{children}</text>
);

// ---- the street plan: river to the south, motorcade returns westward (right to left) ----
const Q = 1080, J = 360;
const BLOCKS: [number, number, number, number][] = [[-160, 760, 270, 1010], [450, 790, 690, 1010], [740, 740, 930, 1010], [980, 780, 1260, 1010]];
const StreetPlan: React.FC<{k: number; t: number}> = ({k, t}) => {
  const p = (i: number) => clamp01(k * 2.4 - i * 0.16);
  return (
    <g>
      <Ch d={hand([[1300, Q - 48], [J + 46, Q - 48], [J + 46, 560]], 3, 1)} k={p(0)} />
      <Ch d={hand([[-240, Q - 48], [J - 46, Q - 48], [J - 46, 560]], 3, 2)} k={p(1)} />
      <Ch d={hand([[1300, Q + 48], [-240, Q + 48]], 3, 3)} k={p(2)} />
      {[0, 1, 2].map((i) => (
        <Ch key={i} c={K.blue} w={6} o={0.8} k={p(3 + i * 0.5)}
          d={hand(Array.from({length: 38}, (_, j): Pt => [-240 + j * 42, Q + 118 + i * 46 + Math.sin(j * 1.1 + i + t * 1.2) * 9]), 1, 9 + i)} />
      ))}
      {[-46, 46].map((s) => <Ch key={s} d={hand([[J + s, Q + 52], [J + s, Q + 260]], 2, 7 + s)} k={p(4)} />)}
      {BLOCKS.map(([x1, y1, x2, y2], i) => (
        <g key={i}>
          <Ch d={hand([[x1, y1], [x2, y1], [x2, y2], [x1, y2], [x1, y1]], 3, 20 + i)} k={p(3 + i * 0.4)} w={6} o={0.75} />
          {Array.from({length: 7}, (_, j) => {
            const x = x1 + ((x2 - x1) * (j + 0.6)) / 7.4, drop = Math.min(y2 - y1 - 16, x - x1 - 6);
            return <Ch key={j} d={hand([[x, y1 + 8], [x - drop, y1 + 8 + drop]], 2, 40 + i * 9 + j)} k={p(4 + i * 0.4)} w={4} o={0.32} />;
          })}
        </g>
      ))}
      {Array.from({length: 26}, (_, i) => {
        const x = -60 + i * 48 + rand(i) * 14;
        if (Math.abs(x - J) < 60) return null;
        return <circle key={i} cx={x} cy={Q - 72 + Math.sin(t * 5 + i * 2) * 3} r={9} fill="none" stroke={K.white} strokeWidth={4} opacity={p(5) * 0.8} />;
      })}
    </g>
  );
};

const Car: React.FC<{x: number; y: number; r?: number; n: number; star?: boolean}> = ({x, y, r = 0, n, star}) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${r})`}>
      <path d={hand([[-48, -27], [48, -27], [54, 0], [48, 27], [-48, 27], [-48, -27]], 2, n)} fill={star ? K.yellow : K.slate} stroke={star ? K.yellow : K.white} strokeWidth={7} strokeLinejoin="round" />
    </g>
    <text y={17} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={48} fill={star ? K.slate : K.white}>{n}</text>
  </g>
);

const Cam: React.FC<{s: number; x: number; y: number; o?: number; children: React.ReactNode}> = ({s, x, y, o = 1, children}) =>
  o <= 0.01 ? null : (
    <g opacity={o} clipPath="url(#field)">
      <clipPath id="field"><rect x={-20} y={455} width={W + 40} height={H} /></clipPath>
      <g transform={`translate(540 960) scale(${s}) translate(${-x} ${-y})`}>{children}</g>
    </g>
  );

const ROUTE: Pt[] = [[1040, Q], [J, Q], [J, 830]];
const STRAIGHT: Pt[] = [[1040, Q], [-40, Q]];

/** Position on the return route: s in px travelled past the junction (negative before it). */
const onTurn = (s: number): [number, number, number] => {
  const R = 60, arc = (R * Math.PI) / 2;
  if (s < -R) return [J - s, Q, 180];
  if (s < -R + arc) {
    const a = (s + R) / R;
    return [J + R - Math.sin(a) * R, Q - R + Math.cos(a) * R, 180 + (a * 180) / Math.PI];
  }
  return [J, Q - R - (s + R - arc), 270];
};

const Burst: React.FC<{x: number; y: number; k: number; r?: number; c?: string; n?: number}> = ({x, y, k, r = 150, c = K.red, n = 14}) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({length: n}, (_, i) => {
      const a = (i / n) * Math.PI * 2, q = r * (0.75 + rand(i + 3) * 0.5);
      return <Ch key={i} d={hand([[Math.cos(a) * q * 0.38, Math.sin(a) * q * 0.38], [Math.cos(a) * q, Math.sin(a) * q]], 2, i)} k={clamp01(k * 1.5 - (i % 3) * 0.12)} c={c} w={11} />;
    })}
  </g>
);

const Hook: React.FC<{t: number}> = ({t}) => {
  const k = lerp(0.3, 1, prog(t, 0, at('hook', 0.45), easeInOut));
  const x = prog(t, at('hook', 0.48), at('hook', 0.56), easeOut), b = prog(t, at('hook', 0.62), at('hook', 0.92), easeOut);
  const z = 1 + 0.12 * prog(t, 0, L.hook.end, easeInOut);
  return (
    <Cam s={z} x={540} y={950}>
      <StreetPlan k={1} t={t} />
      <Ch d={hand(ROUTE, 4, 5)} k={k} c={K.red} w={26} />
      <Head x={J} y={818} r={90} k={band(k, 0.94, 1)} c={K.red} s={58} />
      <Ch d={hand([[J - 60, 640], [J + 60, 750]], 3, 8)} k={x * 2} w={20} /><Ch d={hand([[J + 60, 640], [J - 60, 750]], 3, 9)} k={x * 2 - 1} w={20} />
      <Burst x={J} y={695} k={b} r={200} n={20} />
    </Cam>
  );
};

const Sarajevo: React.FC<{t: number}> = ({t}) => {
  const k = prog(t, tl.ident.end - 0.5, L.sarajevo.start + 1.3, (x) => x);
  const x = lerp(-420, 480, prog(t, at('sarajevo', 0.42), L.sarajevo.end + 0.2, easeOut));
  return (
    <Cam s={lerp(1, 1.08, prog(t, L.sarajevo.start, L.sarajevo.end))} x={540} y={960} o={band(t, L.bomb.start, L.bomb.start - 0.15)}>
      <StreetPlan k={k} t={t} />
      <Car x={x + 150} y={Q} n={1} /><Car x={x} y={Q} n={2} star /><Car x={x - 150} y={Q} n={3} />
    </Cam>
  );
};

const Bomb: React.FC<{t: number}> = ({t}) => {
  const throwK = prog(t, at('bomb', 0.12), at('bomb', 0.66), (x) => x), gas = prog(t, at('bomb', 0.36), at('bomb', 0.7), easeInOut);
  const hit = prog(t, at('bomb', 0.66), at('bomb', 0.74), easeOut);
  const x = 480 + gas * 260, x3 = 330 + gas * 60, from: Pt = [560, Q - 74];
  const bx = lerp(from[0], x3, throwK), by = lerp(from[1], Q, throwK) - Math.sin(throwK * Math.PI) * 260;
  const shake = hit > 0 && hit < 1 ? Math.sin(t * 90) * 8 : 0;
  const z = lerp(1.08, 1.5, prog(t, L.bomb.start, at('bomb', 0.3), easeInOut));
  return (
    <g transform={`translate(${shake} 0)`}>
      <Cam s={z} x={lerp(540, 480, prog(t, L.bomb.start, at('bomb', 0.3), easeInOut))} y={lerp(960, 1000, prog(t, L.bomb.start, at('bomb', 0.3), easeInOut))} o={band(t, L.survived.start, L.survived.start - 0.15) * (t >= L.bomb.start - 0.15 ? 1 : 0)}>
        <StreetPlan k={1} t={t} />
        <Car x={x + 150 + gas * 70} y={Q} n={1} /><Car x={x} y={Q} n={2} star />
        <Car x={x3} y={Q} r={hit * -14} n={3} />
        <circle cx={from[0]} cy={from[1]} r={20} fill="none" stroke={K.red} strokeWidth={8} />
        <Ch d={`M${from[0]} ${from[1]} Q${(from[0] + x3) / 2} ${Q - 550} ${x3} ${Q}`} k={throwK} c={K.red} w={6} dash="4 22" />
        {throwK > 0 && hit === 0 && <circle cx={bx} cy={by} r={15} fill={K.red} />}
        <Burst x={x3} y={Q} k={hit} r={150} />
        {gas > 0.05 && gas < 0.95 && [0, 1, 2].map((i) => <Ch key={i} d={hand([[x - 74, Q - 18 + i * 18], [x - 74 - 60 * gas, Q - 18 + i * 18]], 1, i)} w={5} c={K.yellow} />)}
      </Cam>
      {t > L.bomb.start && t < L.bomb.end && (
        <g>
          {[[100, 470, 1, 1], [980, 470, -1, 1], [100, 1390, 1, -1], [980, 1390, -1, -1]].map(([x0, y0, a, b], i) => <Ch key={i} d={hand([[x0 + 90 * a, y0], [x0, y0], [x0, y0 + 90 * b]], 2, i)} w={8} c={K.yellow} />)}
          {Math.floor(t * 2) % 2 === 0 && <Word x={850} y={560} size={62} c={K.yellow}>إعادة</Word>}
        </g>
      )}
    </g>
  );
};

const Survived: React.FC<{t: number}> = ({t}) => {
  const tick = prog(t, at('survived', 0.42), at('survived', 0.58), easeInOut);
  const wipe = prog(t, at('survived', 0.8), L.survived.end + 0.15, easeInOut), wx = lerp(1250, -250, wipe);
  return (
    <g opacity={t >= L.survived.start - 0.15 && t < L.lost.start ? 1 : 0}>
      <clipPath id="left"><rect x={-300} y={0} width={wx + 300} height={H} /></clipPath>
      <g clipPath="url(#left)">
        <Ch d={hand([[300, 860], [470, 1030], [830, 560]], 5, 3)} k={tick} w={46} />
        <Burst x={540} y={1150} k={prog(t, L.survived.start, at('survived', 0.25), easeOut)} r={235} c={K.yellow} n={18} />
        <g transform="translate(540 1150) scale(2.6)"><Car x={0} y={0} n={2} star /></g>
      </g>
      {wipe > 0 && wipe < 1 && (
        <g transform={`translate(${wx} ${860 + Math.sin(wipe * 26) * 150}) rotate(${Math.sin(wipe * 26) * 8})`}>
          <rect x={-90} y={-210} width={130} height={420} rx={14} fill="#8A6A4A" /><rect x={40} y={-210} width={46} height={420} rx={8} fill={K.white} />
        </g>
      )}
    </g>
  );
};

const Officer: React.FC<{x: number; k: number; c: string; driver?: boolean}> = ({x, k, c, driver}) => (
  <g transform={`translate(${x} 1130)`}>
    <Ch d={hand(ring(0, 0, 88, 5), 1, 1)} k={clamp01(k * 2)} c={c} />
    <Ch d={hand(driver ? [[-96, -40], [-70, -112], [70, -112], [96, -40], [-96, -40]] : [[-80, -52], [-70, -140], [70, -140], [80, -52], [-110, -46]], 3, 2)} k={clamp01(k * 2 - 0.4)} c={c} />
    <Ch d={hand([[-150, 220], [-120, 120], [0, 92], [120, 120], [150, 220]], 3, 3)} k={clamp01(k * 2 - 0.6)} c={c} />
    {[-30, 30].map((e) => <circle key={e} cx={e} cy={-8} r={8} fill={c} opacity={band(k, 0.4, 0.6)} />)}
    {driver && [-34, 34].map((e) => <Ch key={e} d={hand(ring(e, -8, 27, 6), 1, 4)} k={clamp01(k * 2 - 0.9)} c={K.yellow} w={8} />)}
    <Ch d={driver ? 'M-26 44 Q0 26 26 44' : 'M-40 34 Q-20 18 0 32 Q20 18 40 34'} k={clamp01(k * 2 - 0.8)} c={c} w={7} />
  </g>
);

const Lost: React.FC<{t: number}> = ({t}) => {
  const a = prog(t, at('lost', 0.3), at('lost', 0.48), easeOut), b = prog(t, at('lost', 0.56), at('lost', 0.72), easeOut);
  const route = prog(t, L.lost.start, at('lost', 0.26), easeInOut), q = sp(t * FPS, at('lost', 0.78), {damping: 9, stiffness: 200}, FPS);
  return (
    <g opacity={band(t, L.lost.start - 0.05, L.lost.start + 0.1) * band(t, L.paper.start, L.paper.start - 0.2)}>
      <Ch d={hand([[960, 520], [120, 520]], 3, 4)} k={route} c={K.yellow} w={14} dash="34 26" />
      <Head x={118} y={520} r={0} k={band(route, 0.9, 1)} c={K.yellow} />
      <Officer x={790} k={a} c={K.white} /><Officer x={290} k={b} c={K.white} driver />
      <Ch d={hand([[590, 700], [1000, 700], [1000, 900], [840, 900], [800, 970], [780, 900], [590, 900], [590, 700]], 3, 6)} k={a} />
      {[750, 800, 850].map((y, i) => <Ch key={y} d={hand(Array.from({length: 14}, (_, j): Pt => [960 - j * (i === 2 ? 14 : 25), y + (j % 2 ? -13 : 9)]), 2, y)} k={prog(t, at('lost', 0.42) + i * 0.16, at('lost', 0.42) + 0.35 + i * 0.16)} w={6} c={K.yellow} />)}
      <Word x={790} y={1412} size={58} k={a}>ألماني</Word><Word x={290} y={1412} size={58} k={b}>تشيكي</Word>
      <g transform={`translate(290 860) scale(${q}) rotate(${Math.sin(t * 4) * 6})`}><Word x={0} y={60} size={300} c={K.red}>؟</Word></g>
    </g>
  );
};

const Paper: React.FC<{t: number}> = ({t}) => {
  const p = prog(t, L.paper.start, at('paper', 0.2), easeOut), y = prog(t, at('paper', 0.2), at('paper', 0.48), easeInOut);
  const p2 = prog(t, at('paper', 0.48), at('paper', 0.62), easeOut), r = prog(t, at('paper', 0.6), at('paper', 0.92), easeInOut);
  const road = (oy: number): Pt[] => [[930, oy], [420, oy], [420, oy - 220]];
  return (
    <g opacity={band(t, L.paper.start - 0.1, L.paper.start + 0.05) * band(t, L.turn.start, L.turn.start - 0.2)}>
      <g transform={`rotate(${-2 * p} 540 640)`}>
        <Ch d={hand([[120, 460], [900, 460], [960, 520], [960, 860], [120, 860], [120, 460]], 3, 2)} k={p} /><Ch d={hand([[900, 460], [900, 520], [960, 520]], 2, 3)} k={p} />
        <Word x={760} y={570} size={78} k={p} c={K.yellow}>على الورق</Word>
        <Ch d={hand([[930, 740], [180, 740]], 3, 5)} k={y} c={K.yellow} w={20} /><Head x={176} y={740} r={0} k={band(y, 0.9, 1)} c={K.yellow} />
      </g>
      <Ch d={hand([[1000, 1200], [466, 1200], [466, 960]], 3, 6)} k={p2} o={0.7} /><Ch d={hand([[60, 1200], [374, 1200], [374, 960]], 3, 7)} k={p2} o={0.7} /><Ch d={hand([[1000, 1310], [60, 1310]], 3, 8)} k={p2} o={0.7} />
      <Word x={770} y={1120} size={78} k={p2} c={K.red}>في الشارع</Word>
      <Ch d={hand(road(1255), 3, 9)} k={r} c={K.red} w={20} /><Head x={420} y={1022} r={90} k={band(r, 0.92, 1)} c={K.red} />
    </g>
  );
};

const Turn: React.FC<{t: number}> = ({t}) => {
  const s = lerp(-620, 60, prog(t, L.turn.start, at('turn', 0.5), easeInOut)), s1 = lerp(-450, 330, prog(t, L.turn.start, at('turn', 0.52), easeInOut));
  const z = prog(t, at('turn', 0.5), at('turn', 0.68), easeInOut), c = prog(t, at('turn', 0.58), at('turn', 0.7), easeInOut);
  const [ax, ay, ar] = onTurn(s1), [bx, by, br] = onTurn(s);
  const freeze = band(t, at('turn', 0.5), at('turn', 0.6));
  return (
    <Cam s={lerp(1.02, 2.5, z)} x={lerp(540, 420, z)} y={lerp(960, 960, z)} o={band(t, L.turn.start - 0.15, L.turn.start) * band(t, L.shot.start, L.shot.start - 0.2)}>
      <g opacity={1 - freeze * 0.45}><StreetPlan k={1} t={freeze > 0 ? at('turn', 0.5) : t} /></g>
      <g opacity={1 - z}><Car x={ax} y={ay} r={ar} n={1} /></g><Car x={bx} y={by} r={br} n={2} star />
      <circle cx={482} cy={968} r={15} fill={K.white} opacity={band(t, at('turn', 0.5), at('turn', 0.54))} />
      <Ch d={hand(ring(482, 968, 44, 8, 1.2), 1, 6)} k={c} c={K.red} w={9} />
    </Cam>
  );
};

const Shot: React.FC<{t: number}> = ({t}) => {
  const snap = at('shot', 0.2), u = Math.max(0, t - snap), names = prog(t, at('shot', 0.5), at('shot', 0.72), easeOut);
  const half = (s: number) => {
    const yy = 860 + 1500 * u * u - 160 * u;
    return (
      <g transform={`translate(${540 + s * (0 + u * 190)} ${yy}) rotate(${-14 + s * u * 150}) scale(1.75)`}>
        <path d={s > 0 ? 'M0 -26 L16 -8 L4 8 L14 26 H220 V-26Z' : 'M0 -26 L16 -8 L4 8 L14 26 H-220 V-26Z'} fill={K.white} />
        <path d={s > 0 ? 'M12 10 L14 26 H220 V10Z' : 'M8 10 L14 26 H-220 V10Z'} fill="#BDBBB0" />
      </g>
    );
  };
  return (
    <g opacity={band(t, L.shot.start - 0.05, L.shot.start + 0.1) * band(t, L.war.start, L.war.start - 0.3)}>
      {half(-1)}{half(1)}
      {u > 0 && Array.from({length: 46}, (_, i) => {
        const a = rand(i) * Math.PI * 2, v = 60 + rand(i + 70) * 330, f = Math.min(u, 2.4);
        return <circle key={i} cx={540 + Math.cos(a) * v * (1 - Math.exp(-f * 3))} cy={860 + Math.sin(a) * v * (1 - Math.exp(-f * 3)) + f * f * 45} r={3 + rand(i + 9) * 11} fill={K.white} opacity={clamp01(1 - f / 2.4) * 0.8} />;
      })}
      <Word x={540} y={900} size={96} k={names}>فرانز فرديناند</Word>
      <Word x={540} y={1050} size={96} k={prog(t, at('shot', 0.74), at('shot', 0.9), easeOut)}>صوفي</Word>
      <Ch d={hand([[720, 1110], [360, 1110]], 2, 4)} k={prog(t, at('shot', 0.86), at('shot', 1), easeOut)} w={6} />
    </g>
  );
};

const War: React.FC<{t: number}> = ({t}) => {
  const day = Math.round(prog(t, L.war.start, at('war', 0.3), easeInOut) * 30), d = 28 + day <= 30 ? 28 + day : day - 2;
  const go = prog(t, at('war', 0.42), at('war', 0.75), easeInOut), more = prog(t, at('war', 0.8), L.war.end + 0.3, easeOut);
  const A: Pt = [330, 760], B: Pt = [740, 1120];
  return (
    <g opacity={band(t, L.war.start - 0.05, L.war.start + 0.15) * band(t, L.whatif.start, L.whatif.start - 0.2)}>
      <g transform="translate(800 640)">
        <Ch d={hand([[-150, -110], [150, -110], [150, 150], [-150, 150], [-150, -110]], 3, 2)} k={1} /><Ch d={hand([[-150, -40], [150, -40]], 2, 3)} k={1} c={K.red} w={10} />
        <Word x={0} y={-56} size={50} c={K.red}>{28 + day <= 30 ? 'يونيو' : 'يوليو'}</Word><Word x={0} y={104} size={140}>{d}</Word>
      </g>
      <Ch d={hand(ring(...A, 92, 3), 1, 2)} k={prog(t, at('war', 0.24), at('war', 0.4))} /><Word x={A[0]} y={A[1] + 180} size={62} k={band(t, at('war', 0.3), at('war', 0.42))}>النمسا والمجر</Word>
      <Ch d={hand(ring(...B, 78, 5), 1, 3)} k={prog(t, at('war', 0.34), at('war', 0.5))} /><Word x={B[0]} y={B[1] + 160} size={62} k={band(t, at('war', 0.4), at('war', 0.52))}>صربيا</Word>
      <Ch d={hand([[A[0] + 90, A[1] + 76], [B[0] - 80, B[1] - 72]], 3, 6)} k={go} c={K.red} w={24} />
      <Head x={B[0] - 74} y={B[1] - 66} r={222} k={band(go, 0.92, 1)} c={K.red} s={50} />
      {[[-0.2, 420], [0.5, 300], [2.4, 330], [3.5, 360], [4.4, 380], [5.4, 330]].map(([a, r], i) => (
        <Ch key={i} d={hand([[B[0] + Math.cos(a) * 110, B[1] + Math.sin(a) * 110], [B[0] + Math.cos(a) * r, B[1] + Math.sin(a) * r]], 3, i + 12)} k={clamp01(more * 1.6 - i * 0.1)} c={K.red} w={9} o={0.6} />
      ))}
    </g>
  );
};

const WhatIf: React.FC<{t: number}> = ({t}) => {
  const back = prog(t, at('whatif', 0.3), at('whatif', 0.52), easeInOut), go = prog(t, at('whatif', 0.54), at('whatif', 0.86), easeInOut);
  const q = sp(t * FPS, at('whatif', 0.86), {damping: 9, stiffness: 190}, FPS);
  return (
    <Cam s={1.06} x={540} y={950} o={band(t, L.whatif.start - 0.15, L.whatif.start) * band(t, L.egypt.start, L.egypt.start - 0.2)}>
      <StreetPlan k={1} t={t} />
      <Ch d={hand(ROUTE, 4, 5)} k={1 - back * 0.7} c={K.red} w={26} />
      {back < 0.05 && <Head x={J} y={818} r={90} k={1} c={K.red} s={58} />}
      <Ch d={hand(STRAIGHT, 4, 6)} k={go} c={K.yellow} w={26} />
      <Head x={48} y={Q} r={0} k={band(go, 0.94, 1)} c={K.yellow} s={58} />
      {go > 0.02 && go < 0.99 && <Car x={lerp(1040, 60, go) + 60} y={Q} n={2} star />}
      <g transform={`translate(720 860) scale(${q}) rotate(${Math.sin(t * 3) * 4})`}><Word x={0} y={110} size={420} c={K.yellow}>؟</Word></g>
    </Cam>
  );
};

const COAST: Pt[] = [[-60, 960], [140, 985], [300, 1000], [400, 960], [480, 930], [560, 915], [650, 935], [730, 965], [830, 960], [900, 900], [930, 800], [950, 640]];
const Egypt: React.FC<{t: number}> = ({t}) => {
  const coast = prog(t, L.egypt.start, at('egypt', 0.24), easeInOut), arrow = prog(t, at('egypt', 0.16), at('egypt', 0.5), easeInOut);
  const nile = prog(t, at('egypt', 0.3), at('egypt', 0.56), easeInOut), pyr = prog(t, at('egypt', 0.5), at('egypt', 0.74), easeOut);
  const end = sp(t * FPS, L.egypt.end + 0.2, {damping: 13}, FPS);
  return (
    <g opacity={band(t, L.egypt.start - 0.1, L.egypt.start + 0.1)}>
      <Ch d={hand(COAST, 4, 3)} k={coast} w={10} />
      {[0, 1, 2, 3].map((i) => <Ch key={i} d={hand(Array.from({length: 9}, (_, j): Pt => [130 + i * 150 + j * 26, 640 + (i % 2) * 110 + Math.sin(j * 1.2 + t * 1.5) * 8]), 1, i)} k={coast} c={K.blue} w={6} o={0.7} />)}
      <Ch d={hand([[560, 1420], [590, 1300], [545, 1180], [560, 1070]], 4, 5)} k={nile} c={K.blue} w={13} />
      {[[480, 935], [640, 938]].map((p, i) => <Ch key={i} d={hand([[560, 1070], p as Pt], 4, 7 + i)} k={prog(nile, 0.6, 1)} c={K.blue} w={10} />)}
      {[[745, 1300, 118], [962, 1304, 88]].map(([x, y, s], i) => (
        <g key={i}><Ch d={hand([[x - s, y], [x, y - s * 1.25], [x + s, y], [x - s, y]], 3, i + 2)} k={clamp01(pyr * 1.4 - i * 0.3)} /><Ch d={hand([[x, y - s * 1.25], [x + s * 0.35, y]], 2, i + 5)} k={clamp01(pyr * 1.4 - i * 0.3)} w={5} o={0.6} /></g>
      ))}
      <Ch d="M300 470 Q240 760 470 1010" k={arrow} c={K.red} w={26} /><Head x={480} y={1022} r={228} k={band(arrow, 0.93, 1)} c={K.red} s={58} />
      {t > L.egypt.end + 0.15 && <g opacity={clamp01(end)} transform={`translate(0 ${(1 - end) * 60})`}><Word x={540} y={1520} size={96}>زمن الطربوش</Word><text x={540} y={1590} textAnchor="middle" fontFamily={SF.display} fontSize={44} fill={K.yellow}>@mishirytv</text></g>}
    </g>
  );
};

type T = [string, string, string, number, number, number?];
const TITLES: T[] = [
  ['hook', 'المنعطف الخاطئ', 'The Wrong Turn', -1, 1.04, 150],
  ['sarajevo', 'سراييفو، 28 يونيو 1914', 'Sarajevo', 0.05, 1, 108],
  ['bomb', 'المحاولة الأولى', 'First Attempt', 0.04, 1, 136],
  ['survived', 'نجا', 'He Survived', 0.4, 0.98, 170],
  ['lost', 'لم يُترجم أحد', 'Lost in Translation', 0.3, 1, 136],
  ['paper', 'الخطة لم تصل', 'The Plan Never Arrived', 0.06, 1, 136],
  ['turn', 'جافريلو برينسيب، 19 عامًا', 'Gavrilo Princip', 0.62, 1, 100],
  ['shot', 'الاغتيال', 'The Assassination', 0.3, 0.98, 150],
  ['war', '28 يوليو 1914', 'One Month to War', 0.26, 1, 136],
  ['whatif', 'ماذا لو؟', 'What If?', 0.3, 1, 160],
  ['egypt', 'مصر، ديسمبر 1914', 'Egypt', 0.2, 1.7, 124],
];

export const WrongTurn: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts();
  const mask = `url(${staticFile(`tarboush/chalk${Math.floor(f / 6) % 3}.png`)})`;
  return (
    <AbsoluteFill style={{background: K.slate}}>
      <Img src={staticFile('tarboush/slate.png')} style={{position: 'absolute', width: W, height: H}} />
      {[0, 1, 2].map((i) => <Img key={i} src={staticFile(`tarboush/chalk${i}.png`)} style={{position: 'absolute', width: 1, height: 1, opacity: 0.01}} />)}
      <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask, maskSize: '1080px 1920px'}}>
        <svg viewBox={`0 0 ${W} ${H}`}>
          {t < tl.ident.start + 0.6 && <Hook t={t} />}
          {t > tl.ident.start + 0.6 && t < L.bomb.start && <Sarajevo t={t} />}
          {t > L.sarajevo.end && t < L.survived.start && <Bomb t={t} />}
          {t > L.bomb.end && t < L.lost.start && <Survived t={t} />}
          {t > L.survived.end && t < L.paper.start && <Lost t={t} />}
          {t > L.lost.end && t < L.turn.start && <Paper t={t} />}
          {t > L.paper.end && t < L.shot.start && <Turn t={t} />}
          {t > L.turn.end && t < L.war.start && <Shot t={t} />}
          {t > L.shot.end && t < L.whatif.start && <War t={t} />}
          {t > L.war.end && t < L.egypt.start && <WhatIf t={t} />}
          {t > L.whatif.end && <Egypt t={t} />}
        </svg>
        {TITLES.map(([id, ar, en, a, b, size]) => (
          <Title key={id} t={t} a={at(id, a)} b={at(id, b)} ar={ar} en={en} y={150} size={size} color={K.white} shade="none" enColor={K.yellow} font={HAND} />
        ))}
      </AbsoluteFill>
      <Captions t={t} lines={tl.lines} y={1450} plate={K.slate} ink={K.white} hot={K.yellow} border={`4px solid ${K.white}`} />
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={f} opacity={0.22} />
    </AbsoluteFill>
  );
};
