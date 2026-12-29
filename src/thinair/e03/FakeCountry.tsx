import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import tl from '../../../thinair/e03.json';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, SeasonGrain, SF, useSeasonFonts} from '../../tarboush/kit';
import {Ident} from '../kit';
import {AR, Bill, Book, Bush, Chart, Coin, Country, Crown, D, Defs, E, EN, G, House, ik, Man, P2, Palace, Palm, Pier, Ribbon, Sack, Ship, Stamp, T, Trunk, V, Waves, wipe} from './art';
import '@fontsource/aref-ruqaa/arabic-700.css';
import '@fontsource/aref-ruqaa/latin-700.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';

export const E03 = tl;
const FPS = tl.fps, W = 1080, H = 1920, L = tl.lines, IDS = [...new Set(L.map((l) => l.scene))];
const S0 = (s: string) => L.find((l) => l.scene === s)!.start;
const S1 = (s: string) => L.filter((l) => l.scene === s).slice(-1)[0].end;
const up = (t: number, a: number) => sp(t * FPS, a, {damping: 11, stiffness: 200, mass: 0.7}, FPS);
const say = (t: number, i: number) => (t > L[i].start && t < L[i].end ? Math.sin(t * 19) * 0.6 + Math.sin(t * 31) * 0.4 : 0);
const blink = (t: number, s = 0) => clamp01(1 - Math.abs(((t + s) % 2.7) - 0.1) / 0.08);
const lin = (x: number) => x;
type S = React.FC<{t: number}>;

/** Cut times: the camera leaves for scene i here. */
const IN = IDS.map((s, i) => (i === 0 ? -9 : i === 1 ? tl.ident.start + 0.7 : (S0(s) + S1(IDS[i - 1])) / 2 - 0.05));
const RUB1: P2 = [L[2].start - 0.1, L[2].end + 0.15], RUB2: P2 = [L[14].start + 0.25, L[15].start + 0.35];

const Family: React.FC<{t: number; mood: 'smile' | 'o' | 'sad' | 'flat'; walk?: number; look?: number; bills?: boolean; bare?: boolean}> = ({t, mood, walk = 0, look = -1, bare}) => (
  <g>
    <G x={150} s={0.92}><Man who="wife" mood={mood} look={look} blink={blink(t, 1)} l={[-100, -240]} r={[96, -230]} tilt={walk ? Math.sin(walk) * 2 : 0} /></G>
    <G x={-130}><Man who="man" mood={mood} look={look} blink={blink(t)} walk={walk} l={[-120, bare ? -200 : -190]} r={[110, -210]} tilt={walk ? Math.sin(walk + 1) * 2 : 0} /></G>
    <G x={16} y={20} s={0.62}><Man who="kid" mood={mood} look={look} blink={blink(t, 2)} walk={walk * 1.3} l={[-104, -300]} r={[104, -300]} /></G>
  </g>
);

const Hook: S = ({t}) => {
  const go = prog(t, -0.6, L[2].start - 0.1, lin), stop = t > L[2].start + 0.15, w = stop ? 0 : t * 8, q = up(t, L[2].start + 0.5);
  return (
    <g>
      <G x={lerp(860, 660, go)} y={1470} s={0.66}><Family t={t} mood={stop ? 'o' : 'smile'} walk={w} look={stop ? 0 : -1} /><G x={-280} y={stop ? 4 : -46} r={stop ? 0 : Math.sin(w) * 5}><Trunk /></G></G>
      <T x={470} y={900} size={430 * clamp01(q)} c={V.wax} halo={V.land}>؟</T>
    </g>
  );
};
const London: S = ({t}) => {
  const a = IN[1], k = prog(t, a, a + 1.6, lin), m = up(t, L[3].start + 0.1), cr = L[5].start + 0.25, c = up(t, cr), out = prog(t, L[6].start - 0.2, L[6].start + 0.3, easeIn);
  return (
    <g opacity={1 - out}>
      <g transform="translate(0 60)"><D d="M60 1080 V900 H150 V840 L176 790 L202 840 V1080 M830 1080 V880 H900 V820 H960 V1080 M900 820 L930 720 L960 820" k={k * 1.6} fill={V.land} />
        <D d="M330 1080 V860 H750 V1080" k={k * 1.5} fill={V.white} /><D d="M400 860 V740 H680 V860" k={clamp01(k * 1.8 - 0.2)} fill={V.white} /><D d="M400 740 Q404 560 540 540 Q676 560 680 740Z" k={clamp01(k * 1.8 - 0.4)} fill={V.blue} /><D d="M508 540 V470 H572 V540 M516 470 Q540 420 564 470 M540 440 V390 M524 408 H556" k={clamp01(k * 2 - 0.9)} fill={V.ochre} />
        {k > 0.6 && <g opacity={prog(t, a + 1, a + 1.5)}><path d="M600 550 Q676 590 680 740 H620 Q640 620 600 550Z M690 860 H750 V1080 H690Z" fill="url(#h1)" opacity={0.5} />{[430, 478, 526, 574, 622, 660].map((x) => <path key={x} d={`M${x} 760 V850`} {...ik} strokeWidth={6} />)}{[370, 440, 510, 580, 650, 710].map((x) => <path key={x} d={`M${x - 12} 1070 V960 q12 -22 24 0 V1070Z`} fill={V.ink} opacity={0.8} />)}</g>}
        <g opacity={k}><Waves y={1120} t={t} n={7} sp={0.6} /></g></g>
      <G x={540} y={1400 + (1 - clamp01(m)) * 700} s={1.12}><Man who="mac" mood={c > 0.2 ? 'sly' : 'smile'} look={c > 0.2 ? 0 : 0.6} talk={say(t, 4) || say(t, 5)} blink={blink(t)} l={[-150, -250]} r={c > 0.2 ? [64, -300] : [160, -330 + Math.sin(t * 7) * 16]} tilt={Math.sin(t * 2) * 1.4} />
        {t > cr - 0.45 && <g transform={`translate(0 ${lerp(-1000, -668, prog(t, cr - 0.45, cr, easeIn))}) rotate(${Math.sin((t - cr) * 16) * 9 * Math.exp(-Math.max(0, t - cr) * 4)}) scale(0.92)`}><Crown /></g>}</G>
      <Ribbon x={540} y={1310} k={m > 0.5 && c <= 0 ? up(t, L[3].start + 0.6) : 0} w={620} ar="جريجور ماكجريجور" en="Gregor MacGregor" size={64} />
      <Ribbon x={540} y={1310} k={c} w={560} ar="أمير بويايس" en="Cazique of Poyais" size={70} c="#F3D9A0" />
    </g>
  );
};
const Sell: S = ({t}) => {
  const b = L[7].start, m = L[8].start, g = L[9].start, open = prog(t, b + 0.35, b + 0.95, easeInOut), aside = prog(t, g - 0.35, g + 0.1, easeInOut), tag = up(t, g + 0.75);
  const plots: P2[] = [[300, 640], [560, 640], [820, 640], [170, 860], [430, 860], [690, 860], [950, 860], [300, 1080], [560, 1080]];
  return (
    <g>
      {aside > 0 && <g opacity={aside}><path d="M60 530 H1040 M60 750 H1060 M60 970 H1060 M100 1190 H960 M180 480 V1220 M430 480 V1240 M690 480 V1240 M950 480 V1190" fill="none" stroke={V.ink} strokeWidth={6} strokeDasharray="26 16" /></g>}
      {plots.map(([x, y], i) => { const k = up(t, g + 0.1 + i * 0.15); return <G key={i} x={x} y={y + 50} k={k}><path d="M0 0 V-150" {...ik} strokeWidth={9} /><path d={`M4 -150 H${136 + Math.sin(t * 5 + i) * 5} L112 -112 L${136 + Math.sin(t * 5 + i) * 5} -74 H4Z`} fill={V.wax} {...ik} /><T x={58} y={-96} size={46} c={V.white}>مُباع</T></G>; })}
      <G x={lerp(620, 290, aside)} y={lerp(700, 470, aside)} s={lerp(1.35, 0.5, aside)} k={up(t, b - 0.05)} r={-4}><Book open={open} t={t} /></G>
      {t > m - 0.1 && Array.from({length: 9}, (_, i) => { const u = prog(t, m - 0.05 + i * 0.09, m + 0.4 + i * 0.09, easeOut); return u > 0 && <G key={i} x={lerp(lerp(1300, 380 + (i - 4) * 46, u), 770 + (i - 4) * 14, aside)} y={lerp(lerp(700, 1140 + Math.abs(i - 4) * 12, u), 470 + Math.abs(i - 4) * 4, aside)} r={(i - 4) * 7 + (1 - u) * 80} s={lerp(1.05, 0.5, aside)}><Bill /></G>; })}
      <G x={830} y={1420} s={0.96} k={1}><Man who="mac" mood={aside > 0.5 ? 'smile' : 'sly'} look={-0.9} talk={say(t, 7) || say(t, 8) || say(t, 9)} blink={blink(t)} l={aside > 0 ? [-170, -330 + Math.abs(Math.sin((t - g) * 10)) * -60] : [-160, -380 + Math.sin(t * 6) * 12]} r={[110, -210]} /></G>
      <Ribbon x={400} y={1330} k={tag} w={600} ar="100 فدّان = 11£" en="100 acres for £11" size={74} />
    </g>
  );
};
const Loan: S = ({t}) => {
  const a = L[10].start, n = L[11].start, u = prog(t, a - 0.3, a + 0.6, easeInOut), num = Math.round(prog(t, n - 0.05, n + 1.0, easeOut) * 200) * 1000, st = up(t, n + 1.15), rain = t > n - 0.1;
  return (
    <g>
      <g transform={`translate(540 ${430})`}>
        <path d={`M-400 0 H400 V${620 * u} H-400Z`} fill={V.white} {...ik} strokeWidth={6} /><g clipPath="url(#bond)"><clipPath id="bond"><rect x={-400} y={0} width={800} height={620 * u} /></clipPath>
          <rect x={-372} y={26} width={744} height={566} fill="none" stroke={V.blue} strokeWidth={6} /><rect x={-358} y={40} width={716} height={538} fill="none" stroke={V.ink} strokeWidth={2.5} />
          <G x={0} y={118} s={0.56}><Crown /></G><T x={0} y={206} size={84}>قرضُ دولة بويايس</T><E x={0} y={256} size={46} c={V.soft}>State of Poyais Loan, London 1822</E><path d="M-320 282 H320" {...ik} strokeWidth={4} />
          {num > 0 ? <text y={428} textAnchor="middle" fontFamily={EN} fontSize={176} fill={V.wax}>{`£${num.toLocaleString('en-US')}`}</text> : <path d="M-310 330 H310 M-310 370 H310 M-310 410 H120" stroke={V.soft} strokeWidth={7} strokeDasharray="60 12 90 14" />}
          <path d="M60 500 q34 -60 60 -8 t50 -16 t60 6 t70 -14" fill="none" stroke={V.blue} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${wipe(t, a + 0.9, 0.9)} 2`} /></g>
        <path d={`M-430 -22 H430 V22 H-430Z M-420 ${620 * u - 16} H420 V${620 * u + 24} H-420Z`} fill="#C9A66B" {...ik} /><path d={`M-420 ${620 * u + 4} H420 V${620 * u + 24} H-420Z M-430 2 H430 V22 H-430Z`} fill="url(#h1)" opacity={0.4} />
      </g>
      <Stamp x={260} y={560} k={st} w={250} size={74} r={-12}>مقبول!</Stamp>
      {[-1, 1].map((q) => <G key={q} x={540 + q * 350} y={1450} s={0.66}><Man who="banker" mood={rain ? 'smile' : 'flat'} look={-q * 0.8} blink={blink(t, q)} l={q > 0 ? [-190, -400] : [-110, -210]} r={q < 0 ? [190, -400] : [110, -210]}><g transform={`translate(${-q * 200} ${-440}) scale(0.62)`}><Sack /></g></Man></G>)}
      <G x={540} y={1470} s={0.72}><Man who="mac" mood={rain ? 'smile' : 'sly'} look={0} talk={say(t, 10)} blink={blink(t)} l={rain ? [-70, -330] : [-120, -210]} r={rain ? [70, -330] : [120, -210]}>{rain && <G x={0} y={-300} k={up(t, n - 0.15)}><path d="M-90 -70 H90 L70 60 Q0 84 -70 60Z" fill="#8E6B45" {...ik} /><path d="M-90 -70 H90" stroke={V.ochre} strokeWidth={16} /></G>}</Man></G>
      {rain && Array.from({length: 22}, (_, i) => { const s = n - 0.05 + i * 0.085, u2 = (t - s) / 0.55; return u2 > 0 && u2 < 1 && <G key={i} x={540 + (rand(i) - 0.5) * 420 * (1 - u2)} y={lerp(960, 1220, u2 * u2)} s={0.85} r={t * 400 + i * 50}><Coin /></G>; })}
    </g>
  );
};
const Ships: S = ({t}) => {
  const a = IN[4], g = L[13].start, x1 = lerp(1500, 560, prog(t, a + 0.1, a + 2.0, easeOut)), x2 = lerp(1900, 800, prog(t, a + 0.7, a + 2.6, easeOut)), z = up(t, g - 0.1), n = Math.round(prog(t, L[12].start, L[12].start + 1.3, easeOut) * 250), hump = Math.sin(t * 2.4);
  return (
    <g>
      <g transform={`translate(${t * 14 - 520} 0)`}>{[0, 1, 2].map((i) => <path key={i} d={`M${250 - i * 118} 640 q46 ${-120 - hump * 30 + i * 22} 92 0`} fill={V.sage} {...ik} strokeWidth={6} />)}<path d={`M350 640 Q350 ${500 - hump * 20} 420 ${486 - hump * 20} q56 0 60 34 q-30 22 -72 12 Q400 580 408 640Z`} fill={V.sage} {...ik} strokeWidth={6} /><circle cx={426} cy={506 - hump * 20} r={8} fill={V.ink} /><path d="M-60 652 H520" stroke={V.ink} strokeWidth={5} strokeDasharray="60 22" /></g>
      <g transform={`translate(${x2} ${970 + Math.sin(t * 1.9 + 1) * 10}) rotate(${Math.sin(t * 1.5 + 1) * 2.5}) scale(-0.8 0.8)`}><Ship t={t} seed={2} c="#F0E0B4" /></g>
      <Waves y={1010} t={t} n={3} />
      <g transform={`translate(${x1 - 140} ${1230 + Math.sin(t * 1.7) * 12}) rotate(${Math.sin(t * 1.3) * 3}) scale(-1.02 1.02)`}><Ship t={t} /></g>
      <Waves y={1262} t={t} n={6} sp={1.4} />
      <G x={300} y={520} k={up(t, L[12].start + 0.1) * (1 - clamp01(z))}><path d="M-190 -110 H190 V90 H-190Z" fill={V.white} {...ik} strokeWidth={6} /><T x={0} y={20} size={130} c={V.wax}>{`~${n}`}</T><T x={0} y={74} size={46}>مسافرًا</T></G>
      {z > 0 && <g transform={`translate(560 890) scale(${clamp01(z)})`}><path d="M250 250 L420 430" stroke={V.ink} strokeWidth={66} strokeLinecap="round" /><path d="M250 250 L420 430" stroke="#8B5E34" strokeWidth={50} strokeLinecap="round" /><clipPath id="lens"><circle r={356} /></clipPath><circle r={356} fill={V.paper} /><g clipPath="url(#lens)"><path d="M-400 210 H400 V400 H-400Z" fill="#B08450" {...ik} /><path d="M-400 262 H400 M-400 316 H400" {...ik} strokeWidth={3} />
        <G x={-140} y={440} s={1.06}><Man who="man" mood="smile" look={0.5} blink={blink(t)} l={[-90, -240]} r={[60, -190]}><G x={78} y={-226} r={14 + Math.sin(t * 8) * 4} s={0.42}><Bill /></G><G x={58} y={-240} r={-10} s={0.42}><Bill /></G><path d="M14 -200 H118 V-120 H22Z" fill="#9A7B52" {...ik} strokeWidth={5} /></Man></G>
        <G x={170} y={440} s={0.98}><Man who="wife" mood="smile" look={-0.4} blink={blink(t, 1)} l={[-60, -330]} r={[70, -330]}>{[-1, 0, 1].map((i) => <G key={i} x={i * 30} y={-372 - Math.abs(i) * -8} r={i * 20} s={0.44}><Bill /></G>)}</Man></G></g>
        <circle r={356} fill="none" stroke={V.ink} strokeWidth={40} /><circle r={356} fill="none" stroke={V.ochre} strokeWidth={26} /><path d="M-280 -120 Q-230 -240 -110 -290" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.8} /></g>}
    </g>
  );
};
const Arrive: S = ({t}) => {
  const a = L[14].start, b = L[15].start, d = (L[15].end - b) / 3, j = L[16].start - 0.1, land = prog(t, IN[5] - 0.3, a + 0.3, easeOut), dark = prog(t, j, j + 0.6), items = [<Pier key="p" />, <House key="h" />, <Palace key="k" t={t} />], names = ['ميناء', 'بيوت', 'عاصمة'];
  return (
    <g>
      {items.map((it, i) => { const s = b - 0.15 + i * d, k = up(t, s), x = [860, 540, 220][i]; return k > 0 && <G key={i} x={x} y={640} k={k} o={1 - dark * 0.35}><rect x={-140} y={-190} width={280} height={330} rx={10} fill={V.white} {...ik} strokeWidth={6} /><g opacity={1 - 0.75 * prog(t, s + 0.45, s + 0.7)}><G x={0} y={i === 2 ? 40 : 30} s={i === 2 ? 0.86 : i === 1 ? 1.8 : 1.5}>{it}</G></g><T x={0} y={112} size={58}>{names[i]}</T><D d="M-116 -166 L116 60 M116 -166 L-116 60" k={wipe(t, s + 0.4, 0.3)} c={V.wax} w={18} /></G>; })}
      {Array.from({length: 13}, (_, i) => { const k = up(t, j + (i * 5 % 13) * 0.055), x = -20 + i * 94, back = i % 2; return k > 0 && <G key={i} x={x} y={back ? 1210 : 1330} s={back ? 1.15 : 1.5} k={k}><Palm t={t} seed={i} /></G>; })}
      {Array.from({length: 9}, (_, i) => { const k = up(t, j + 0.15 + (i * 4 % 9) * 0.06); return <G key={`b${i}`} x={30 + i * 130} y={1430} s={1.15} k={k}><Bush seed={i} /></G>; })}
      {dark > 0.6 && [[150, 1290], [900, 1230], [760, 1330]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={prog(t, j + 0.4 + i * 0.15, j + 0.6 + i * 0.15)}>{[-22, 22].map((q) => <g key={q}><ellipse cx={q} rx={17} ry={19 * (1 - blink(t, i))} fill="#F6E27A" {...ik} strokeWidth={4} /><circle cx={q} r={6} fill={V.ink} opacity={blink(t, i) > 0.5 ? 0 : 1} /></g>)}</g>)}
      <G x={lerp(900, 530, land)} y={1430} s={0.86}><Family t={t} mood={t > a + 0.5 ? (dark > 0 ? 'sad' : 'o') : 'smile'} walk={land < 1 ? t * 8 : 0} look={dark > 0 ? Math.sign(Math.sin(t * 3)) * 0.9 : 0} /><G x={-290} y={6}><Trunk /></G></G>
    </g>
  );
};
const Deaths: S = ({t}) => {
  const a = IN[6], b = L[18].start, go = prog(t, a + 0.3, L[17].end + 0.1, easeInOut), n = Math.floor(prog(t, b + 0.35, L[18].end + 0.1, lin) * 17 + 0.001), slip = prog(t, a + 0.1, a + 0.7, easeOut), tag = up(t, L[18].end + 0.05);
  const px = lerp(200, 850, go), py = lerp(810, 960, go) - Math.sin(go * Math.PI) * 170;
  return (
    <g>
      <path d="M200 815 Q470 560 850 965" fill="none" {...ik} strokeWidth={7} strokeDasharray="2 22" />
      <g transform={`translate(${px} ${py - 6 + Math.sin(t * 2) * 4}) scale(0.5)`}><Ship t={t} /></g>
      <g transform={`translate(540 ${lerp(1900, 1240, slip)})`}><rect x={-460} y={-190} width={920} height={400} fill={V.white} {...ik} strokeWidth={6} /><rect x={-442} y={-172} width={884} height={364} fill="none" stroke={V.ink} strokeWidth={2.5} />
        {Array.from({length: 25}, (_, i) => { const r = i < 13 ? 0 : 1, x = 390 - (r ? i - 13 + 0.5 : i) * 65, y = r ? 160 : -10, order = (i * 7) % 25, gone = order < n, u = clamp01(prog(t, b + 0.35, L[18].end + 0.1, lin) * 17 - order); return <g key={i} transform={`translate(${x} ${y}) scale(${order < 17 ? 1 - 0.05 * u : 1})`}><path d="M-20 0 L-24 -76 Q-22 -96 0 -96 Q22 -96 24 -76 L20 0Z M-16 -118 a16 17 0 1 0 32 0 a16 17 0 1 0 -32 0Z" fill={gone ? 'none' : V.blue} stroke={gone ? V.soft : V.ink} strokeWidth={4} strokeDasharray={gone ? '5 8' : undefined} strokeLinejoin="round" opacity={gone ? 0.75 : 1} /></g>; })}</g>
      <Ribbon x={390} y={1035} k={tag} w={500} ar="أكثرُ من النصف" en="More than half died" size={70} />
    </g>
  );
};
const France: S = ({t}) => {
  const a = IN[7], q = L[19].start, r = L[20].start, c = L[21].start, v = L[22].start, run = prog(t, r - 0.1, r + 1.0, lin), court = prog(t, c - 0.35, c + 0.15, easeOut), ok = up(t, v + 0.35), sc = Math.sin(t * 3) * 7 * (ok > 0 ? 0 : 1) + (ok > 0 ? -10 : 0);
  const hx = lerp(150, 560, easeInOut(run)), hy = lerp(620, 1330, easeInOut(run)) - Math.sin(run * Math.PI) * 90;
  return (
    <g>
      {t < c + 0.2 && <g opacity={1 - court}>
        <G x={300} y={760} k={up(t, a + 0.2) * (run > 0 ? 0 : 1)} s={0.95}><g transform={`rotate(${Math.sin(t * 5) * 5})`}><T x={40} y={0} size={420} c={V.wax} halo={V.sea}>؟</T></g></G>
        <path d="M150 640 Q330 640 560 1330" fill="none" {...ik} strokeWidth={8} strokeDasharray="4 24" pathLength={undefined} opacity={run > 0 ? 0.8 : 0} />
        <G x={760} y={1330} s={1}><path d="M-150 0 V-330 H-60 V0 M60 0 V-330 H150 V0" fill={V.white} {...ik} /><path d="M-60 0 V-240 H60 V0Z" fill={V.white} {...ik} /><path d="M-60 -240 L0 -300 L60 -240Z" fill={V.blue} {...ik} /><circle cy={-160} r={36} fill={V.ochre} {...ik} /><path d="M-22 0 V-60 q22 -40 44 0 V0Z M-126 0 V-50 q20 -34 40 0 V0Z M86 0 V-50 q20 -34 40 0 V0Z" fill={V.ink} /><path d="M106 -330 H150 V0 H106Z M-104 -330 H-60 V0 H-104Z" fill="url(#h1)" opacity={0.5} /><T x={0} y={-370} size={88} halo={V.land}>باريس</T></G>
        {run > 0 && <G x={hx} y={hy} s={lerp(0.5, 0.92, run)} r={Math.sin(run * Math.PI) * 12}><Man who="mac" mood={run < 1 ? 'o' : 'sly'} look={1} walk={run < 1 ? t * 16 : 0} l={[-160, -330]} r={[150, -250]}><g transform="translate(180 -200) scale(0.72)"><Sack /></g></Man></G>}
      </g>}
      {court > 0 && <g transform={`translate(0 ${(1 - court) * 1200})`}><path d="M-60 430 H1140 V1440 H-60Z" fill={V.paper} {...ik} /><path d="M-60 430 H1140 V1440 H-60Z" fill="url(#h3)" opacity={0.18} />
        <G x={760} y={1230} s={1.04}><Man who="judge" mood={ok > 0 ? 'flat' : 'flat'} look={-0.8} blink={blink(t, 1)} l={ok > 0 ? [-100, -330] : [-110, -300]} r={[110, -300]} /></G>
        <path d="M480 960 H1080 V1440 H500Z" fill="#8B5E34" {...ik} strokeWidth={6} /><path d="M450 930 H1100 V976 H450Z" fill="#A67843" {...ik} strokeWidth={6} /><path d="M540 1020 H760 V1400 H540Z M810 1020 H1040 V1400 H810Z" fill="url(#h1)" opacity={0.35} stroke={V.ink} strokeWidth={5} />
        <g transform="translate(560 930)"><path d="M0 0 V-260 M-50 0 H50" {...ik} strokeWidth={12} fill="none" /><g transform={`translate(0 -250) rotate(${sc})`}><path d="M-120 0 H120" {...ik} strokeWidth={10} />{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 120} 0) rotate(${-sc})`}><path d="M0 0 L-44 104 M0 0 L44 104" {...ik} strokeWidth={3} /><path d="M-58 104 H58 Q40 146 0 146 Q-40 146 -58 104Z" fill={V.ochre} {...ik} /></g>)}</g></g>
        <G x={250} y={1400} s={0.98}><Man who="mac" mood={ok > 0 ? 'smile' : 'sad'} look={ok > 0 ? 0 : 0.9} blink={blink(t)} l={ok > 0 ? [-150, -600 + Math.sin(t * 9) * 16] : [-60, -270]} r={ok > 0 ? [150, -600 - Math.sin(t * 9) * 16] : [60, -270]} /></G>
        <path d="M30 1180 H440 V1220 H30Z M60 1220 V1440 M150 1220 V1440 M240 1220 V1440 M330 1220 V1440 M410 1220 V1440" fill="#A67843" {...ik} strokeWidth={9} />
        <Stamp x={335} y={610} k={ok} w={540} size={180} r={-7}>براءة!</Stamp></g>}
    </g>
  );
};
const Lens: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 100 V270" stroke={V.ink} strokeWidth={42} strokeLinecap="round" /><path d="M0 100 V270" stroke="#8B5E34" strokeWidth={30} strokeLinecap="round" /><circle r={104} fill="rgba(251,244,223,0.35)" stroke={V.ink} strokeWidth={26} /><circle r={104} fill="none" stroke={V.ochre} strokeWidth={16} /></g>;
const Moral: S = ({t}) => {
  const a = IN[8], b = L[24].start - 0.15, big = prog(t, b, b + 0.7, easeOut), m = big > 0 ? 'smile' : 'sly', cl = Math.sin(t * 14) * 26;
  const near = prog(t, a + 0.3, a + 1.2, easeOut);
  return (
    <g>
      <g transform={`translate(540 ${lerp(860, 760, big)}) scale(${lerp(0.16, 1, big)}) rotate(${lerp(-10, 0, big)})`}>
        <path d="M-480 -300 H480 V330 H-480Z" fill={V.white} {...ik} strokeWidth={lerp(24, 6, big)} />{big > 0.02 && <g><path d="M-456 -276 H456 V306 H-456Z" fill={V.sea} {...ik} strokeWidth={3} /><path d="M-400 -120 Q-300 -230 -120 -190 Q60 -250 220 -180 Q400 -160 390 10 Q400 180 220 220 Q20 280 -180 230 Q-400 210 -400 -120Z" fill={V.rose} {...ik} strokeWidth={7} /><T x={0} y={70} size={250} halo={V.land}>بويايس</T><G x={0} y={-168} s={1.25}><Crown /></G><G x={-270} y={190} s={1.1}><House /></G><G x={260} y={180} s={0.9}><Palace t={t} /></G></g>}
        {big <= 0.02 && <path d="M-300 -120 H300 M-300 0 H300 M-300 120 H60" stroke={V.ink} strokeWidth={34} strokeLinecap="round" />}</g>
      {big < 1 && <g opacity={1 - big}><Lens x={lerp(100, 420, near)} y={lerp(700, 850, near) + Math.sin(t * 5) * 8} r={40} /><Lens x={lerp(980, 662, near)} y={lerp(700, 850, near) + Math.sin(t * 5 + 2) * 8} r={-40} /><T x={540} y={590} size={92} c={V.wax} halo={V.sea}>كذبةٌ صغيرة</T></g>}
      {([['man', 190], ['wife', 540], ['banker', 890]] as ['man' | 'wife' | 'banker', number][]).map(([w, x], i) => <G key={w} x={x} y={1470} s={0.84}><Man who={w} mood={m} look={big > 0 ? 0 : (540 - x) / 350} blink={big > 0 ? 0 : blink(t, i)} l={big > 0 ? [-26 - Math.abs(cl), -330] : [-110, -210]} r={big > 0 ? [26 + Math.abs(cl), -330] : [110, -210]} tilt={big > 0 ? Math.sin(t * 7 + i) * 2 : 0}>{big > 0 && [-28, 28].map((q) => <path key={q} transform={`translate(${q} -512)`} d="M0 10 Q-22 -8 -12 -18 Q-2 -24 0 -12 Q2 -24 12 -18 Q22 -8 0 10Z" fill={V.wax} {...ik} strokeWidth={3} />)}</Man></G>)}
    </g>
  );
};
const Ask: S = ({t}) => {
  const a = L[25].start, d = L[25].end - a, k1 = up(t, a + d * 0.2), k2 = up(t, a + d * 0.45), k3 = up(t, a + d * 0.72), of = prog(t, L[26].start - 0.1, L[26].start + 0.4, easeOut);
  return (
    <g>
      <G x={540} y={1300} s={1.3}><Man who="mac" mood={of > 0 ? 'smile' : 'sly'} look={0} talk={say(t, 25) || say(t, 26)} blink={blink(t)} l={[-190, -230]} r={of > 0 ? [150, lerp(-230, -300, of)] : [190, -230]} tilt={Math.sin(t * 2) * 1.5} /></G>
      <path d="M-40 1130 H1120 V1460 H-40Z" fill="#8B5E34" {...ik} strokeWidth={6} /><path d="M-40 1130 H1120 V1176 H-40Z" fill="#A67843" {...ik} strokeWidth={6} /><path d="M-40 1176 H1120 V1460 H-40Z" fill="url(#h3)" opacity={0.3} />
      <G x={870} y={1070} s={0.82} k={k1} r={4}><Book open={1} t={t} /></G>
      {k2 > 0 && [0, 1, 2, 3].map((i) => <G key={i} x={510 + i * 16} y={1110 - i * 18} r={(i - 1.5) * 7} s={0.82} k={up(t, a + d * 0.45 + i * 0.06)}><Bill /></G>)}
      <G x={190} y={1080} k={k3} r={-7}><path d="M-160 -120 H160 V90 H-160Z" fill={V.sea} {...ik} strokeWidth={6} /><path d="M-110 -40 Q-60 -100 20 -76 Q120 -70 110 10 Q60 70 -30 54 Q-120 50 -110 -40Z" fill={V.rose} {...ik} /><T x={0} y={14} size={64}>بويايس</T><path d="M-176 -130 H-150 V100 H-176Z M150 -130 H176 V100 H150Z" fill="#C9A66B" {...ik} /></G>
      <G x={lerp(700, 640, of)} y={lerp(1040, 975, of)} k={of} r={-6 + Math.sin(t * 2.4) * 2.5} s={1.05}><path d="M-270 -120 H270 V-34 a34 34 0 0 0 0 68 V120 H-270 V34 a34 34 0 0 0 0 -68Z" fill="#F3D9A0" {...ik} strokeWidth={7} /><path d="M-240 -92 H240 M-240 92 H240" stroke={V.wax} strokeWidth={5} strokeDasharray="14 10" /><T x={0} y={-6} size={84}>تذكرة إلى بويايس</T><E x={0} y={64} size={56} c={V.wax}>One way to Poyais</E></G>
    </g>
  );
};

/** Scene, camera centre in chart coordinates, zoom, title. Local scene coordinates equal the screen once the camera settles. */
const SC: [S, number, number, number, string, string, number][] = [
  [Hook, 1040, 3060, 0.74, 'دولةٌ لا وجود لها', 'The Fake Country', 116], [London, 4000, 900, 1, 'لندن، 1822', 'London, 1822', 124], [Sell, 1020, 2960, 0.8, 'دولةٌ للبيع', 'A Country for Sale', 124], [Loan, 3900, 640, 1, 'قرضٌ لدولةٍ وهمية', 'The £200,000 Loan', 116],
  [Ships, 3000, 1300, 0.8, 'الرحلةُ إلى بويايس', 'The Voyage to Poyais', 112], [Arrive, 1040, 2830, 0.86, 'لا شيءَ هنا', 'Nothing There', 124], [Deaths, 330, 2420, 0.6, 'ثمنُ الكذبة', 'The Cost of the Lie', 124], [France, 4560, 1900, 0.9, 'محاكمةٌ في باريس', 'Trial in Paris, 1826', 112],
  [Moral, 2650, 3420, 0.75, 'كلّما كبرت الكذبة', 'The Bigger the Lie', 108], [Ask, 2560, 1200, 0.7, 'هل كنتَ ستسافر؟', 'Would You Have Sailed?', 116],
];
const CX = 540, CY = 880;

export const FakeCountry: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts('700 80px "Aref Ruqaa"');
  const LEAD = 0.34, TRIP = 0.95, cur = IN.reduce((k, s, i) => (t >= s - LEAD ? i : k), 0), k = cur < 2 ? 1 : prog(t, IN[cur] - LEAD, IN[cur] - LEAD + TRIP, easeInOut);
  // leaving London the camera pulls back until both ends of the lie are on screen
  const wide = prog(t, L[6].start - 0.25, L[6].start + 0.75, easeInOut), at = (i: number): [number, number, number] => i === 1 ? [lerp(4000, 2500, wide), lerp(900, 1950, wide), Math.exp(lerp(0, Math.log(0.235), wide))] : i === 4 ? [3000 - (t - IN[4]) * 90, 1300 + (t - IN[4]) * 50, 0.8] : [SC[i][1], SC[i][2], SC[i][3]];
  const A = at(Math.max(0, cur - 1)), B = at(cur), far = Math.hypot(A[0] - B[0], A[1] - B[1]), dip = Math.min(1.3, far / 2200) * Math.sin(k * Math.PI) * (cur === 2 ? 0 : 1);
  const cx = lerp(A[0], B[0], k), cy = lerp(A[1], B[1], k), z = Math.exp(lerp(Math.log(A[2]), Math.log(B[2]), k) - dip) * (1 + 0.012 * Math.sin(t * 0.7)), rot = Math.sin(k * Math.PI) * (cur % 2 ? 3 : -3) + Math.sin(t * 0.5) * 0.35;
  const [, , , , ar, en, size] = SC[cur], a = cur === 0 ? -2 : IN[cur], tk = prog(t, a - 0.2, a + 0.25, easeOut), end = S1('ask') + 0.3;
  const zone = (i: number) => { const Z = SC[i][0], [x, y, s] = i === 1 ? [4000, 900, 1] : at(i); return <g key={i} transform={`translate(${x} ${y}) scale(${1 / s}) translate(${-CX} ${-CY})`}><Z t={t} /></g>; };
  const rub = t < IN[1] ? prog(t, RUB1[0], RUB1[1], lin) : t < IN[4] ? 0 : prog(t, RUB2[0], RUB2[1], lin), born = t < IN[1] ? 1 : prog(t, IN[2] - 0.2, IN[2] + 0.9, lin);
  const route = prog(t, L[6].start, L[6].start + 1.0, easeInOut), pin = up(t, L[6].start + 0.85), showRoute = cur === 1 && wide > 0;
  return (
    <AbsoluteFill style={{background: V.sea}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        <Defs />
        <g transform={`translate(${CX} ${CY}) rotate(${rot}) scale(${z}) translate(${-cx} ${-cy})`}>
          <Chart t={t} /><Country t={t} k={born} rub={rub} />
          {showRoute && <g><D d="M3900 1100 Q2900 2500 1700 2560" k={route} c={V.wax} w={26} /><G x={3960} y={930} s={4.2}><path d="M0 0 Q-34 -46 -34 -70 a34 34 0 1 1 68 0 Q34 -46 0 0Z" fill={V.wax} {...ik} /><T x={0} y={56} size={56} halo={V.land}>لندن</T></G><G x={1120} y={2900} s={4.2} k={pin}><path d="M0 0 Q-34 -46 -34 -70 a34 34 0 1 1 68 0 Q34 -46 0 0Z" fill={V.wax} {...ik} /><T x={40} y={66} size={72} c={V.wax} halo={V.land}>بويايس؟</T></G></g>}
          {k < 1 && zone(cur - 1)}{zone(cur)}
        </g>
        {/* folds in the sheet */}
        <path d="M0 640 H1080 M0 1280 H1080 M540 0 V1920" stroke="#fff" strokeWidth={5} opacity={0.22} /><path d="M0 646 H1080 M0 1286 H1080 M546 0 V1920" stroke={V.ink} strokeWidth={5} opacity={0.1} />
        <g><path d="M96 96 H984 V318 H96Z" fill={V.white} {...ik} strokeWidth={7} /><path d="M114 114 H966 V300 H114Z" fill="none" stroke={V.ink} strokeWidth={2.5} /><path d="M96 110 q-52 -10 -44 40 q14 34 44 14 M96 250 q-50 -6 -44 40 q12 34 44 14 M984 110 q52 -10 44 40 q-14 34 -44 14 M984 250 q50 -6 44 40 q-12 34 -44 14" fill={V.ochre} {...ik} strokeWidth={6} /></g>
        <T x={540} y={206} size={size * lerp(0.75, 1, tk)} o={tk}>{ar}</T><E x={540} y={284} size={46} c={V.wax} o={tk}>{en}</E>
        {/* scale bar counts the ten legs */}
        <g transform="translate(140 1790)">{Array.from({length: 10}, (_, i) => <rect key={i} x={i * 80} y={0} width={80} height={22} fill={i % 2 ? V.white : V.ink} stroke={V.ink} strokeWidth={4} />)}{Array.from({length: cur + 1}, (_, i) => <rect key={i} x={720 - i * 80} y={0} width={80 * (i === cur ? tk : 1)} height={22} fill={V.wax} stroke={V.ink} strokeWidth={4} />)}</g>
      </svg>
      <Captions t={t} lines={L} y={1530} plate={V.white} ink={V.ink} hot={V.wax} border={`5px solid ${V.ink}`} />
      {t > end && <div style={{position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', fontFamily: 'Rakkas, serif', color: V.ink, fontSize: 118, lineHeight: 1.15, opacity: prog(t, end, end + 0.4), WebkitTextStroke: `16px ${V.white}`, paintOrder: 'stroke fill'}}>باعوا الهوا<div style={{fontFamily: SF.display, fontSize: 50, color: V.wax, WebkitTextStroke: `10px ${V.white}`, paintOrder: 'stroke fill'}}>@mishirytv</div></div>}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 46%, rgba(120,80,30,0) 52%, rgba(94,58,22,0.42) 100%)', mixBlendMode: 'multiply'}} />
      <Img src={staticFile('tarboush/paper.jpg')} style={{position: 'absolute', width: W, height: H, mixBlendMode: 'multiply', opacity: 0.8}} />
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={f} opacity={0.18} />
    </AbsoluteFill>
  );
};
