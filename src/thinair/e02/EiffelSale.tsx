import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import tl from '../../../thinair/e02.json';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, SeasonGrain, SF, useSeasonFonts} from '../../tarboush/kit';
import {Ident} from '../kit';
import {B, Bag, Bill, Bubble, Case, D, Dim, Envelope, G, Head, ln, Man, Ring, RQ, Stamp, T, Tower, wipe} from './art';
import '@fontsource/reem-kufi/arabic-700.css';
import '@fontsource/reem-kufi/latin-700.css';
import '@fontsource/reem-kufi/arabic-600.css';
import '@fontsource/reem-kufi/latin-600.css';

export const E02 = tl;
const FPS = tl.fps, W = 1080, H = 1920, L = tl.lines, IDS = [...new Set(L.map((l) => l.scene))];
const S0 = (s: string) => L.find((l) => l.scene === s)!.start;
const S1 = (s: string) => L.filter((l) => l.scene === s).slice(-1)[0].end;
const up = (t: number, a: number) => sp(t * FPS, a, {damping: 11, stiffness: 200, mass: 0.7}, FPS);
/** Mouth: moves only while the given spoken line is running. */
const say = (t: number, i: number) => (t > L[i].start && t < L[i].end ? Math.sin(t * 19) * 0.6 + Math.sin(t * 31) * 0.4 : 0);
const blink = (t: number, s = 0) => clamp01(1 - Math.abs(((t + s) % 2.7) - 0.1) / 0.08);
type S = React.FC<{t: number}>;
const Floor: React.FC<{y?: number; k?: number}> = ({y = 1360, k = 1}) => <g><D d={`M70 ${y} H1010`} k={k} w={6} />{Array.from({length: 24}, (_, i) => <D key={i} d={`M${90 + i * 40} ${y + 4} l-22 26`} k={clamp01(k * 24 - i)} c={B.pale} w={3} />)}</g>;
/** Season props that recur: the crane hook that takes the tower away. */
const Hook2: React.FC<{x: number; y: number}> = ({x, y}) => <g><path d={`M${x} 300 V${y - 40}`} {...ln} strokeWidth={5} /><path d={`M${x} ${y - 44} v18 a20 20 0 1 1 -22 20`} fill="none" stroke={B.red} strokeWidth={11} strokeLinecap="round" /></g>;

const Hook: S = ({t}) => {
  const sold = up(t, 1.95), pay = L[1].start, lift = (i: number) => prog(t, pay + 0.05 + i * 0.3, pay + 1.5 + i * 0.3, easeIn);
  return (
    <g><Floor />
      <G x={560} y={1356} s={0.92}><Tower w={5} ghost off={(i) => (i > 3 ? {x: 0, y: 0} : lift(i) >= 1 ? null : {x: Math.sin(t * 4 + i) * 14 * lift(i), y: -900 * lift(i), r: Math.sin(t * 5 + i) * 10 * lift(i)})} /></G>
      {[0, 1, 2, 3].map((i) => { const u = lift(i); return u > 0 && u < 1 && <Hook2 key={i} x={560 + Math.sin(t * 4 + i) * 13 * u} y={1356 - 0.92 * [1000, 920, 720, 540][i] - 828 * u} />; })}
      <Dim a={[250, 1356]} b={[250, 440]} k={1 - prog(t, 1.7, 2.0)} label="البرج كلّه" off={[-78, 0]} size={42} />
      <g transform={`rotate(${Math.sin(t * 3) * 3 * clamp01(sold)} 560 800)`}><Stamp x={560} y={930} k={sold} w={520} size={150} r={-9}>خُردة</Stamp></g>
      {Array.from({length: 9}, (_, i) => { const u = prog(t, pay + 0.35 + i * 0.09, pay + 1.0 + i * 0.09, easeOut); return u > 0 && <G key={i} x={lerp(1180, 850 + (i % 3) * 46, u)} y={1322 - i * 24} r={(rand(i) - 0.5) * 16 + (1 - u) * 60} s={0.95}><Bill /></G>; })}
    </g>
  );
};
const Paris: S = ({t}) => {
  const a = S0('paris') - 0.4, k = prog(t, a, a + 2.2, (x) => x), w = prog(t, L[3].start - 0.2, L[3].end - 0.2, (x) => x), n = L[4].start, z = prog(t, n - 0.35, n + 0.25, easeInOut), walking = w > 0 && w < 1;
  return (
    <g transform={`translate(${lerp(0, -330, z)} ${lerp(0, -560, z)}) scale(${lerp(1, 1.42, z)})`}>
      <Floor k={k * 2} />
      <D d="M130 1356 V700 H950 V1356 M110 700 H970 V660 H110Z M130 1130 H950 M130 1090 H950" k={k * 1.6} />
      <D d="M400 660 L540 560 L680 660" k={clamp01(k * 2 - 0.6)} />
      {Array.from({length: 10}, (_, i) => <D key={i} d={`M${170 + i * 82} 1090 V716 M${186 + i * 82} 1090 V716`} k={clamp01(k * 3 - 0.4 - i * 0.12)} c={B.pale} w={4} />)}
      {Array.from({length: 9}, (_, i) => <g key={i}>{[750, 920].map((y) => <D key={y} d={`M${200 + i * 82} ${y} h38 v110 h-38Z`} k={clamp01(k * 3 - 1 - i * 0.1)} c={B.pale} w={3} fill={(i * 7 + y) % 4 === 0 ? 'rgba(255,210,122,0.75)' : 'none'} />)}</g>)}
      {[0, 1, 2, 3, 4].map((i) => <D key={i} d={`M${165 + i * 160} 1356 V1220 q55 -60 110 0 V1356`} k={clamp01(k * 3 - 1.4 - i * 0.12)} fill={i === 2 ? B.dark : 'none'} />)}
      <G x={540} y={1132} k={up(t, L[3].start + 1.2)}><rect x={-240} y={-50} width={480} height={84} fill={B.paper} stroke={B.dark} strokeWidth={6} /><T x={0} y={14} size={58} c={B.ink}>فندق كريون</T></G>
      {w > 0 && <G x={lerp(1180, 560, w)} y={1356} s={0.86}><Man who="lus" mood={z > 0.5 ? 'sly' : 'flat'} look={walking ? -1 : 0} walk={walking ? t * 11 : 0} tilt={walking ? Math.sin(t * 11) * 2 : 0} l={z > 0 ? [lerp(-120, -60, z), lerp(-190, -330, z)] : [-120, -190]} r={[125, -180]} blink={blink(t)}><g transform="translate(125 -110) scale(0.8)"><Case /></g></Man></G>}
      {z > 0 && <g><D d="M640 935 L760 850 H860" k={wipe(t, n, 0.5)} c={B.red} w={6} /><G x={795} y={800} k={up(t, n + 0.15)}><T x={0} y={-22} size={52}>فيكتور</T><T x={0} y={32} size={52}>لوستيج</T></G><Dim a={[470, 1356]} b={[470, 790]} k={wipe(t, n + 0.9)} c={B.gold} label="شيك أوي" size={36} off={[-78, 10]} /></g>}
    </g>
  );
};
const Letter: S = ({t}) => {
  const a = S0('letter'), p = prog(t, a - 0.45, a + 0.35, easeOut), st = up(t, a + 1.45), m = L[6].start, side = prog(t, m - 0.15, m + 0.4, easeInOut), badge = up(t, m + 1.35), e = L[7].start;
  const fold = prog(t, e - 0.25, e + 0.15, easeIn);
  return (
    <g><Floor />
      <g opacity={1 - fold} transform={`translate(${lerp(540, 330, side)} ${lerp(1700, 860, p)}) scale(${lerp(1, 0.72, side) * (1 - fold * 0.8)}) rotate(${lerp(-10, -3, p)})`}>
        <rect x={-300} y={-390} width={600} height={780} fill={B.paper} stroke={B.dark} strokeWidth={7} /><T x={0} y={-290} size={62} c={B.ink}>خطابٌ حكومي</T><path d="M-240 -250 H240" stroke={B.ink} strokeWidth={6} />
        {Array.from({length: 7}, (_, i) => { const u = clamp01((t - a - i * 0.14) / 0.3); return <path key={i} d={`M240 ${-180 + i * 50} H${240 - (i === 6 ? 250 : 470) * u}`} stroke={B.ink} strokeWidth={9} opacity={0.55} strokeDasharray="70 16 110 14 40 18" />; })}
        <G x={-110} y={260} k={1}><Stamp x={0} y={0} k={st} w={320} size={74} r={-14} bg="none">ختم رسمي</Stamp></G></g>
      {side > 0 && <G x={lerp(1300, 760, side)} y={1356} s={1.12}><Man who="lus" mood={badge > 0.3 ? 'sly' : 'flat'} look={badge > 0.3 ? 0 : -1} l={[-130, badge > 0 ? -200 : -330]} r={badge > 0 ? [50, -290] : [120, -190]} blink={blink(t)} tilt={badge > 0 ? -2 : 0}>
        <G x={0} y={-176} k={badge} r={-3}><rect x={-140} y={-52} width={280} height={104} rx={10} fill={B.paper} stroke={B.red} strokeWidth={8} /><T x={0} y={18} size={50} c={B.ink}>موظف حكومة</T></G></Man></G>}
      {t > e - 0.1 && Array.from({length: 9}, (_, i) => { const u = prog(t, e - 0.05 + i * 0.17, e + 1.35 + i * 0.17, easeInOut), an = -2.9 + i * 0.16; return u > 0 && u < 1 && <G key={i} x={640 + Math.cos(an) * 1000 * u} y={990 + Math.sin(an) * 700 * u + Math.sin(u * 9 + i) * 50} r={Math.sin(t * 6 + i) * 18} s={1.15} k={clamp01(u * 7)}><Envelope /></G>; })}
    </g>
  );
};
const Flaw: S = ({t}) => {
  const c = L[9].start, d = c + 1.75, b = L[10].start, sw = prog(t, d - 0.6, d + 0.1, easeIn), hit = t > d + 0.08 ? Math.sin((t - d) * 40) * 16 * Math.exp(-(t - d - 0.08) * 5) : 0, bid = t > b - 0.15;
  const out = prog(t, b - 0.35, b, easeIn);
  return (
    <g><Floor />
      <g transform={`rotate(${hit * 0.25} 380 1356)`}><G x={380} y={1356} s={0.86}><Tower w={5} off={(i) => (i < 2 && t > d + 0.08 ? {x: -(t - d) * 160, y: (t - d) * (t - d) * 620, r: -(t - d) * 90, o: clamp01(2.2 - (t - d) * 1.4)} : {x: 0, y: 0})} /></G></g>
      <Ring x={380} y={930} rx={100} ry={84} k={wipe(t, c + 0.35, 0.4)} /><Ring x={530} y={1270} rx={100} ry={80} k={wipe(t, c + 0.7, 0.4)} />
      <D d="M352 890 l24 30 l-20 22 l30 34 M510 1220 l26 34 l-22 24 l30 32" k={wipe(t, c + 0.3, 0.5)} c={B.red} w={8} />
      <G x={620} y={860} k={up(t, c + 0.55) * (1 - out)}><T x={0} y={0} size={86} c={B.red} r={-6}>عيوب!</T></G>
      {sw > 0 && !bid && <g transform={`rotate(${lerp(-74, 24, sw) - (t > d + 0.1 ? Math.sin((t - d) * 5) * 14 : 0)} 760 360)`} opacity={1 - out}><path d="M760 360 V900" {...ln} strokeWidth={8} /><circle cx={760} cy={940} r={82} fill={B.dark} {...ln} /><path d="M712 906 Q730 880 760 876" fill="none" stroke={B.pale} strokeWidth={8} strokeLinecap="round" /></g>}
      {!bid && <G x={860} y={1376} s={0.94}><Man who="lus" mood="sly" look={-1} l={[-190, -400 + Math.sin(t * 6) * 14]} r={[120, -190]} talk={say(t, 8) || say(t, 9)} blink={blink(t)} /></G>}
      {bid && <g>{[0, 1, 2].map((i) => { const k = up(t, b - 0.12 + i * 0.12), h = up(t, b + 0.55 + i * 0.34); return <G key={i} x={[230, 545, 850][i]} y={1376 + (1 - clamp01(k)) * 500} s={1.02}><Man who={i === 1 ? 'poi' : 'guy'} mood={h > 0.3 ? 'o' : 'flat'} look={h > 0.3 ? 0 : i - 1} l={[-120, -190]} r={h > 0 ? [lerp(120, 110, clamp01(h)), lerp(-190, -650, clamp01(h))] : [120, -190]} blink={blink(t, i)}>{h > 0 && <g transform={`translate(${lerp(120, 110, clamp01(h))} ${lerp(-190, -650, clamp01(h)) - 40}) scale(${clamp01(h)})`}><path d="M0 40 V-40" {...ln} strokeWidth={14} /><circle cy={-96} r={74} fill={B.paper} stroke={B.red} strokeWidth={9} /><T x={0} y={-78} size={52} c={B.red}>{['أدفع', 'أكتر', 'أكتر!'][i]}</T></g>}</Man></G>; })}</g>}
    </g>
  );
};
const Bait: S = ({t}) => {
  const a = S0('bait'), p = L[12].start, c = L[13].start, wt = prog(t, a - 0.1, a + 1.3, easeOut), tilt = lerp(0, 13, prog(t, a + 0.1, a + 1.2, easeOut)) + Math.sin(t * 5) * 1.2, mv = prog(t, p - 0.45, p + 0.05, easeInOut);
  const bite = up(t, c + 0.42), drop = prog(t, p + 0.6, c + 0.35, easeInOut), pay = prog(t, c + 0.95, c + 1.45, easeOut);
  if (mv < 1 && t < p) {
    const r = (tilt * Math.PI) / 180, lx = 540 - Math.cos(r) * 290, ly = 800 + Math.sin(r) * 290, rx = 540 + Math.cos(r) * 290, ry = 800 - Math.sin(r) * 290;
    return <g transform={`translate(${-mv * 1100} 0)`}><Floor />
      <path d="M540 1356 V760 M440 1356 H640" {...ln} strokeWidth={14} /><circle cx={540} cy={800} r={22} fill={B.red} {...ln} /><path d={`M${lx} ${ly} L${rx} ${ry}`} {...ln} strokeWidth={14} />
      <path d={`M${lx} ${ly} L${lx - 130} ${ly + 270} M${lx} ${ly} L${lx + 130} ${ly + 270}`} {...ln} strokeWidth={4} /><path d={`M${lx - 160} ${ly + 270} H${lx + 160} Q${lx + 130} ${ly + 330} ${lx} ${ly + 330} Q${lx - 130} ${ly + 330} ${lx - 160} ${ly + 270}Z`} fill={B.deep} {...ln} /><G x={lx} y={ly + 268} s={0.56}><Tower w={7} /></G>
      <path d={`M${rx} ${ry} L${rx - 100} ${ry + 270} M${rx} ${ry} L${rx + 100} ${ry + 270}`} {...ln} strokeWidth={4} /><path d={`M${rx - 130} ${ry + 270} H${rx + 130} Q${rx + 100} ${ry + 330} ${rx} ${ry + 330} Q${rx - 100} ${ry + 330} ${rx - 130} ${ry + 270}Z`} fill={B.deep} {...ln} /><G x={rx} y={ry + 206} s={0.5}><Head who="poi" mood="o" /></G>
      <G x={690} y={520} k={up(t, a + 0.1)}><rect x={-270} y={-86} width={540} height={150} fill={B.dark} stroke={B.gold} strokeWidth={8} /><T x={0} y={16} size={92} c={B.gold}>{`+${Math.round(7000 * wt).toLocaleString('en-US')} طن`}</T></G></g>;
  }
  const yank = bite > 0 ? Math.sin(t * 22) * 6 * (1 - pay) : 0;
  return (
    <g><Floor />
      <G x={440} y={1376} s={1.24}><Man who="poi" mood={bite > 0 ? 'smile' : drop > 0.3 ? 'o' : 'smile'} look={drop > 0.3 && bite <= 0 ? 0.8 : 0} l={[-130, -210]} r={pay > 0 ? [lerp(130, 290, pay), lerp(-190, -330, pay)] : [130, -190]} tilt={yank * 0.4 + (bite > 0 ? 3 : 0)} blink={blink(t)}>{pay > 0 && <g transform={`translate(${lerp(130, 290, pay)} ${lerp(-190, -330, pay) - 70}) scale(0.95)`}><Bag /></g>}</Man></G>
      <g transform={`translate(${yank} 0)`}><path d={`M900 380 Q${lerp(760, 620, drop)} ${lerp(380, 460, drop)} ${lerp(760, 462, drop)} ${lerp(390, 760, drop)}`} fill="none" {...ln} strokeWidth={5} />
        <g transform={`translate(${lerp(760, 462, drop)} ${lerp(390, 760, drop)})`}><path d="M0 0 V66 a26 26 0 1 1 -40 20" fill="none" stroke={B.red} strokeWidth={11} strokeLinecap="round" />{bite <= 0 && <G x={-6} y={118} s={0.17}><Tower w={18} c={B.gold} /></G>}</g></g>
      <G x={330} y={530} k={up(t, p + 0.05) * (1 - drop * 0)}><T x={0} y={0} size={70}>أندريه بواسون</T><text y={56} textAnchor="middle" fontFamily={RQ} fontWeight={600} fontSize={40} fill={B.pale}>André Poisson</text></G>
      <G x={885} y={345} r={-20}><path d="M0 60 L150 -160" {...ln} strokeWidth={14} /></G>
      <Stamp x={800} y={1250} k={up(t, c + 1.4)} w={330} size={100} r={-10}>دفع!</Stamp></g>
  );
};
const Shame: S = ({t}) => {
  const a = S0('shame'), b = L[15].start, h = up(t, b), gone = up(t, a + 0.9), red = prog(t, b - 0.2, b + 0.5);
  return (
    <g><Floor />
      <D d="M640 1356 V1130 H980 V1356 M610 1130 H1010 V1096 H610Z" k={wipe(t, a - 0.4, 0.6)} fill={B.deep} />
      <g transform={`translate(810 1060) rotate(${Math.sin(t * 34) * 4 * (h > 0 ? 1 : 0)})`}><path d="M-80 34 Q-70 -30 -40 -34 H40 Q70 -30 80 34Z" fill={B.dark} {...ln} /><circle cy={0} r={22} fill={B.line} /><path d="M-96 -62 Q0 -98 96 -62 L88 -34 Q60 -58 0 -58 Q-60 -58 -88 -34Z" fill={B.dark} {...ln} /></g>
      <T x={810} y={1250} size={62} c={B.pale}>الشرطة</T>
      <G x={360} y={1376} s={1.3}><Man who="poi" mood={h > 0 ? 'sad' : 'o'} look={h > 0 ? -0.8 : 0.9} blush={red} hat={h > 0 ? 62 * clamp01(h) : 0} l={h > 0 ? [-70, -590] : [-60, -290]} r={h > 0 ? [74, -590] : [70, -290]} blink={blink(t)} tilt={h > 0 ? -3 : 0}>
        {h <= 0 && <g transform="translate(5 -300) rotate(-4)"><rect x={-130} y={-80} width={260} height={160} fill={B.paper} stroke={B.dark} strokeWidth={6} /><T x={0} y={-14} size={44} c={B.ink}>عقد البرج</T><path d="M-100 20 H100 M-100 48 H40" stroke={B.ink} strokeWidth={6} opacity={0.5} /></g>}</Man></G>
      {gone > 0 && h <= 0 && <G x={760} y={600} k={gone}><g opacity={0.9}><path d="M-190 20 Q-240 -80 -130 -120 Q-90 -210 30 -180 Q150 -210 180 -100 Q250 -20 170 60 Q100 140 -20 110 Q-160 130 -190 20Z" fill={B.line} stroke={B.dark} strokeWidth={6} /><circle cx={-190} cy={150} r={28} fill={B.line} stroke={B.dark} strokeWidth={6} /><circle cx={-250} cy={215} r={16} fill={B.line} stroke={B.dark} strokeWidth={6} /></g><T x={0} y={16} size={120} c={B.red}>نصب!</T></G>}
      {h > 0 && <Bubble x={740} y={610} w={470} h={190} k={up(t, b + 0.25)} tail={[-190, 200]} size={84}>هقولهم إيه؟</Bubble>}
      {h > 0 && <Ring x={810} y={1062} rx={150} ry={110} k={0} />}{h > 0 && <D d="M690 960 L930 1170 M930 960 L690 1170" k={wipe(t, b + 0.7, 0.4)} c={B.red} w={16} />}
    </g>
  );
};
const Again: S = ({t}) => {
  const a = S0('again'), b = L[17].start, tag = up(t, a + 1.25), two = up(t, a + 2.2), run = prog(t, b - 0.05, b + 2.7, (x) => x), sw = Math.sin(t * 2.6) * 5;
  return (
    <g><Floor />
      <G x={540} y={1356} s={0.92} o={lerp(1, 0.55, prog(t, b - 0.2, b + 0.2))}><Tower w={5} /></G>
      <g transform={`translate(540 760) rotate(${sw}) scale(${tag})`}><path d="M0 0 L-60 70 M0 0 L60 70" {...ln} strokeWidth={5} /><rect x={-210} y={70} width={420} height={170} rx={10} fill={B.paper} stroke={B.red} strokeWidth={11} /><T x={0} y={194} size={116} c={B.red}>للبيع</T></g>
      <Stamp x={800} y={700} k={two} w={320} size={80} r={10} c={B.deep} bg={B.gold}>تاني!</Stamp>
      {run <= 0 && <G x={230} y={1376} s={0.94}><Man who="lus" mood="sly" look={0.6} l={[-120, -190]} r={[170, -430 + Math.sin(t * 5) * 14]} talk={0} blink={blink(t)} /></G>}
      {run > 0 && <g>
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${lerp(230, 1400, run) - 150 - i * 34} ${1010 + i * 46} h${-90 - (i % 3) * 50}`} stroke={B.pale} strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
        <G x={lerp(230, 1500, run)} y={1376 - Math.abs(Math.sin(t * 15)) * 34} s={0.98}><Man who="lus" mood="o" look={-1} walk={t * 15} tilt={14} l={[-150, -300 + Math.sin(t * 15) * 60]} r={[150, -260]} back={undefined}><g transform={`translate(150 -190) rotate(${Math.sin(t * 15) * 16}) scale(0.85)`}><Case /></g></Man></G>
        {run > 0.12 && <G x={lerp(-560, 1080, clamp01((run - 0.12) / 0.88))} y={1376 - Math.abs(Math.sin(t * 14 + 1)) * 30} s={0.98}><Man who="cop" mood="mad" look={1} walk={t * 14 + 1} tilt={12} l={[-140, -260]} r={[190, -410]} talk={Math.sin(t * 20)} /></G>}
        <Bubble x={lerp(40, 660, prog(t, b + 0.5, b + 2.5, (x) => x))} y={560} w={330} h={150} k={up(t, b + 0.75)} tail={[-60, 170]} size={84}>اقف!</Bubble></g>}
    </g>
  );
};
const SKY = Array.from({length: 11}, (_, i) => ({x: 70 + i * 86, h: 260 + rand(i + 3) * 420}));
const Caught: S = ({t}) => {
  const a = S0('caught'), b = L[19].start, c = L[20].start - 0.18, cuff = up(t, a + 0.55), k = prog(t, a - 0.45, a + 0.8, (x) => x);
  if (t >= c) {
    const y = up(t, c + 0.05), n = Math.min(20, Math.floor(clamp01((t - c - 0.25) / 1.0) * 20 + 0.001)), bars = prog(t, c + 1.25, c + 1.6, easeIn);
    return <g>
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M-60 ${1210 + i * 48} ${Array.from({length: 10}, () => 'q32 -26 64 0 t64 0').join(' ')}`} transform={`translate(${-((t * (30 + i * 12)) % 128)} 0)`} fill="none" stroke={i % 2 ? B.pale : B.line} strokeWidth={5} />)}
      <G x={540} y={1200} k={y}><path d="M-440 0 Q-400 -120 -260 -140 Q-160 -210 0 -196 Q200 -210 280 -140 Q410 -110 440 0Z" fill={B.dark} {...ln} /><path d="M-250 -146 V-330 H250 V-146Z" fill={B.deep} {...ln} /><path d="M-280 -330 H280 V-362 H-280Z" fill={B.deep} {...ln} />{Array.from({length: 9}, (_, i) => <g key={i}>{[-300, -236].map((q) => <rect key={q} x={-230 + i * 53} y={q} width={28} height={40} fill={(i + q) % 3 ? B.gold : B.dark} stroke={B.line} strokeWidth={3} />)}</g>)}<path d="M-340 -120 V-420 h50 V-130" fill={B.deep} {...ln} /><path d={`M-315 -440 L700 ${-760 + Math.sin(t * 1.6) * 260} V${-560 + Math.sin(t * 1.6) * 260}Z`} fill={B.gold} opacity={0.18} /><circle cx={-315} cy={-440} r={22} fill={B.gold} /></G>
      <T x={540} y={1130} size={60} c={B.line}>ألكتراز</T>
      <G x={540} y={600}><rect x={-370} y={-140} width={740} height={250} fill={B.paper} stroke={B.dark} strokeWidth={7} />{Array.from({length: n}, (_, i) => { const g = Math.floor(i / 5), m = i % 5, x = 300 - g * 170; return <path key={i} d={m < 4 ? `M${x - m * 26} -104 v110` : `M${x + 20} -20 L${x - 98} -80`} stroke={B.red} strokeWidth={9} strokeLinecap="round" />; })}<T x={0} y={86} size={64} c={B.ink}>{`${n} سنة`}</T></G>
      {bars > 0 && <g transform={`translate(0 ${lerp(-1100, 0, bars)})`}>{[110, 325, 540, 755, 970].map((x) => <path key={x} d={`M${x} 330 V1440`} stroke={B.dark} strokeWidth={22} opacity={0.75} />)}</g>}</g>;
  }
  const mag = prog(t, b - 0.3, b + 0.35, easeInOut), mx = lerp(1300, 560, mag) + Math.sin(t * 2.4) * 40, fake = up(t, b + 1.25);
  return (
    <g><Floor k={k * 2} />{SKY.map((s, i) => <g key={i}><D d={`M${s.x} 1356 V${1356 - s.h} H${s.x + 72} V1356${i === 5 ? ` M${s.x + 36} ${1356 - s.h} v-110` : ''}`} k={clamp01(k * 2.2 - i * 0.1)} w={5} />{Array.from({length: Math.floor(s.h / 60)}, (_, r) => <D key={r} d={`M${s.x + 14} ${1356 - s.h + 30 + r * 56} h44`} k={clamp01(k * 3 - 1 - r * 0.1)} c={B.mid} w={6} />)}</g>)}
      <g opacity={1 - mag}><T x={540} y={520} size={84} o={clamp01(up(t, a + 0.4))}>نيويورك 1935</T></g>
      <G x={350} y={1376} s={1.1}><Man who="cop" mood="flat" look={1} l={[-120, -190]} r={[150, -250]} blink={blink(t, 1)} /></G>
      <G x={700} y={1376} s={1.1}><Man who="lus" mood="sad" look={-0.6} l={[-120, -240]} r={[-34, -240]} blink={blink(t)}><G x={-77} y={-240} k={cuff}><circle cx={-38} r={32} fill="none" stroke={B.gold} strokeWidth={13} /><circle cx={42} r={32} fill="none" stroke={B.gold} strokeWidth={13} /><path d="M-8 0 H12" stroke={B.gold} strokeWidth={12} /></G></Man></G>
      {mag > 0 && <g><g opacity={mag}><rect x={-20} y={350} width={1120} height={1070} fill={B.blue} /></g>
        {[[330, 640, -12], [760, 720, 9], [390, 1010, 6], [770, 1100, -8]].map(([x, y, r], i) => <G key={i} x={x} y={y} r={r} s={2} k={up(t, b - 0.15 + i * 0.09)}><Bill c={i % 2 ? '#DDEBD2' : B.paper} /></G>)}
        <G x={mx} y={880} s={1}><circle r={215} fill={B.paper} /><text y={95} textAnchor="middle" fontFamily={RQ} fontWeight={700} fontSize={280} fill={B.ink} transform={`rotate(${Math.sin(t * 3) * 4})`}>$</text><circle r={215} fill="rgba(159,196,238,0.22)" stroke={B.line} strokeWidth={26} /><path d="M152 152 L330 330" stroke={B.line} strokeWidth={50} strokeLinecap="round" /><path d="M-140 -90 Q-90 -160 -10 -170" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" /></G>
        <Stamp x={540} y={1240} k={fake} w={460} size={130} r={-8}>مزوّر</Stamp></g>}
    </g>
  );
};
const Form: S = ({t}) => {
  const a = S0('form'), b = L[22].start, c = L[23].start, p = prog(t, a - 0.45, a + 0.3, easeOut), z = prog(t, b, b + 1.5, easeInOut), txt = 'بيّاع تحت التمرين', n = Math.floor(clamp01((t - c) / 1.5) * txt.length + 0.001), q = up(t, c + 1.75);
  return (
    <g transform={`translate(${lerp(0, -140, z)} ${lerp(0, -330, z)}) scale(${lerp(1, 1.26, z)})`}>
      <g transform={`translate(540 ${lerp(1900, 880, p)}) rotate(${lerp(6, -1.5, p)})`}>
        <rect x={-390} y={-480} width={780} height={960} fill={B.paper} stroke={B.dark} strokeWidth={7} /><rect x={-366} y={-456} width={732} height={912} fill="none" stroke={B.ink} strokeWidth={3} />
        <T x={0} y={-360} size={84} c={B.ink}>شهادة وفاة</T><path d="M-330 -320 H330" stroke={B.ink} strokeWidth={6} />
        {['الاسم', 'المكان', 'السنة'].map((s, i) => <g key={s}><T x={330} y={-230 + i * 100} size={50} c={B.ink} anchor="start" w={600}>{s}</T><path d={`M170 ${-222 + i * 100} H-330`} stroke={B.ink} strokeWidth={3} /><T x={-80} y={-234 + i * 100} size={48} c={B.deep} w={600} o={clamp01((t - a - 0.3 - i * 0.25) * 4)}>{['فيكتور لوستيج', 'الولايات المتحدة', '1947'][i]}</T></g>)}
        <rect x={-346} y={94} width={692} height={226} fill={z > 0 ? 'rgba(255,210,122,0.4)' : 'none'} stroke={B.ink} strokeWidth={5} /><T x={324} y={160} size={50} c={B.ink} anchor="start" w={600}>الوظيفة</T>
        {n > 0 && <T x={0} y={268} size={80} c={B.red}>{txt.slice(0, n)}</T>}
        {n === 0 && t > b + 0.7 && Math.floor(t * 4) % 2 === 0 && <path d="M180 208 V280" stroke={B.red} strokeWidth={8} />}
        <g opacity={0.55}><path d="M-300 420 q40 -60 80 -10 t80 -20 t70 20" fill="none" stroke={B.deep} strokeWidth={7} strokeLinecap="round" /></g>
      </g><Ring x={540} y={1120} rx={360} ry={130} k={clamp01(q)} />
    </g>
  );
};
const Ask: S = ({t}) => {
  const a = S0('ask'), k = up(t, a - 0.2), pr = up(t, L[25].start + 0.45), re = prog(t, a - 0.3, a + 2.6, (x) => x);
  return (
    <g><Floor />
      <G x={540} y={1356} s={0.94} o={0.8}><Tower w={5} ghost off={(i) => { const u = easeOut(clamp01(re * 3.2 - (9 - i) * 0.22)); return u <= 0 ? null : {x: 0, y: -(1 - u) * 520, o: u}; }} /></G>
      <G x={540} y={1470} s={1.34} k={clamp01(k)}><Man who="lus" mood={pr > 0.3 ? 'smile' : 'sly'} look={0} talk={say(t, 24) || say(t, 25)} l={[-160, -250]} r={pr > 0 ? [160, -270] : [120, -200]} tilt={Math.sin(t * 2) * 1.5} blink={blink(t)}>
        <g transform={`translate(0 -190) rotate(-3)`}><rect x={-150} y={-54} width={300} height={104} rx={10} fill={B.paper} stroke={B.red} strokeWidth={8} /><T x={0} y={16} size={50} c={B.ink}>تحت التمرين</T>{pr > 0 && <D d="M-130 -2 H130" k={wipe(t, L[25].start + 0.4, 0.35)} c={B.red} w={10} />}</g></Man></G>
      <G x={250} y={620} k={pr} r={-6}><path d="M-150 -70 H150 V70 H-150Z" fill={B.gold} stroke={B.dark} strokeWidth={7} /><T x={0} y={24} size={78} c={B.ink}>بيّاع أول؟</T></G>
      {pr > 0 && <G x={840} y={640} k={pr}><path d={`M0 ${90 + Math.sin(t * 6) * 8} V-60 M-60 0 L0 -70 L60 0`} fill="none" stroke={B.gold} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" /></G>}
    </g>
  );
};

const SC: [S, string, string, number][] = [
  [Hook, 'برجُ إيفل للبيع', 'Eiffel Tower for Sale', 90], [Paris, 'باريس، 1925', 'Paris, 1925', 100], [Letter, 'الختمُ المزيّف', 'The Fake Seal', 96], [Flaw, 'المزاد السرّي', 'The Secret Sale', 96], [Bait, 'بلع الطُّعم', 'He Took the Bait', 100],
  [Shame, 'صمتُ الضحية', 'The Silent Victim', 98], [Again, 'المحاولةُ الثانية', 'The Second Try', 92], [Caught, 'النهاية في ألكتراز', 'Alcatraz', 86], [Form, 'خانةُ الوظيفة', 'Occupation', 100], [Ask, 'هل يستحق الترقية؟', 'Worth a Promotion?', 84],
];
const POS: [number, number][] = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [2, 2], [2, 1], [2, 0], [3, 0]];
const PX = 1240, PY = 1500;
const IN = IDS.map((s, i) => (i === 0 ? -9 : i === 1 ? tl.ident.start + 0.7 : (S0(s) + S1(IDS[i - 1])) / 2 - 0.05));

export const EiffelSale: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts('700 80px "Reem Kufi"');
  const cur = IN.reduce((k, s, i) => (t >= s - 0.26 ? i : k), 0), k = cur < 2 ? 1 : prog(t, IN[cur] - 0.26, IN[cur] + 0.36, easeInOut), from = POS[Math.max(0, cur - 1)], to = POS[cur];
  const cx = lerp(from[0], to[0], k) * PX + 540, cy = lerp(from[1], to[1], k) * PY + 960, z = (1 - 0.16 * Math.sin(k * Math.PI)) * (1 + 0.012 * Math.sin(t * 0.7)), rot = Math.sin(k * Math.PI) * (cur % 2 ? 2.4 : -2.4);
  const [, ar, en, size] = SC[cur], a = cur === 0 ? -2 : IN[cur], tk = prog(t, a, a + 0.4, easeOut), end = S1('ask') + 0.3;
  const zone = (i: number) => { const Z = SC[i][0]; return <g key={i} transform={`translate(${POS[i][0] * PX} ${POS[i][1] * PY})`}><Z t={t} /></g>; };
  return (
    <AbsoluteFill style={{background: B.blue}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        <defs><pattern id="g1" width={40} height={40} patternUnits="userSpaceOnUse"><path d="M40 0 H0 V40" fill="none" stroke={B.mid} strokeWidth={1.5} opacity={0.42} /></pattern><pattern id="g2" width={200} height={200} patternUnits="userSpaceOnUse"><path d="M200 0 H0 V200" fill="none" stroke={B.pale} strokeWidth={2.5} opacity={0.3} /></pattern></defs>
        <g transform={`translate(540 960) rotate(${rot}) scale(${z}) translate(${-cx} ${-cy})`}>
          <rect x={-1200} y={-1200} width={7400} height={7400} fill="url(#g1)" /><rect x={-1200} y={-1200} width={7400} height={7400} fill="url(#g2)" />
          {k < 1 && zone(cur - 1)}{zone(cur)}
        </g>
        <rect x={0} y={0} width={W} height={352} fill={B.blue} /><rect x={0} y={1428} width={W} height={H - 1428} fill={B.deep} />
        <path d="M0 352 H1080 M0 1428 H1080" {...ln} strokeWidth={5} /><rect x={54} y={96} width={972} height={232} fill={B.deep} {...ln} /><path d="M250 96 V328" {...ln} strokeWidth={4} />
        <G x={152} y={316} s={0.205}><Tower w={12} ghost off={(i) => { const u = prog(t, (IN[i + 1] ?? 999) - 0.1, (IN[i + 1] ?? 999) + 0.6, easeIn), back = cur === 9 ? easeOut(clamp01((t - IN[9]) * 1.3 - (9 - i) * 0.22)) : 0; return cur === 9 && back > 0 ? {x: 0, y: -(1 - back) * 300, o: back} : u >= 1 ? null : {x: 0, y: -u * 500, o: 1 - u}; }} /></G>
        <T x={638} y={216} size={size * lerp(0.7, 1, tk)} o={tk}>{ar}</T><text x={638} y={290} textAnchor="middle" fontFamily={RQ} fontWeight={600} fontSize={42} letterSpacing={2} fill={B.gold} opacity={tk}>{en}</text>
        <T x={990} y={1890} size={34} c={B.pale} anchor="start" w={600}>{`لوحة ${cur + 1} من 10`}</T><path d="M70 1840 H1010" stroke={B.mid} strokeWidth={3} />
      </svg>
      <Captions t={t} lines={L} y={1490} plate={B.paper} ink={B.ink} hot="#D43A2A" border={`5px solid ${B.dark}`} />
      {t > end && <div style={{position: 'absolute', left: 0, right: 0, top: 1478, textAlign: 'center', fontFamily: 'Rakkas, serif', color: B.line, fontSize: 104, lineHeight: 1.15, opacity: prog(t, end, end + 0.4)}}>باعوا الهوا<div style={{fontFamily: SF.display, fontSize: 46, color: B.gold}}>@mishirytv</div></div>}
      <Img src={staticFile('tarboush/paper.jpg')} style={{position: 'absolute', width: W, height: H, mixBlendMode: 'multiply', opacity: 0.55}} />
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={f} opacity={0.14} />
    </AbsoluteFill>
  );
};
