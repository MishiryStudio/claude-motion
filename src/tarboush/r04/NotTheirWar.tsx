import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import tl from '../../../tarboush/r04.json';
import {band, clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, Ident, SeasonGrain, SF, Tarboosh, Title, useSeasonFonts} from '../kit';
import {box, chatter, Cut, cut, Emblem, I, K, Lady, Man, Porter, Protester, Pt, rays, rough, Soldier, WOOD, Word} from './art';
import '@fontsource/rakkas/arabic-400.css';
import '@fontsource/rakkas/latin-400.css';

export const R04 = tl;
const FPS = tl.fps, W = 1080, H = 1920;
const L = Object.fromEntries(tl.lines.map((l) => [l.id, l])) as Record<string, (typeof tl.lines)[number]>;
const at = (id: string, k: number) => lerp(L[id].start, L[id].end, k);
/** The block: every picture is printed inside this frame. */
const X0 = 60, X1 = 1020, Y0 = 430, Y1 = 1405;
/** Figures move on fours, like successive pulls from the block. */
const steps = (t: number, fps = 8) => Math.floor(t * fps) / fps;

const EDGE = rough([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], 5, 3, 34);
const INNER = rough([[X0 + 22, Y0 + 22], [X1 - 22, Y0 + 22], [X1 - 22, Y1 - 22], [X0 + 22, Y1 - 22]], 4, 8, 40);

/** One print. It lands from slightly above the paper, with a two-frame jolt. */
const Print: React.FC<{t: number; a: number; b: number; light?: boolean; children: React.ReactNode}> = ({t, a, b, light, children}) => {
  if (t < a || t >= b) return null;
  const k = prog(t, a, a + 0.2, easeOut), y = t - a < 0.1 && a > 0.2 ? 10 : 0;
  return (
    <g transform={`translate(540 ${917 + y}) scale(${lerp(1.07, 1, k)}) translate(-540 -917)`}>
      <clipPath id={`e${Math.round(a * 100)}`}><path d={light ? INNER : EDGE} /></clipPath>
      <path d={EDGE} fill={K.ink} />
      {light && <path d={INNER} fill={K.paper} />}
      <g clipPath={`url(#e${Math.round(a * 100)})`}>{children}</g>
    </g>
  );
};

// ---- 1. one face becomes half a million ----
const CW = 80, CH = 97.5, COLS = 12, ROWS = 10, HOME: [number, number] = [5, 4];
const CELLS = Array.from({length: COLS * ROWS}, (_, i) => {
  const c = i % COLS, r = Math.floor(i / COLS), d = Math.hypot(c - HOME[0], (r - HOME[1]) * 1.1);
  return {c, r, home: c === HOME[0] && r === HOME[1], d: d / 8.5 + rand(i) * 0.12};
});
const HALO = rays(0, -60, 118, 330, 44, 6, 5);
const Hook: React.FC<{t: number}> = ({t}) => {
  const z = prog(t, 0.55, at('hook', 0.86), easeInOut), s = Math.exp(lerp(Math.log(6.6), 0, z));
  const hx = X0 + (HOME[0] + 0.5) * CW, hy = Y0 + (HOME[1] + 0.5) * CH;
  return (
    <g transform={`translate(${lerp(540, hx, z)} ${lerp(930, hy, z)}) scale(${s}) translate(${-hx} ${-hy})`}>
      {CELLS.map(({c, r, home, d}, i) => {
        const on = home ? 1 : band(z, d * 0.62 + 0.12, d * 0.62 + 0.18);
        if (on <= 0) return null;
        return (
          <g key={i} transform={`translate(${X0 + (c + 0.5) * CW} ${Y0 + (r + 0.5) * CH}) rotate(${home ? 0 : (rand(i + 40) - 0.5) * 3}) scale(${(1.5 - 0.5 * on) * 0.305})`}>
            <rect x={-131} y={-160} width={262} height={320} fill={K.ink} /><path d="M-125 -154H125V154H-125Z" fill="none" stroke={K.paper} strokeWidth={home ? 0 : 6} />
            <g transform="translate(0 -8)">{home && <Cut d={HALO} />}<Man /></g>
          </g>
        );
      })}
    </g>
  );
};

// ---- 2. the empty throne ----
const GLORY = rays(540, 900, 300, 760, 64, 8, 2);
const Throne: React.FC<{t: number}> = ({t}) => {
  const go = prog(t, at('throne', 0.68), at('throne', 0.86), easeIn), st = sp(t * FPS, at('throne', 0.38), {damping: 13, stiffness: 260, mass: 0.6}, FPS);
  const sh = go > 0 && go < 1 ? Math.sin(t * 60) * 4 : 0;
  return (
    <g>
      <Cut d={GLORY} />
      <g transform={`translate(${540 + sh} 960)`}>
        <path d="M-190 330 V-170 Q-190 -330 0 -372 Q190 -330 190 -170 V330Z" fill={K.ink} stroke={K.paper} strokeWidth={9} />
        <path d="M-142 90 V-160 Q-142 -276 0 -312 Q142 -276 142 -160 V90Z" fill={K.leaf} stroke={K.paper} strokeWidth={6} />
        {[-240, -160, -80, 0].map((y) => [-88, -30, 30, 88].map((x, i) => (Math.abs(x) > 60 && y < -200 ? null : <circle key={`${x}${y}`} cx={x + (y % 160 ? 0 : 0)} cy={y + (i % 2) * 34} r={9} fill={K.ink} />)))}
        <circle cx={0} cy={-372} r={26} fill={K.paper} stroke={K.ink} strokeWidth={7} /><path d="M12 -386 A20 20 0 1 0 12 -358 A15 15 0 1 1 12 -386Z" fill={K.ink} />
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M150 40 H262 Q290 44 286 78 L274 330 H214 L222 96 H150Z" fill={K.ink} stroke={K.paper} strokeWidth={8} /><Cut d={cut(170, 64, 262, 64, 5) + cut(252, 100, 244, 316, 5) + cut(232, 110, 228, 316, 3)} /></g>)}
        <path d={rough([[-216, 92], [216, 92], [236, 176], [-236, 176]], 2, 4)} fill={K.paper} stroke={K.ink} strokeWidth={6} /><I d={chatter(-200, 104, 380, 62, 26, 4, 60, 0, 4)} />
        <path d={box(-226, 178, 452, 60, 2, 5)} fill={K.ink} stroke={K.paper} strokeWidth={6} /><Cut d={Array.from({length: 13}, (_, i) => cut(-198 + i * 33, 192, -198 + i * 33, 226, 6)).join('')} />
      </g>
      <Cut d={box(60, 1296, 960, 9, 3, 7) + chatter(70, 1316, 900, 70, 46, 3, 120, 0, 5)} />
      <g transform={`translate(${540 + go * 620} ${962 - Math.sin(go * Math.PI) * 190}) rotate(${go * 90}) scale(0.78)`}><Tarboosh swing={sh * 5 + go * 50} dark={K.ink} /></g>
      {st > 0 && <g transform={`translate(540 1330) rotate(-3) scale(${lerp(1.7, 1, st)})`} opacity={clamp01(st * 3)}><path d={box(-250, -66, 500, 118, 4, 9)} fill={K.paper} stroke={K.ink} strokeWidth={8} /><Word x={0} y={26} size={84}>ديسمبر 1914</Word></g>}
    </g>
  );
};

// ---- 3. the promise splits along the grain ----
const CRACK: Pt[] = [[590, 380], [566, 520], [604, 640], [548, 760], [586, 880], [532, 1010], [572, 1130], [520, 1260], [548, 1450]];
const GRAIN = Array.from({length: 26}, (_, i) => {
  const x = 78 + i * 37;
  return `M${x} 420 C${x + Math.sin(i) * 26} 700 ${x - Math.cos(i * 1.7) * 30} 1100 ${x + Math.sin(i * 2) * 14} 1420`;
}).join('');
const Promise_: React.FC<{t: number}> = ({t}) => {
  const c = prog(t, at('promise', 0.56), at('promise', 0.76), easeInOut), o = prog(t, at('promise', 0.76), at('promise', 0.95), easeOut);
  const whole = (
    <g>
      <rect x={-200} y={380} width={1480} height={1100} fill={K.ink} /><path d={GRAIN} fill="none" stroke={K.leaf} strokeWidth={4} opacity={0.55} />
      <path d={box(140, 610, 800, 590, 5, 3)} fill={K.paper} /><path d={box(164, 634, 752, 542, 4, 5)} fill="none" stroke={K.ink} strokeWidth={6} />
      <Word x={540} y={1010} size={390}>وعد</Word>
    </g>
  );
  const half = (s: number) => {
    const side = [...CRACK, [s * 900 + 540, 1450], [s * 900 + 540, 380]] as Pt[];
    return (
      <g transform={`rotate(${s * o * 3.4} 540 1420) translate(${s * o * 46} 0)`}>
        <clipPath id={`h${s}`}><path d={`M${side.map((p) => p.join(' ')).join('L')}Z`} /></clipPath>
        <g clipPath={`url(#h${s})`}>{whole}</g>
      </g>
    );
  };
  const n = Math.max(2, Math.ceil(c * CRACK.length));
  return (
    <g>
      <rect x={0} y={380} width={W} height={1100} fill={K.paper} />
      {o > 0 ? <>{half(-1)}{half(1)}</> : whole}
      {c > 0 && o < 0.02 && <path d={`M${CRACK.slice(0, n).map((p) => p.join(' ')).join('L')}`} fill="none" stroke={K.red} strokeWidth={12} strokeLinejoin="round" />}
    </g>
  );
};

// ---- 4. taken from the fields, marched across two continents ----
const FURROWS = Array.from({length: 17}, (_, i) => cut(540 + (i - 8) * 46, 760, 540 + (i - 8) * 190, 1440, 5 + Math.abs(i - 8) * 0.8)).join('');
const SKYLINES = Array.from({length: 11}, (_, i) => cut(70, 470 + i * 21, 1010, 474 + i * 21, 7 - i * 0.45, 3)).join('');
const PALM = (x: number, y: number, s: number) => rough([[x - 6 * s, y], [x - 4 * s, y - 120 * s], [x + 5 * s, y - 120 * s], [x + 8 * s, y]], 1, x) + Array.from({length: 9}, (_, i) => {
  const a = -Math.PI * (0.02 + i * 0.12);
  return cut(x, y - 120 * s, x + Math.cos(a) * 70 * s, y - 120 * s + Math.sin(a) * 44 * s + 16 * s, 8 * s, i < 4 ? -10 * s : 10 * s);
}).join('');
const Corps: React.FC<{t: number}> = ({t}) => {
  const m = at('corps', 0.52);
  if (t < m) {
    return (
      <g>
        <Cut d={SKYLINES} /><rect x={0} y={735} width={W} height={26} fill={K.paper} /><Cut d={PALM(170, 752, 1.25) + PALM(250, 752, 0.9) + PALM(890, 752, 1.1)} />
        <Cut d={FURROWS} />
        {[[210, 1010, 0.95], [540, 960, 0.86], [860, 1010, 0.95], [330, 1235, 1.25], [745, 1235, 1.25]].map(([x, y, s], i) => {
          const gone = t > at('corps', 0.2 + i * 0.055);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              {gone ? <><path d="M-120 165 Q-114 78 -44 54 Q-60 20 -60 -48 Q-82 -92 -50 -128 Q0 -164 50 -128 Q82 -92 60 -48 Q60 20 44 54 Q114 78 120 165Z" fill={K.paper} /><I d={chatter(-60, 80, 90, 70, 9, i, 40, 0.3, 3)} /></> : <Man />}
            </g>
          );
        })}
      </g>
    );
  }
  const u = steps(t - m), row = (y: number, s: number, dir: number, seed: number) => Array.from({length: 9}, (_, i) => {
    const gap = 172, x = (((i * gap - u * 118 * dir + seed) % (gap * 9)) + gap * 9) % (gap * 9) - 200;
    return <g key={`${y}${i}`} transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}><Porter p={u * 5.4 + i * 1.3 + seed} /></g>;
  });
  const lab = (k: number, y: number, x: number, txt: string) => {
    const q = sp(t * FPS, at('corps', k), {damping: 13, stiffness: 240, mass: 0.6}, FPS);
    return q > 0 && <g transform={`translate(${x} ${y}) rotate(-2) scale(${lerp(1.5, 1, q)})`} opacity={clamp01(q * 3)}><path d={box(-235, -62, 470, 104, 3, y)} fill={K.ink} /><Word x={0} y={20} size={74} c={K.paper}>{txt}</Word></g>;
  };
  return (
    <g>
      <I d={Array.from({length: 7}, (_, i) => cut(90, 480 + i * 17, 990, 484 + i * 17, 3.4, 4)).join('')} />
      <I d={rough([[60, 870], [1020, 870], [1020, 900], [60, 900]], 5, 3) + chatter(70, 905, 900, 22, 26, 4, 60)} />{row(872, 1.02, 1, 0)}
      <I d={rough([[60, 1320], [1020, 1320], [1020, 1420], [60, 1420]], 5, 6)} /><Cut d={chatter(70, 1335, 900, 50, 50, 8, 70, 0, 5)} />{row(1322, 1.02, -1, 60)}
      {lab(0.86, 545, 270, 'أوروبا')}{lab(0.93, 1010, 780, 'الشرق الأوسط')}
    </g>
  );
};

// ---- 5. rails across Sinai, then the ships ----
const SUN = rays(300, 640, 92, 300, 40, 7, 6);
const DUNES = chatter(60, 860, 900, 540, 150, 12, 150, 0.12, 6);
const Sinai: React.FC<{t: number}> = ({t}) => {
  const m = at('sinai', 0.64);
  if (t < m) {
    const k = prog(t, L.sinai.start - 0.1, m, (x) => x), far: Pt = [690, 790], near: Pt = [430, 1440], q = (v: number) => 1 - Math.pow(1 - v, 2.2);
    const p = (v: number): Pt => [lerp(near[0], far[0], q(v)), lerp(near[1], far[1], q(v))], w = (v: number) => lerp(250, 9, q(v));
    const tip = 0.12 + k * 0.72, rail = (s: number) => {
      const a = p(0), b = p(tip);
      return rough([[a[0] + s * w(0) - 12, a[1]], [a[0] + s * w(0) + 12, a[1]], [b[0] + s * w(tip) + 3, b[1]], [b[0] + s * w(tip) - 3, b[1]]], 1.4, 3);
    };
    const u = steps(t), pipe = [lerp(940, 740, q(tip)), lerp(1440, 800, q(tip)), lerp(60, 4, q(tip))];
    return (
      <g>
        <Cut d={SUN} /><circle cx={300} cy={640} r={78} fill={K.paper} />
        <path d="M0 840 Q180 740 420 800 Q640 850 760 780 Q900 720 1080 800 V1500 H0Z" fill={K.leaf} /><path d="M0 930 Q260 840 560 900 Q820 950 1080 860 V1500 H0Z" fill={K.ink} /><Cut d={DUNES} o={0.9} />
        <path d={rough([[p(0)[0] - 330, 1460], [p(0)[0] + 330, 1460], [p(tip)[0] + w(tip) * 1.4, p(tip)[1]], [p(tip)[0] - w(tip) * 1.4, p(tip)[1]]], 3, 5)} fill={K.ink} />
        {Array.from({length: 15}, (_, i) => { const v = (i + 0.4) / 17; if (v > tip) return null; const [x, y] = p(v), ww = w(v) * 1.25, h = Math.max(3, ww * 0.1); return <path key={i} d={box(x - ww, y - h, ww * 2, h * 2, 1.5, i)} fill={K.leaf} />; })}
        <Cut d={rail(-1) + rail(1)} />
        {[0, 1, 2].map((i) => { const [x, y] = p(Math.min(0.96, tip + 0.02 + i * 0.03)), s = Math.max(0.3, w(tip) / 190); return <g key={i} transform={`translate(${x + (i - 1) * 110 * s} ${y + 8}) scale(${s})`}><Porter p={u * 6 + i * 2} load={i === 1 ? 'rail' : 'crate'} /></g>; })}
<path d={rough([[880, 1440], [1000, 1440], [pipe[0] + pipe[2], pipe[1]], [pipe[0] - pipe[2], pipe[1]]], 2, 8)} fill={K.paper} stroke={K.ink} strokeWidth={6} /><I d={cut(918, 1430, pipe[0], pipe[1], 7)} />
      </g>
    );
  }
  const u = steps(t - m);
  return (
    <g>
      <Cut d={Array.from({length: 13}, (_, i) => cut(66, 470 + i * 24, 1014, 474 + i * 24, 6.5 - i * 0.35, 5)).join('')} />
      <g transform={`translate(0 ${Math.sin(t * 2) * 6})`}>
        <path d="M330 1130 L250 850 H1100 V1130Z" fill={K.ink} stroke={K.paper} strokeWidth={8} /><Cut d={cut(280, 890, 1080, 890, 7) + Array.from({length: 7}, (_, i) => `M${390 + i * 95} 960 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0Z`).join('')} />
        <path d={box(560, 700, 420, 150, 3, 4)} fill={K.paper} stroke={K.ink} strokeWidth={8} /><I d={Array.from({length: 6}, (_, i) => box(590 + i * 64, 745, 36, 44, 1, i)).join('')} />
        <path d={box(690, 520, 92, 180, 3, 6)} fill={K.ink} stroke={K.paper} strokeWidth={8} /><path d={box(690, 560, 92, 36, 2, 7)} fill={K.red} /><Cut d={Array.from({length: 5}, (_, i) => cut(740 - i * 60 - u * 14, 500 - i * 12, 660 - i * 64 - u * 14, 470 - i * 14, 26, 8)).join('')} />
      </g>
      <I d={box(0, 1120, 1080, 400, 6, 4)} /><Cut d={chatter(360, 1140, 660, 60, 40, 5, 90, 0, 6)} />
      <path d={rough([[60, 1290], [250, 1290], [470, 1000], [520, 1000], [330, 1420], [60, 1420]], 3, 7)} fill={K.paper} />
      <I d={box(0, 1326, 1080, 120, 4, 9)} /><Cut d={chatter(70, 1340, 900, 50, 40, 2, 80, 0, 5)} />
      {Array.from({length: 7}, (_, i) => { const v = ((i / 7 + u * 0.17) % 1), x = v < 0.45 ? lerp(520, 270, v / 0.45) : lerp(270, -60, (v - 0.45) / 0.55), y = v < 0.45 ? lerp(1010, 1322, v / 0.45) : 1322; return <g key={i} transform={`translate(${x} ${y}) scale(${v < 0.45 ? lerp(0.62, 0.95, v / 0.45) : 0.95})`}><Porter p={u * 6 + i * 1.7} /></g>; })}
    </g>
  );
};

// ---- 6. the contract and the stamp ----
const Corvee: React.FC<{t: number}> = ({t}) => {
  const hits = [0.33, 0.43, 0.53].map((k) => at('corvee', k)), big = at('corvee', 0.82);
  const down = (h: number) => (t < h ? prog(t, h - 0.2, h, easeIn) : 1 - prog(t, h + 0.08, h + 0.34, easeInOut));
  const n = hits.filter((h) => t >= h).length, last = t > big - 0.5, k = last ? prog(t, big - 0.22, big, easeIn) - prog(t, big + 0.12, big + 0.5, easeInOut) : Math.max(...hits.map(down));
  const jolt = [...hits, big].some((h) => t >= h && t < h + 0.09) ? 12 : 0, spot: Pt[] = [[360, 1060], [560, 1130], [410, 1230]];
  const [sx, sy] = last ? [540, 940] : spot[Math.min(2, n && k > 0 && t < hits[n - 1] + 0.3 ? n - 1 : n)];
  return (
    <g transform={`translate(0 ${jolt})`}>
      <path d={GRAIN} fill="none" stroke={K.leaf} strokeWidth={5} opacity={0.5} />
      <g transform="rotate(-2.5 540 950)">
        <path d={rough([[190, 480], [890, 480], [890, 1350], [190, 1350]], 5, 4)} fill={K.paper} />
        <Word x={540} y={610} size={110}>عقد عمل</Word><I d={cut(250, 650, 830, 650, 7)} />
        <I d={Array.from({length: 7}, (_, i) => Array.from({length: 5}, (_, j) => cut(820 - j * 116, 716 + i * 48, 820 - j * 116 - 60 - rand(i * 9 + j) * 44, 716 + i * 48, 7)).join('')).join('')} o={0.8} />
        <I d={cut(270, 1290, 570, 1290, 4)} /><Word x={740} y={1300} size={56}>التوقيع</Word>
        {spot.slice(0, n).map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${-14 + i * 13})`}><circle r={76} fill={K.ink} /><circle r={62} fill="none" stroke={K.paper} strokeWidth={5} /><Word x={0} y={20} size={66} c={K.paper}>ختم</Word></g>)}
      </g>
      {t >= big && <g transform="translate(540 940) rotate(-7)"><path d={box(-370, -190, 740, 380, 6, 3)} fill={K.red} /><path d={box(-342, -162, 684, 324, 4, 5)} fill="none" stroke={K.paper} strokeWidth={8} /><Word x={0} y={40} size={170} c={K.paper}>سخرة</Word><Word x={0} y={132} size={100} c={K.paper}>1918</Word></g>}
      {k > 0.01 && (
        <g transform={`translate(${sx} ${sy - (1 - k) * 760}) scale(${last ? 2.6 : 1.15})`}>
          <path d="M-24 -56 L-34 -210 Q-46 -262 0 -270 Q46 -262 34 -210 L24 -56Z" fill={K.leaf} stroke={K.ink} strokeWidth={9} /><path d={box(-96, -66, 192, 76, 2, 4)} fill={K.leaf} stroke={K.ink} strokeWidth={9} /><I d={cut(-70, -40, 60, -40, 4) + cut(-60, -20, 76, -20, 4) + cut(-10, -230, -14, -80, 4)} />
        </g>
      )}
    </g>
  );
};

// ---- 7. windows ----
const HOUSES: [number, number, number, number][] = [[60, 900, 190, 260], [230, 830, 170, 330], [390, 920, 210, 240], [590, 800, 180, 360], [760, 890, 270, 270], [60, 1080, 250, 340], [300, 1130, 230, 290], [520, 1050, 220, 370], [730, 1120, 300, 300]];
const WIN = HOUSES.flatMap(([x, y, w], h) => Array.from({length: w > 200 ? 2 : 1}, (_, i) => ({x: x + w * (w > 200 ? 0.3 + i * 0.42 : 0.5), y: y + 78, o: rand(h * 3 + i * 7 + 2)}))).sort((a, b) => a.o - b.o);
const NIGHT = chatter(70, 440, 900, 360, 90, 5, 46, 0, 3);
const Villages: React.FC<{t: number}> = ({t}) => (
  <g>
    <Cut d={NIGHT} o={0.55} /><path d="M790 520 A92 92 0 1 0 850 668 A74 74 0 1 1 790 520Z" fill={K.paper} />
    <Cut d={PALM(480, 860, 1.7) + PALM(985, 900, 1.5)} />
    {HOUSES.map(([x, y, w, h], i) => (
      <g key={i}><path d={box(x, y, w, h + 200, 4, i + 2)} fill={i < 5 ? K.leaf : K.ink} stroke={K.paper} strokeWidth={6} />{i >= 5 ? <Cut d={chatter(x + 14, y + 130, w - 70, h - 150, 16, i, 50, 0, 3.5)} /> : <I d={chatter(x + 14, y + 20, w - 70, 200, 14, i, 50, 0, 3.5)} />}</g>
    ))}
    {WIN.map(({x, y}, i) => {
      const k = sp(t * FPS, lerp(L.villages.start + 0.3, L.villages.end - 0.35, Math.pow(i / WIN.length, 0.8)), {damping: 11, stiffness: 220}, FPS);
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          {k > 0.02 && <Cut d={rays(0, 0, 44, 44 + 62 * k, 14, 5, i)} />}
          <path d="M-24 40 V-14 Q-24 -40 0 -42 Q24 -40 24 -14 V40Z" fill={k > 0.4 ? K.red : K.ink} stroke={K.paper} strokeWidth={6} />{k > 0.4 && <Cut d={cut(0, -36, 0, 38, 2.6) + cut(-22, 2, 22, 2, 2.6)} />}
        </g>
      );
    })}
  </g>
);

// ---- 8. exile, then the country rises ----
const SEA = Array.from({length: 12}, (_, i) => Array.from({length: 7}, (_, j) => cut(40 + j * 150 + (i % 2) * 70, 1040 + i * 31, 150 + j * 150 + (i % 2) * 70, 1040 + i * 31, 7, 9)).join('')).join('');
const Revolt: React.FC<{t: number}> = ({t}) => {
  const m = at('revolt', 0.7), u = steps(t);
  if (t < m) {
    const k = prog(t, at('revolt', 0.05), m, easeInOut), mal = sp(t * FPS, at('revolt', 0.52), {damping: 12, stiffness: 220}, FPS);
    return (
      <g>
        <rect x={0} y={380} width={W} height={640} fill={K.paper} /><I d={Array.from({length: 9}, (_, i) => cut(80, 480 + i * 26, 1000, 484 + i * 26, 4.4 - i * 0.35, 6)).join('')} />
        <path d="M70 1024 Q110 930 200 916 L236 860 L300 866 L320 920 Q420 940 452 1024Z" fill={K.leaf} stroke={K.ink} strokeWidth={9} /><I d={chatter(120, 950, 250, 60, 16, 4, 50, 0, 4) + box(246, 800, 40, 66, 1, 3)} />
        <g opacity={clamp01(mal * 2)}><path d={box(130, 630, 290, 118, 3, 5)} fill={K.ink} /><Word x={275} y={716} size={92} c={K.paper}>مالطة</Word><I d="M258 748 L292 748 L275 786Z" /></g>
        <g transform={`translate(${lerp(990, 610, k)} ${1020 + Math.sin(u * 3) * 6}) rotate(${Math.sin(u * 2.4) * 2})`}>
          <path d="M-190 -60 H190 L150 50 H-140Z" fill={K.ink} stroke={K.paper} strokeWidth={6} /><path d={box(-90, -130, 190, 70, 2, 3)} fill={K.paper} stroke={K.ink} strokeWidth={8} /><path d={box(-10, -230, 54, 100, 2, 4)} fill={K.ink} /><Cut d={cut(-160, -34, 165, -34, 5)} /><I d={Array.from({length: 6}, (_, i) => cut(30 + i * 46, -250 - i * 14, 100 + i * 50, -262 - i * 16, 24, 6)).join('')} o={0.85} />
          <g transform="translate(-60 -138) scale(0.36)"><Protester seed={11} up={0} /></g>
        </g>
        <Cut d={SEA} /><path d={INNER} fill="none" stroke={K.ink} strokeWidth={44} />
      </g>
    );
  }
  const beat = (t - m) / 0.29, rows = [[700, 0.62, 9], [820, 0.74, 8], [955, 0.9, 7], [1110, 1.08, 6], [1290, 1.3, 5]];
  return (
    <g>
      <Cut d={rays(540, 900, 180, 760, 60, 9, 4, Math.PI, Math.PI * 2)} />
      <g transform={`translate(560 ${lerp(760, 610, prog(t, m + 0.6, m + 1.1, easeOut))}) rotate(${Math.sin(u * 5) * 4})`}><rect x={-206} y={-100} width={15} height={560} fill={K.paper} /><path d={`M-190 -118 Q-60 ${-150 + Math.sin(u * 6) * 14} 40 -112 T230 -120 V108 Q130 ${130 + Math.sin(u * 6) * 14} 30 104 T-190 110Z`} fill={K.red} stroke={K.paper} strokeWidth={7} /><g transform="scale(0.98)"><Emblem /></g></g>
      {rows.map(([y, s, n], r) => {
        const k = clamp01((beat - r * 0.75) * 3.4);
        return k <= 0 ? null : Array.from({length: n + 1}, (_, i) => (
          <g key={`${r}${i}`} transform={`translate(${60 + ((i + (r % 2) * 0.5) * 960) / n} ${y + (1 - k) * 60 + (Math.floor(beat + i) % 2 ? -7 * s : 0)}) scale(${s})`}><Protester seed={r * 13 + i * 2.7} up={Math.floor(beat + i + r) % 2} /></g>
        ));
      })}
    </g>
  );
};

// ---- 9. they would not leave ----
const DAWN = rays(540, 860, 60, 900, 70, 10, 8, Math.PI, Math.PI * 2);
const Women: React.FC<{t: number}> = ({t}) => {
  const come = prog(t, L.women.start, at('women', 0.5), easeOut), push = prog(t, at('women', 0.52), at('women', 0.7), easeInOut);
  return (
    <g>
      <Cut d={DAWN} />
      {[[90, 730, 0.72], [260, 700, 0.72], [450, 690, 0.72], [640, 690, 0.72], [820, 700, 0.72], [990, 730, 0.72]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + (1 - prog(come, i * 0.05, 0.6)) * 500}) scale(${s})`}><Lady /></g>)}
      {[[180, 850, 1.05], [420, 830, 1.05], [660, 830, 1.05], [900, 850, 1.05]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + (1 - prog(come, 0.3 + i * 0.08, 1)) * 600}) scale(${s})`}><Lady /></g>)}
      {[70, 300, 540, 780, 1010].map((x, i) => <g key={i} transform={`translate(${x} ${lerp(1480, 1220, push) + (i % 2) * 16}) scale(0.94)`}><Soldier /></g>)}
    </g>
  );
};

// ---- 10. independence with a piece missing ----
const Partial_: React.FC<{t: number}> = ({t}) => {
  const c = 3, r = 3, w = 280, h = 216, x0 = 130, y0 = 540, hole = 7;
  const pop = sp(t * FPS, at('partial', 0.7), {damping: 12, stiffness: 170}, FPS), u = steps(t);
  return (
    <g>
      <I d={box(76, 470, 26, 940, 2, 3)} /><circle cx={89} cy={468} r={24} fill={K.ink} /><I d={Array.from({length: 8}, (_, i) => cut(100 + i * 110, 1290 + (i % 3) * 26, 210 + i * 110, 1292 + (i % 3) * 26, 5)).join('')} />
      {Array.from({length: c * r}, (_, i) => {
        if (i === hole) return null;
        const k = sp(t * FPS, L.partial.start + 0.25 + (i > hole ? i - 1 : i) * 0.26, {damping: 14, stiffness: 300, mass: 0.6}, FPS), x = x0 + (i % c) * w, y = y0 + Math.floor(i / c) * h;
        return k <= 0 ? null : (
          <g key={i} transform={`translate(${x + w / 2} ${y + h / 2 + Math.sin(u * 2.4 + (i % c)) * 7}) scale(${lerp(1.25, 1, k)}) translate(${-x - w / 2} ${-y - h / 2})`} opacity={clamp01(k * 3)}>
            <clipPath id={`p${i}`}><path d={box(x + 3, y + 3, w - 6, h - 6, 3, i)} /></clipPath>
            <g clipPath={`url(#p${i})`}><rect x={x} y={y} width={w} height={h} fill={K.ink} /><Cut d={chatter(x, y, w, h, 12, i * 5, 70, 0, 2.6)} o={0.55} /><g transform="translate(550 790) scale(2.5)"><Emblem /></g></g>
          </g>
        );
      })}
      <path d={box(x0 + w + 6, y0 + 2 * h + 6, w - 12, h - 12, 3, 9)} fill="none" stroke={K.red} strokeWidth={9} strokeDasharray="26 18" opacity={band(t, at('partial', 0.5), at('partial', 0.58))} />
      <clipPath id="gap"><rect x={x0 + w + 4} y={y0 + 2 * h - 130} width={w - 8} height={h + 124} /></clipPath>
      <g clipPath="url(#gap)"><g transform={`translate(${x0 + w * 1.5} ${y0 + 2 * h + 118 + (1 - pop) * 300})`}><Soldier /></g></g>
      <g transform="translate(560 1320)"><path d={box(-190, -56, 380, 118, 3, 5)} fill={K.paper} stroke={K.ink} strokeWidth={8} /><Word x={0} y={36} size={100}>1922</Word></g>
    </g>
  );
};

// ---- 11. the man at the start ----
const HALO2 = rays(540, 790, 330, 760, 60, 11, 5);
const Name: React.FC<{t: number}> = ({t}) => {
  const one = at('name', 0.3), q = sp(t * FPS, at('name', 0.42), {damping: 14, stiffness: 200}, FPS), blink = Math.floor(t * 2.2) % 2 === 0;
  return (
    <g>
      {t < one ? (
        <g>{Array.from({length: 20}, (_, i) => <g key={i} transform={`translate(${156 + (i % 4) * 256} ${520 + Math.floor(i / 4) * 215}) scale(0.62)`}><Man /></g>)}
          <g transform={`translate(540 910) scale(${lerp(0.9, 1, prog(t, L.name.start, L.name.start + 0.4, easeOut))})`}><path d={box(-330, -100, 660, 190, 4, 3)} fill={K.paper} stroke={K.ink} strokeWidth={9} /><Word x={0} y={42} size={150}>1919</Word></g></g>
      ) : (
        <g>
          <Cut d={HALO2} /><g transform={`translate(540 ${880}) scale(${lerp(2.7, 2.85, prog(t, one, L.name.end + 2, (x) => x))})`}><Man /></g>
          {q > 0 && <g transform={`translate(540 ${1290 + (1 - q) * 160})`}><path d={box(-400, -80, 800, 160, 4, 6)} fill={K.paper} stroke={K.ink} strokeWidth={9} /><Word x={270} y={32} size={92}>الاسم:</Word><I d={cut(-350, 40, 150, 40, 5)} />{blink && <rect x={130} y={-46} width={9} height={78} fill={K.red} />}</g>}
        </g>
      )}
    </g>
  );
};

type T = [string, string, string, number, number, number?];
const TITLES: T[] = [
  ['hook', 'نصف مليون', 'Half a Million', -1, 1.04, 164],
  ['throne', 'الحماية البريطانية', 'British Protectorate', 0.03, 1, 140],
  ['promise', 'وعدٌ لم يُنفَّذ', 'A Broken Promise', 0.03, 1, 150],
  ['corps', 'فيلق العمال المصري', 'Egyptian Labour Corps', 0.02, 1, 132],
  ['sinai', 'سيناء', 'Sinai', 0.03, 1, 160],
  ['corvee', 'العودة للسخرة', 'Corvée', 0.03, 1, 160],
  ['villages', 'الغضب يكبر', 'Rising Anger', 0.03, 1, 160],
  ['revolt', 'ثورة 1919', 'The 1919 Revolution', 0.03, 1, 156],
  ['women', 'مظاهرة النساء، 16 مارس', "Women's March", 0.03, 1, 112],
  ['partial', 'استقلالٌ ناقص', 'Partial Independence', 0.03, 1, 150],
  ['name', 'ما اسمه؟', 'What Was His Name?', 0.31, 2, 160],
];
const ORDER = tl.lines.slice(1).map((l) => l.id);
const SCENES: Record<string, [React.FC<{t: number}>, boolean?]> = {
  throne: [Throne], promise: [Promise_], corps: [Corps], sinai: [Sinai], corvee: [Corvee], villages: [Villages],
  revolt: [Revolt], women: [Women], partial: [Partial_, true], name: [Name],
};

export const NotTheirWar: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts('400 80px Rakkas');
  const mask = `url(${staticFile(`tarboush/lino${Math.floor(f / 5) % 3}.png`)})`;
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <Img src={staticFile('tarboush/washi.png')} style={{position: 'absolute', width: W, height: H}} />
      {[0, 1, 2].map((i) => <Img key={i} src={staticFile(`tarboush/lino${i}.png`)} style={{position: 'absolute', width: 1, height: 1, opacity: 0.01}} />)}
      <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask, maskSize: '1080px 1920px'}}>
        <svg viewBox={`0 0 ${W} ${H}`}>
          <Print t={t} a={-1} b={tl.ident.start + 0.6}><Hook t={t} /></Print>
          {ORDER.map((id, i) => {
            const [S, light] = SCENES[id], a = i ? L[id].start - 0.12 : tl.ident.start + 0.6, b = i < ORDER.length - 1 ? L[ORDER[i + 1]].start - 0.12 : tl.duration + 1;
            const split = id === 'corps' ? at(id, 0.52) : id === 'sinai' ? at(id, 0.64) : id === 'revolt' ? at(id, 0.7) : 0;
            return split
              ? <React.Fragment key={id}><Print t={t} a={a} b={split}><S t={t} /></Print><Print t={t} a={split} b={b} light={id === 'corps'}><S t={t} /></Print></React.Fragment>
              : <Print key={id} t={t} a={a} b={b} light={light}><S t={t} /></Print>;
          })}
        </svg>
        {TITLES.map(([id, ar, en, a, b, size]) => (
          <Title key={id} t={t} a={at(id, a)} b={id === 'name' ? tl.duration + 2 : at(id, b)} ar={ar} en={en} y={130} size={size} color={K.ink} shade="none" enColor={K.ink} font={WOOD} weight={400} />
        ))}
      </AbsoluteFill>
      <Captions t={t} lines={tl.lines} y={1462} plate={K.ink} ink={K.paper} hot="#F2C14E" />
      {t > L.name.end + 0.3 && <div style={{position: 'absolute', left: 0, right: 0, top: 1462, textAlign: 'center', fontFamily: WOOD, color: K.ink, fontSize: 96, lineHeight: 1.15, opacity: prog(t, L.name.end + 0.3, L.name.end + 0.7)}}>زمن الطربوش<div style={{fontFamily: SF.display, fontSize: 46, color: K.red}}>@mishirytv</div></div>}
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={f} opacity={0.2} />
    </AbsoluteFill>
  );
};
