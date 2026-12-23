import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import tl from '../../../tarboush/r10.json';
import {band, clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, Ident, SeasonGrain, SF, Title, useSeasonFonts} from '../kit';
import {Block, Can, Canvas, Cover, Flag, Groove, K, LorrySh, MIL, On, PlaneSh, Pt, Tank, TankSh, Txt} from './art';
import '@fontsource/tajawal/arabic-900.css';
import '@fontsource/tajawal/latin-900.css';

export const R10 = tl;
const FPS = tl.fps, W = 1080, H = 1920;
const L = Object.fromEntries(tl.lines.map((l) => [l.id, l])) as Record<string, (typeof tl.lines)[number]>;
const at = (id: string, k: number) => lerp(L[id].start, L[id].end, k);
const set = (t: number, a: number) => sp(t * FPS, a, {damping: 14, stiffness: 230, mass: 0.7}, FPS);
type P = React.FC<{t: number}>;

/** Coast at the top (north), as on the real map; Alexandria is off to the east, on the right. */
const COAST = 'M-60 640 Q120 610 240 650 Q330 690 430 660 Q560 610 700 650 Q860 700 960 600 L1140 540';
const Sea: React.FC<{t: number}> = ({t}) => (
  <g><path d={`${COAST} V400 H-60Z`} fill={K.shade} opacity={0.3} transform="translate(0 12)" /><path d={`${COAST} V400 H-60Z`} fill={K.sea} />{[0, 1, 2].map((i) => <path key={i} d={COAST} transform={`translate(0 ${-14 - i * 30 + Math.sin(t * 1.6 + i) * 5})`} fill="none" stroke="#CFE7E2" strokeWidth={7 - i * 2} opacity={0.75 - i * 0.2} />)}</g>
);
const Tracks: React.FC<{x: number; y0: number; y1: number; s?: number}> = ({x, y0, y1, s = 1}) => <g opacity={0.65}>{[-1, 1].map((q) => <path key={q} d={`M${x + q * 79 * s} ${y0} V${y1}`} stroke={K.deep} strokeWidth={36 * s} strokeDasharray={`${8 * s} ${9 * s}`} />)}</g>;

const Desk: P = ({t}) => {
  const lift = prog(t, at('canvas', 0.76), at('canvas', 0.94), easeOut), gust = band(t, at('canvas', 0.66), at('canvas', 0.8)), z = lerp(2.05, 2.3, prog(t, 0, L.canvas.end, easeInOut)), k = set(t, at('canvas', 0.06));
  return (
    <g>
      <Tracks x={540} y0={1180} y1={2000} s={z} />
      <On x={540} y={985} s={z} r={-3} h={24 + lift * 26} sh={TankSh}><Canvas t={t} lift={lift * 0.92} /></On>
      {gust > 0 && Array.from({length: 16}, (_, i) => { const u = ((t * 1.5 + rand(i)) % 1); return <path key={i} d={`M${-100 + u * 1300} ${520 + i * 58} q60 ${-18 + rand(i) * 30} ${120 + rand(i + 5) * 120} 0`} stroke={K.lit} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75 * gust * Math.sin(u * Math.PI)} />; })}
      <g opacity={1 - band(t, at('canvas', 0.5), at('canvas', 0.56))}><Flag x={800} y={600} w={400} k={k}>130 كم</Flag></g>
    </g>
  );
};
const Desert: P = ({t}) => {
  const q = prog(t, at('desert', 0.7), at('desert', 0.88), easeInOut), s = set(t, at('desert', 0.72));
  return (
    <g><Sea t={t} /><Groove d="M-40 730 Q300 760 560 730 T1120 660" w={12} k={prog(t, L.desert.start, at('desert', 0.2))} />
      <path d="M-40 1290 Q200 1230 420 1300 Q560 1340 520 1500 H-40Z" fill={K.shade} opacity={0.42} /><Groove d="M-40 1290 Q200 1230 420 1300 Q560 1340 520 1500" w={14} k={prog(t, L.desert.start + 0.2, at('desert', 0.3))} />
      <Flag x={430} y={800} w={260} k={set(t, at('desert', 0.22))} c={K.red}>العلمين</Flag><Flag x={850} y={735} w={320} k={set(t, at('desert', 0.1))} size={50}>الإسكندرية</Flag>
      <Groove d="M640 960 Q650 860 750 862 Q850 870 846 960 Q842 1030 770 1070 Q740 1092 742 1160" w={34} k={q} />{s > 0 && q > 0.95 && <Groove d="M742 1240 l1 1" w={44} />}
      <g transform={`translate(${lerp(-200, 1300, prog(t, at('desert', 0.32), at('desert', 0.7), (x) => x))} 1080)`}><On x={0} y={0} s={0.9} r={90} h={70} sh={PlaneSh}><g fill="#77766A">{PlaneSh}</g><circle cy={-12} r={10} fill="#C9D6D2" /></On></g></g>
  );
};
const spots = (n: number, x0: number, cols: number, dx: number, y0: number, dy: number, seed: number) => Array.from({length: n}, (_, i): Pt => [x0 + (i % cols) * dx + (rand(seed + i) - 0.5) * 7, y0 + Math.floor(i / cols) * dy + (rand(seed + i * 3) - 0.5) * 6]);
const ALLIED = spots(190, 575, 12, 36, 700, 41, 4), AXIS = spots(116, 92, 11, 36, 700, 41, 9);
const Armies: P = ({t}) => {
  const a = prog(t, L.armies.start + 0.15, at('armies', 0.44), (x) => x), b = prog(t, at('armies', 0.5), at('armies', 0.72), (x) => x);
  return (
    <g><Groove d="M518 470 Q500 700 524 900 T516 1420" w={22} k={prog(t, L.armies.start - 0.1, L.armies.start + 0.6)} />
      {ALLIED.map(([x, y], i) => <Block key={i} x={x} y={y} c={K.blue} k={clamp01(a * 215 - i) } />)}{AXIS.map(([x, y], i) => <Block key={i} x={x} y={y} c={K.ochre} k={clamp01(b * 130 - i)} />)}
      <Flag x={790} y={620} w={420} k={set(t, L.armies.start + 0.2)} c={K.blue} size={70}>{Math.round(190 * a) + ',000'}</Flag><Flag x={280} y={620} w={400} k={set(t, at('armies', 0.48))} c={K.ochre} size={70}>{Math.round(116 * b) + ',000'}</Flag></g>
  );
};
const Lorry: P = ({t}) => {
  const c = [0.66, 0.74].map((k) => prog(t, at('lorry', k), at('lorry', k) + 0.5, easeIn)), done = c[1] >= 1, dr = Math.max(0, t - at('lorry', 0.74) - 0.7), y = 930 - dr * 46;
  return (
    <g><Tracks x={540} y0={1100} y1={2000} s={1.9} />
      <On x={540} y={y} s={1.9} h={26} sh={done ? LorrySh : TankSh}><Tank /></On>
      {([-1, 1] as const).map((s, i) => c[i] > 0 && <On key={s} x={540 + s * (1 - c[i]) * 330} y={y - (1 - c[i]) * 160} s={1.9 * lerp(1.25, 1, c[i])} r={s * (1 - c[i]) * 16} h={lerp(120, 26, c[i])} sh={<g transform={`scale(${s} 1)`}><path d="M0 -176 H90 V-64 H106 V184 H0Z" /></g>}><Cover side={s} /></On>)}
      <Flag x={280} y={620} w={270} k={t < at('lorry', 0.66) ? set(t, at('lorry', 0.4)) : 0}>دبابة</Flag><Flag x={800} y={620} w={270} k={set(t, at('lorry', 0.9))} c={K.red}>لوري</Flag></g>
  );
};
const Dummy: P = ({t}) => <g>{([[300, 760, -4], [790, 800, 3], [540, 1180, 1]] as const).map(([x, y, r], i) => { const a = L.dummy.start + i * 0.28, fr = prog(t, a, a + 0.6, (q) => q), cl = prog(t, a + 0.6, a + 1.05, easeOut); return <On key={i} x={x} y={y} s={1.12} r={r} h={lerp(6, 18, cl)} sh={cl > 0.5 ? TankSh : null}><Canvas t={t + i} frame={fr} cloth={cl} /></On>; })}</g>;
const PIPE: Pt[] = Array.from({length: 17}, (_, i) => [600 + Math.sin(i * 0.42) * 130 - i * 9, 500 + i * 55]);
const Pipe: P = ({t}) => {
  const k = prog(t, L.pipe.start + 0.2, at('pipe', 0.62), (x) => x), e = prog(t, at('pipe', 0.68), at('pipe', 0.92), easeInOut);
  return (
    <g><Groove d={`M${PIPE.map((p) => p.join(' ')).join('L')}`} w={92} k={Math.min(1, k * 1.1)} o={0.75} />{PIPE.map(([x, y], i) => <Can key={i} x={x} y={y} i={i} k={clamp01(k * 18 - i)} />)}
      {Array.from({length: 24}, (_, i) => <Block key={i} x={lerp(110 + (i % 4) * 44, 130 + (i % 6) * 40, e)} y={lerp(560 + Math.floor(i / 4) * 60, 1180 + Math.floor(i / 6) * 58, prog(e, (i % 5) * 0.08, 0.7 + (i % 5) * 0.07))} c={K.ochre} s={24} />)}
      <Groove d={`M210 940 V${lerp(940, 1110, e)}`} w={16} k={e > 0 ? 1 : 0} />{e > 0.9 && <Groove d="M170 1070 L210 1116 L250 1070" w={16} />}
      <Flag x={800} y={1010} w={340} k={set(t, at('pipe', 0.3))} size={50}>صفائح فارغة</Flag><Flag x={850} y={1330} w={270} k={set(t, at('pipe', 0.52))} c={K.red}>الجنوب</Flag></g>
  );
};
const Trick: P = ({t}) => {
  const up = prog(t, at('trick', 0.56), at('trick', 0.76), easeInOut);
  const photo = (y: number, label: string, top: React.ReactNode, real: React.ReactNode, tag: string) => (
    <g><g transform={`translate(660 ${y})`}>{real}</g><g opacity={band(up, 0.6, 1)}><Flag x={250} y={y + 60} w={330} k={1} c={K.red} size={62}>{tag}</Flag></g>
      <g transform={`translate(${660 + up * -10} ${y - up * 20}) rotate(${up * 5}) translate(${up * 620} 0)`}><rect x={-226} y={-206} width={480} height={440} fill={K.shade} opacity={0.35} /><rect x={-240} y={-220} width={480} height={440} fill={K.white} /><rect x={-216} y={-196} width={432} height={330} fill="#C7B48E" /><g transform="rotate(90) scale(0.94)">{top}</g><Txt x={0} y={198} size={56}>{label}</Txt></g></g>
  );
  return <g>{photo(700, 'لوري', <><Cover side={-1} /><Cover side={1} /></>, <On x={0} y={0} s={1.08} r={90} h={16} sh={TankSh}><Tank /></On>, 'دبابة')}{photo(1160, 'دبابة', <Tank />, <On x={0} y={0} s={1.08} r={90} h={16} sh={TankSh}><Canvas t={t} lift={0.75} /></On>, 'قماش')}<g opacity={1 - band(up, 0, 0.4)}><On x={230} y={940} s={0.95} r={0} h={60} sh={PlaneSh}><g fill="#77766A">{PlaneSh}</g></On></g></g>;
};
const GUNS: Pt[] = Array.from({length: 26}, (_, i) => [640 + (i % 4) * 110 + rand(i) * 50, 560 + Math.floor(i / 4) * 126 + rand(i + 9) * 40]);
const Zero: P = ({t}) => {
  const z = at('zero', 0.72), on = t > z, sh = on ? 6 : 0, j = Math.floor(t * 30);
  return (
    <g transform={`translate(${(rand(j) - 0.5) * sh} ${(rand(j + 9) - 0.5) * sh})`}>
      <Groove d="M518 470 Q500 700 524 900 T516 1420" w={22} />{GUNS.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(-90)`}><rect x={-13} y={-10} width={36} height={46} fill={K.shade} opacity={0.5} /><path d="M-14 -4 H14 V34 H-14Z M-5 -46 H5 V0 H-5Z" fill={K.olive2} /></g>)}
      <rect x={-60} y={-60} width={1200} height={2100} fill="#0B1230" opacity={0.74} />
      {!on && <g transform="translate(540 930)"><circle r={250} fill="none" stroke={K.white} strokeWidth={14} />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -226 V-194" stroke={K.white} strokeWidth={12} />)}<g transform={`rotate(${lerp(200, 240, prog(t, L.zero.start, z, (x) => x))})`}><path d="M0 24 V-190" stroke={K.white} strokeWidth={14} strokeLinecap="round" /></g><g transform={`rotate(${lerp(287, 290, prog(t, L.zero.start, z))})`}><path d="M0 20 V-126" stroke={K.white} strokeWidth={22} strokeLinecap="round" /></g><circle r={18} fill={K.red} /></g>}
      {on && GUNS.map(([x, y], i) => { const p = (t * 1.9 + rand(i * 3.3)) % 1, f = p < 0.22 ? 1 - p / 0.22 : 0, q = clamp01(p * 1.4); return <g key={i}><circle cx={x - 60} cy={y} r={150} fill="url(#flash)" opacity={f} /><path d={`M${x - 70 - q * 460} ${y - Math.sin(q * Math.PI) * 60} l46 ${-6 + q * 14}`} stroke="#FFD98A" strokeWidth={7} strokeLinecap="round" opacity={q < 1 ? 1 : 0} />{p > 0.7 && <circle cx={140 + rand(i + 60) * 300} cy={y + 20} r={120} fill="url(#flash)" opacity={(1 - p) * 2.4} />}</g>; })}
      {on && Array.from({length: 60}, (_, i) => { const u = (t * 1.6 + rand(i)) % 1; return <circle key={i} cx={rand(i + 3) * 1080} cy={500 + rand(i + 7) * 880 - Math.sin(u * Math.PI) * 60} r={3 + rand(i) * 3} fill={K.lit} opacity={0.55 * (1 - u)} />; })}
    </g>
  );
};
const BELL = 'M540 540 Q700 548 716 760 Q726 960 850 1090 H230 Q354 960 364 760 Q380 548 540 540 M470 1096 Q540 1190 610 1096 M540 540 V480 M496 480 H584';
const Bells: P = ({t}) => {
  const m = at('bells', 0.44);
  if (t < m) { const g = prog(t, at('bells', 0.16), m, easeIn); return <g><Groove d="M518 470 Q500 700 524 900 T516 1420" w={22} />{ALLIED.map(([x, y], i) => <Block key={i} x={x - g * 190} y={y} c={K.blue} />)}{AXIS.map(([x, y], i) => { const q = clamp01(g * 1.5 - rand(i) * 0.4); return q < 1 && <g key={i}>{q > 0 && <path d={`M${x} ${y + 4} H${x - q * 620}`} stroke={K.deep} strokeWidth={7} opacity={0.35} />}<Block x={x - q * 620} y={y} c={K.ochre} /></g>; })}<Flag x={540} y={600} w={400} k={set(t, L.bells.start + 0.1)} size={66}>4 نوفمبر</Flag></g>; }
  const k = prog(t, m, m + 1.6, easeInOut), sw = Math.max(0, t - m - 1.5), a = sw > 0 ? Math.sin(sw * 4.2) * 9 : 0;
  return <g><g transform={`rotate(${a} 540 480)`}><Groove d={BELL} w={36} k={k} /></g>{sw > 0 && [0, 1, 2].map((i) => { const u = (sw * 0.67 + i / 3) % 1; return [-1, 1].map((s) => <Groove key={`${i}${s}`} d={`M${540 + s * (340 + u * 170)} ${880 - u * 40} Q${540 + s * (390 + u * 190)} 990 ${540 + s * (340 + u * 170)} ${1100 + u * 40}`} w={16} o={(1 - u) * 0.9} />); })}</g>;
};
// one stone for every grave: 80 to a row, ninety rows and a half
const N = 7240, STONES = Array.from({length: 25}, (_, b) => {
  let a = '', s = '';
  for (let i = b * 290; i < Math.min(N, (b + 1) * 290); i++) { const x = 66 + (i % 80) * 12, y = 452 + Math.floor(i / 80) * 10.4; a += `M${x} ${y}h6v3.6h-6Z`; s += `M${x + 1.4} ${y + 1.8}h7v4h-7Z`; }
  return [a, s];
});
const Graves: P = ({t}) => {
  const z = prog(t, at('graves', 0.12), at('graves', 0.66), easeInOut), s = Math.exp(lerp(Math.log(13), 0, z));
  return <g><rect width={W} height={H} fill={K.shade} opacity={0.5 * z} /><g transform={`translate(540 920) scale(${s}) translate(${lerp(-549, -540, z)} ${lerp(-912, -920, z)})`}>{STONES.map(([, d], i) => <path key={i} d={d} fill={K.shade} opacity={0.45} />)}{STONES.map(([d], i) => <path key={i} d={d} fill={K.white} />)}</g></g>;
};

type T = [string, string, string, number, number, number];
const TITLES: T[] = [
  ['canvas', 'جيشٌ من القماش', 'The Canvas Army', -1, 1.02, 116], ['desert', 'العلمين، 1942', 'El Alamein', 0.02, 1, 136], ['armies', 'من يختبئ أصعب؟', 'Eighth Army vs Axis', 0.03, 1, 112], ['lorry', 'عملية بيرترام', 'Operation Bertram', 0.03, 1, 140],
  ['dummy', 'دباباتٌ وهمية', 'Dummy Tanks', 0.03, 1, 150], ['pipe', 'أنبوبٌ وهمي', 'Fake Pipeline', 0.03, 1, 160], ['trick', 'الخدعة', 'The Deception', 0.03, 1, 180], ['zero', '23 أكتوبر، 9:40 مساءً', 'Zero Hour', 0.03, 1, 88], ['bells', 'نهاية البداية', 'The End of the Beginning', 0.46, 1, 156], ['graves', '7,240 قبرًا', '7,240 Graves', 0.6, 3, 170],
];
const SCENES: [string, P][] = [['canvas', Desk], ['desert', Desert], ['armies', Armies], ['lorry', Lorry], ['dummy', Dummy], ['pipe', Pipe], ['trick', Trick], ['zero', Zero], ['bells', Bells], ['graves', Graves]];

export const CanvasArmy: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts('900 80px Tajawal');
  const starts = SCENES.map(([id], i) => (i === 0 ? -1 : i === 1 ? tl.ident.start + 0.6 : L[id].start - 0.14)), cur = starts.reduce((k, s, i) => (t >= s ? i : k), 0), Sc = SCENES[cur][1], quiet = SCENES[cur][0] === 'graves';
  // a levelling board sweeps the table clean between scenes
  const nx = starts.slice(2).find((s) => Math.abs(t - s) < 0.3), sweep = nx === undefined || nx === starts[9] ? -1 : (t - nx + 0.3) / 0.6, by = lerp(-200, 2100, sweep), fade = Math.max(0, 1 - Math.abs(t - starts[9]) / 0.35);
  return (
    <AbsoluteFill style={{background: K.sand}}>
      <Img src={staticFile('tarboush/sand.jpg')} style={{position: 'absolute', left: -160, top: -190, width: 1400, height: 2300, transform: `translate(${(cur * 53) % 140 - 70}px, ${(cur * 97) % 160 - 80}px)`}} />
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        <defs><radialGradient id="flash"><stop offset="0" stopColor="#FFF6D0" /><stop offset="0.25" stopColor="#FFC75A" stopOpacity={0.85} /><stop offset="1" stopColor="#E8702A" stopOpacity={0} /></radialGradient>
          <clipPath id="swept"><rect x={0} y={0} width={W} height={Math.max(0, by)} /></clipPath><clipPath id="unswept"><rect x={0} y={by} width={W} height={2400} /></clipPath></defs>
        {sweep >= 0 && sweep < 1 ? <>{(() => { const i = starts.indexOf(nx!), A = SCENES[i - 1][1], B = SCENES[i][1]; return <><g clipPath="url(#unswept)"><A t={Math.min(t, starts[i] - 0.01)} /></g><g clipPath="url(#swept)"><B t={t} /></g></>; })()}
          <rect x={0} y={by + 30} width={W} height={90} fill={K.shade} opacity={0.4} /><rect x={-10} y={by - 40} width={W + 20} height={84} fill="#9A6A38" /><path d={`M0 ${by - 24} H1080 M0 ${by + 6} H1080 M0 ${by + 26} H1080`} stroke="#6E4520" strokeWidth={5} opacity={0.6} />{Array.from({length: 40}, (_, i) => <circle key={i} cx={rand(i) * 1080} cy={by + 60 + rand(i + 5) * 60} r={4 + rand(i + 2) * 7} fill={K.lit} opacity={0.8} />)}</> : <Sc t={t} />}
        {fade > 0 && <rect width={W} height={H} fill={K.sand} opacity={fade} />}
      </svg>
      <Img src={staticFile('tarboush/tray.png')} style={{position: 'absolute', width: W, height: H}} />
      {TITLES.map(([id, ar, en, a, b, size]) => { const dark = id === 'zero' || id === 'graves'; return <div key={id} style={{filter: dark ? undefined : `drop-shadow(3px 4px 0 ${K.lit}) drop-shadow(-1px -2px 0 #2E1A08)`}}><Title t={t} a={at(id, a)} b={at(id, b)} ar={ar} en={en} y={128} size={size} color={dark ? K.white : '#5B3814'} shade="none" enColor={dark ? '#FFC75A' : K.red} font={MIL} weight={900} gap={8} /></div>; })}
      <Captions t={t} lines={tl.lines} y={1466} plate="#33200E" ink={K.white} hot={quiet ? K.white : '#FFC75A'} />
      {t > L.graves.end + 0.3 && <div style={{position: 'absolute', left: 0, right: 0, top: 1462, textAlign: 'center', fontFamily: MIL, fontWeight: 900, color: K.white, fontSize: 88, lineHeight: 1.25, opacity: prog(t, L.graves.end + 0.3, L.graves.end + 0.8)}}>زمن الطربوش<div style={{fontFamily: SF.display, fontWeight: 400, fontSize: 46, color: '#FFC75A'}}>@mishirytv</div></div>}
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={f} opacity={0.14} />
    </AbsoluteFill>
  );
};
