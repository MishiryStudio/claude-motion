import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import tl from '../../../thinair/e06.json';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, SeasonGrain, SF, useSeasonFonts} from '../../tarboush/kit';
import {Ident} from '../kit';
import {B, Brush, Bust, Defs, Frame, G, HEX, P, Painted, Pig, T, Vermeer} from './art';
import '@fontsource/katibeh/arabic-400.css';
import '@fontsource/katibeh/latin-400.css';
import '@fontsource/playfair-display/latin-700.css';

export const E06 = tl;
const FPS = tl.fps, W = 1080, H = 1920, L = tl.lines, IDS = [...new Set(L.map((l) => l.scene))];
const S0 = (s: string) => L.find((l) => l.scene === s)!.start;
const S1 = (s: string) => L.filter((l) => l.scene === s).slice(-1)[0].end;
const up = (t: number, a: number) => sp(t * FPS, a, {damping: 12, stiffness: 180, mass: 0.7}, FPS);
const say = (t: number, i: number) => (t > L[i].start && t < L[i].end ? 0.5 + Math.sin(t * 21) * 0.5 : 0);
const blink = (t: number, s = 0) => clamp01(1 - Math.abs(((t + s) % 2.9) - 0.1) / 0.09);
const lin = (x: number) => x;
type S = React.FC<{t: number}>;
const IN = IDS.map((s, i) => (i === 0 ? -9 : i === 1 ? tl.ident.start + 0.7 : (S0(s) + S1(IDS[i - 1])) / 2 - 0.05));
const BG: React.FC<{c: Pig; floor?: Pig; y?: number}> = ({c, floor, y = 1420}) => <><P d="M-20 -20 H1100 V1940 H-20Z" c={c} big />{floor && <P d={`M-20 ${y} H1100 V1940 H-20Z`} c={floor} big />}</>;
const Label: React.FC<{x: number; y: number; k: number; w: number; h?: number; c?: Pig; tc?: Pig; size?: number; r?: number; en?: string; children: string}> = ({x, y, k, w, h = 130, c = 'cream', tc = 'umber', size = 110, r = 0, en, children}) => <G x={x} y={y} k={k} r={r}><path d={`M${-w / 2 + 10} ${-h / 2 + 14} h${w} v${h} h${-w}Z`} fill="#0c0704" opacity={0.45} /><P d={`M${-w / 2} ${-h / 2} Q0 ${-h / 2 - 12} ${w / 2} ${-h / 2 + 4} L${w / 2 - 6} ${h / 2} Q0 ${h / 2 + 10} ${-w / 2 + 6} ${h / 2 - 4}Z`} c={c} /><T y={en ? -h / 2 + size * 0.74 : size * 0.3} size={size} c={HEX[tc]}>{children}</T>{en && <T en y={h / 2 - 14} size={size * 0.38} c={HEX[tc]}>{en}</T>}</G>;
/** A word laid down in one stroke, right to left. */
const Word: React.FC<{id: string; x: number; y: number; w: number; size: number; k: number; c: Pig; children: string}> = ({id, x, y, w, size, k, c, children}) => k <= 0 ? null : <g><clipPath id={id}><rect x={x + w / 2 - w * k} y={y - size * 1.1} width={w * k + 20} height={size * 1.8} /></clipPath><g clipPath={`url(#${id})`}><T x={x} y={y} size={size} c={c}>{children}</T></g>{k < 1 && <Brush x={x + w / 2 - w * k} y={y - size * 0.1 + Math.sin(k * 26) * size * 0.2} c={c} s={0.8} />}</g>;
const Easel: React.FC = () => <g><B d="M-150 420 L-40 -420 M150 420 L40 -420 M0 -440 V300" c="brown" w={30} /><B d="M-250 252 H250" c="ochre" w={34} /></g>;
const Palette: React.FC = () => <g><P d="M-90 10 Q-100 -60 0 -62 Q100 -56 96 6 Q90 56 20 46 Q-10 40 -20 56 Q-80 66 -90 10Z" c="ochre" />{(['red', 'yellow', 'blue', 'white', 'green'] as Pig[]).map((c, i) => <circle key={c} cx={-58 + i * 30} cy={-26 + (i % 2) * 16} r={14} fill={`url(#o-${c})`} />)}</g>;

const Hook: S = ({t}) => {
  const b = L[1].start, j = t > b ? Math.sin(t * 13) * 6 : 0;
  return <g><BG c="brown" floor="umber" y={1420} /><P d="M0 380 L640 420 L1080 1500 H200Z" c="ochre" o={0.35} big />
    <G x={215} y={1160} s={0.9}><Bust who="judge" mood={t > b ? 'o' : 'flat'} look={0.8} blink={blink(t, 1)} l={[-150, -20]} r={[150, -40]} /></G>
    <P d="M-20 1120 H430 V1500 H-20Z" c="brown" /><P d="M-20 1100 H450 V1142 H-20Z" c="ochre" /><B d="M60 1190 V1440 M200 1190 V1440 M340 1190 V1440" c="umber" w={16} />
    <G x={985} y={1440} s={1.08}><Bust who="cop" mood="flat" look={-0.8} blink={blink(t, 2)} l={[-150, 0]} r={[150, 0]} /></G>
    <G x={645 + j} y={1490} s={1.28}><Bust who="han" mood="plead" look={-0.8 + Math.sin(t * 3) * 0.2} talk={say(t, 0) || say(t, 1)} blink={blink(t)} l={[-120, -190]} bend={[1.3, -1]} r={[140, -470 + Math.sin(t * 6) * 10]} rh={<Brush x={0} y={-40} c="red" s={0.5} r={196} />} tilt={Math.sin(t * 5) * 4} /></G>
    <P d="M400 1370 H1100 V1414 H400Z" c="ochre" /><P d="M400 1410 H1100 V1500 H400Z" c="umber" /><B d="M480 1420 V1500 M620 1420 V1500 M760 1420 V1500 M900 1420 V1500 M1040 1420 V1500" c="brown" w={18} />
    <Word id="wh" x={540} y={600} w={760} size={250} k={prog(t, b + 0.05, b + 0.75, easeInOut)} c="yellow">أنا مزوِّر!</Word>
  </g>;
};
const Mill: React.FC<{t: number}> = ({t}) => <g><P d="M-90 330 L-56 -120 H56 L90 330Z" c="brown" /><P d="M10 -120 H56 L90 330 H30Z" c="umber" /><P d="M-70 -110 Q0 -210 70 -110Z" c="red" /><P d="M-22 330 V230 Q0 200 22 230 V330Z" c="black" /><g transform={`translate(0 -110) rotate(${t * 40})`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><B d="M0 0 V-270" c="umber" w={14} /><P d="M8 -60 H62 V-262 H8Z" c="cream" /><B d="M8 -110 H62 M8 -160 H62 M8 -210 H62 M35 -60 V-262" c="ochre" w={6} /></g>)}</g></g>;
const Goering: S = ({t}) => {
  const b = L[3].start, c = L[4].start, d = L[5].start, w2 = prog(t, c - 0.3, c + 0.5, easeInOut), fr = up(t, d + 0.05), peace = prog(t, b, b + 0.7, easeOut);
  return <g>{w2 < 1 && <g><BG c="sky" floor="green" y={1160} />{[[250, 560], [720, 500], [930, 690]].map(([x, y], i) => <B key={i} d={`M${x - 130 + t * 6} ${y} q70 -60 130 -20 q60 -50 130 20`} c="white" w={74} o={0.9} />)}<path d="M-20 1160 H1100 V1420 H-20Z" fill="url(#o-green)" />{Array.from({length: 8}, (_, i) => <B key={i} d={`M-20 ${1240 + i * 36} H1100`} c={(['red', 'yellow', 'green', 'blueL'] as Pig[])[i % 4]} w={24} />)}<G x={330} y={930} s={1.12}><Mill t={t} /></G>
      <Label x={815} y={570} k={up(t, L[2].start + 1.4)} w={400} h={170} size={150} r={-3}>1945</Label>
      {peace > 0 && [0, 1, 2, 3].map((i) => { const u = t - b - i * 0.12; return u > 0 ? <g key={i} transform={`translate(${560 + i * 100 + u * 130} ${1100 - u * 210 - i * 30}) scale(${0.9})`}><B d={`M-46 ${Math.sin(t * 16 + i) * 30} Q-10 -14 0 0 Q10 -14 46 ${Math.sin(t * 16 + i) * 30}`} c="white" w={20} /></g> : null; })}</g>}
    <Painted id="gg" k={w2} x={40} y={300} w={1000} h={1300} rows={6} c="red" tool={2}><BG c="red" floor="umber" y={1330} /><P d="M-20 380 H1100 V430 H-20Z" c="ochre" />
      {[[120, 1180, 210, 260], [70, 940, 170, 210], [960, 1200, 230, 250], [990, 930, 180, 220]].map(([x, y, a, h], i) => <G key={i} x={x} y={y} r={(i % 2) * 6 - 3}><Frame w={a} h={h} t={22} bg={(['blue', 'green', 'brown', 'sky'] as Pig[])[i]} /></G>)}
      <G x={fr > 0 ? lerp(540, 320, clamp01(fr)) : 540} y={1470} s={1.36}><Bust who="nazi" mood={t > d ? 'smile' : 'flat'} look={t > d ? 0.8 : Math.sin(t * 1.6) * 0.6} blink={blink(t)} l={[-130, -90]} bend={[1.4, -1]} r={t > d ? [230, -210] : [130, -90]} /></G>
      <Label x={540} y={560} k={up(t, c + 0.75) * (t < d ? 1 : 0)} w={430} h={196} size={116} en="Hermann Göring">جورينج</Label>
      <G x={790} y={970} k={fr} s={0.88} r={3}><Frame w={460} h={580}><Vermeer /></Frame></G><Label x={790} y={1372} k={up(t, d + 0.7)} w={330} h={140} size={84} en="Vermeer">فيرمير</Label></Painted></g>;
};
const Charge: S = ({t}) => {
  const b = L[7].start, c = L[8].start, d = L[9].start, li = prog(t, b, b + 0.6, easeOut), dk = prog(t, d, d + 1.4);
  return <g><BG c="brown" floor="umber" y={1420} />
    <P d="M330 440 L750 440 L1000 1480 H80Z" c="ochre" o={0.35 * li * (1 - dk * 0.8)} big />
    {dk > 0 && <g opacity={dk * 0.8} transform={`translate(${lerp(300, 0, dk)} 0)`}><path d="M690 1500 V470 H1000 V560 M690 600 L800 470" fill="none" stroke={HEX.black} strokeWidth={46} strokeLinecap="round" /></g>}
    <G x={540} y={1480} s={1.5}><Bust who="han" mood={t > d ? 'o' : t > c ? 'sad' : 'flat'} look={t > d ? 0.9 : Math.sin(t * 1.8) * 0.5} blink={blink(t)} l={[-150, 0]} r={[150, 0]} tilt={t > d ? Math.sin(t * 24) * 1.5 : 0} /></G>
    {li < 1 && <g opacity={1 - li}><path d="M200 1500 Q200 1040 420 1020 L410 860 Q400 680 540 680 Q680 680 670 860 L660 1020 Q880 1040 880 1500Z" fill={HEX.black} /><T x={540} y={920} size={300} c="yellow">؟</T></g>}
    <Label x={540} y={560} k={up(t, b + 0.35) * (t < c ? 1 : 0)} w={620} h={190} size={120} en="Han van Meegeren">هان فان ميخرن</Label>
    <Label x={540} y={560} k={up(t, c + 0.6) * (t < d ? 1 : 0)} w={760} h={190} size={124} c="red" tc="cream" en="Collaboration with the Enemy">التعاون مع العدو</Label>
    <Word id="wd" x={330} y={590} w={500} size={190} k={prog(t, d + 1.0, d + 1.6, easeInOut)} c="cream">الإعدام؟</Word>
  </g>;
};
const Price: S = ({t}) => {
  const a = L[10].start, b = L[11].start, n = Math.round(1650 * prog(t, b, b + 1.6, easeOut)), pl = clamp01((t - b) / 2);
  return <g><BG c="green" floor="brown" y={1330} />
    <G x={540} y={850} s={0.98} r={Math.sin(t * 1.4) * 0.8}><path d="M0 -480 L-200 -330 M0 -480 L200 -330" stroke={HEX.umber} strokeWidth={8} /><Frame w={460} h={580}><Vermeer /></Frame></G>
    <G x={830} y={1080} k={up(t, a + 0.35)} r={-10 + Math.sin(t * 3) * 3}><P d="M-160 0 L-110 -80 H170 V80 H-110Z" c="cream" /><circle cx={-112} r={14} fill={HEX.umber} /><T x={34} y={28} size={92} c={HEX.red}>على الورق</T></G>
    {Array.from({length: 46}, (_, i) => { const u = clamp01((t - b - i * 0.035) / 0.4), row = Math.floor(i / 12), x = 130 + (i % 12) * 74 + (row % 2) * 34; return t > b + i * 0.035 ? <g key={i} transform={`translate(${x} ${lerp(500, 1440 - row * 44, u * u)})`}><ellipse rx={46} ry={22} fill="url(#o-ochre)" cy={8} /><ellipse rx={46} ry={22} fill="url(#o-yellow)" /></g> : null; })}
    <Label x={540} y={560} k={up(t, b - 0.05)} w={820} h={200} size={150} c="cream" tc="red" en="1,650,000 Guilders">{`${(n * 1000).toLocaleString('en-US')} جيلدر`}</Label>{pl < 0 && null}
  </g>;
};
const Confess: S = ({t}) => {
  const a = L[12].start, b = L[13].start, c = L[14].start, sw = Math.sin(t * 1.9) * 5, no = prog(t, b + 0.55, b + 0.95, easeIn), sg = prog(t, c + 0.15, c + 1.1, easeInOut);
  return <g><BG c="umber" floor="black" y={1420} />
    <g transform={`rotate(${sw} 540 300)`}><path d="M540 300 V470" stroke={HEX.black} strokeWidth={12} /><P d="M440 560 Q460 460 540 460 Q620 460 640 560Z" c="green" /><path d="M450 562 L120 1500 H960 L630 562Z" fill="#F6D27A" opacity={0.16} /><ellipse cx={540} cy={566} rx={70} ry={22} fill="#FFE9AE" /></g>
    <G x={270} y={1480} s={1.3}><Bust who="han" mood={t > c ? 'smile' : 'plead'} look={0.8} talk={say(t, 12) || say(t, 13) || say(t, 14)} blink={blink(t)} l={[-130, 0]} r={t > c ? [110, -160] : [200, -200]} bend={[1, t > c ? -1.5 : -1]} tilt={Math.sin(t * 5) * 3} /></G>
    {t < b - 0.15 ? <G x={840} y={1480} s={1.22} o={1 - prog(t, b - 0.4, b - 0.15)}><Bust who="fedora" mood="flat" look={-0.8} blink={blink(t, 1)} l={[-170, -90]} r={[150, 0]} lh={<G r={-8}><P d="M-60 -84 H64 V60 H-60Z" c="cream" /><B d="M-40 -56 h80 M-40 -28 h80 M-40 0 h50" c="grey" w={8} /></G>} /></G> : null}
    <G x={790} y={1000} k={up(t, b - 0.2)} s={0.9}><Frame w={460} h={580}><Vermeer sign={<g><P d="M-216 212 H216 V282 H-216Z" c="cream" /><T en y={266} size={58} c={HEX.umber}>Vermeer</T><B d="M-150 250 L150 236" c="red" w={20} k={no} />{sg > 0 && <g><clipPath id="sg"><rect x={-222} y={206} width={444 * sg} height={84} /></clipPath><g clipPath="url(#sg)"><P d="M-222 206 H222 V290 H-222Z" c="yellow" /><T en y={268} size={54} c={HEX.red}>Van Meegeren</T></g>{sg < 1 && <Brush x={-222 + 444 * sg} y={262} c="red" s={0.7} />}</g>}</g>} /></Frame></G>
  </g>;
};
const Prove: S = ({t}) => {
  const a = L[15].start, b = L[16].start, c = L[17].start, k = prog(t, b, c + 2.0, lin), hx = 60 + Math.sin(k * 60) * 70;
  return <g><BG c="ochre" floor="brown" y={1400} /><P d="M-20 430 H300 V1040 H-20Z" c="sky" /><B d="M-20 730 H300 M140 430 V1040" c="cream" w={18} /><P d="M-20 1040 L300 1040 L760 1480 H200Z" c="yellow" o={0.4} />
    {t > c - 0.4 && [0, 1, 2, 3].map((i) => <G key={i} x={210 + i * 225} y={lerp(1500, 1010, up(t, c - 0.3 + i * 0.12)) + (i % 2) * 26} s={0.84}><Bust who={(['fedora', 'cop', 'buyer', 'cop'] as const)[i]} mood={(['mad', 'flat', 'o', 'flat'] as const)[i]} look={i < 2 ? 0.7 : -0.3} blink={blink(t, i)} l={[70, -130]} r={[-70, -100]} bend={[-1, 1]} /></G>)}
    <G x={760} y={1060} s={0.92}><Easel /><P d="M-226 -286 H226 V246 H-226Z" c="white" /><g transform="translate(0 -20) scale(0.96 0.9)"><Painted id="pv" k={k} x={-190} y={-270} w={380} h={540} rows={9} tool={0}><Vermeer /></Painted></g></G>
    <G x={350} y={1500} s={1.34}><Bust who="han" mood="smile" look={t > c && t % 3 > 2 ? -0.6 : 0.8} blink={blink(t)} l={[-60, -90]} bend={[1.4, -0.6]} lh={<G s={1.1}><Palette /></G>} r={[150 + hx * 0.7, -330 + k * 170]} rh={<Brush x={30} y={-40} c={(['blue', 'yellow', 'red'] as Pig[])[Math.floor(t * 1.5) % 3]} s={0.5} r={244} />} tilt={Math.sin(t * 3) * 2} /></G>
    <Label x={540} y={560} k={up(t, a + 0.1) * (t < b + 0.2 ? 1 : 0)} w={440} h={150} size={130} c="red" tc="cream">أثبت ذلك!</Label>
  </g>;
};
const Verdict: S = ({t}) => {
  const a = L[18].start, b = L[19].start, x = prog(t, a + 1.0, a + 1.6, easeInOut), f = prog(t, a + 1.7, a + 2.5, easeInOut), h = Math.max(0, 1 - Math.abs(t - b - 0.35) / 0.18);
  return <g><BG c="brown" floor="umber" y={1290} /><P d="M200 470 H880 V1290 H200Z" c="umber" o={0.7} />
    <G x={540} y={1240} s={1.3}><Bust who="judge" mood="flat" look={Math.sin(t * 2) * 0.4} talk={say(t, 19)} blink={blink(t)} l={[-160, -30]} r={[190, lerp(-250, -70, h)]} rh={<g transform={`rotate(${lerp(-30, 30, h)})`}><B d="M0 30 V-110" c="ochre" w={16} /><P d="M-62 -160 H62 V-96 H-62Z" c="brown" /><B d="M-40 -160 V-96 M40 -160 V-96" c="yellow" w={9} /></g>} /></G>
    <P d="M-20 1200 H1100 V1500 H-20Z" c="brown" /><P d="M-20 1184 H1100 V1222 H-20Z" c="ochre" />
    {t < b - 0.1 ? <G x={540} y={1330}><P d="M-430 -90 H430 V90 H-430Z" c="cream" /><T y={42} size={170} c={HEX.black}>خيانة</T><B d="M-250 20 L250 -20" c="red" w={34} k={x} />{f > 0 && <Painted id="vd" k={f} x={-400} y={-100} w={800} h={200} rows={2} c="yellow" tool={1.1}><P d="M-450 -104 H450 V104 H-450Z" c="yellow" /><T y={46} size={180} c="red">تزوير</T></Painted>}</G>
      : <Label x={540} y={1330} k={up(t, b + 0.35)} w={620} h={224} size={140} c="cream" tc="red" en="One Year in Prison">سنةٌ واحدة</Label>}
  </g>;
};
const Death: S = ({t}) => {
  const a = L[20].start, b = L[21].start, out = prog(t, a + 1.6, a + 1.9), gone = prog(t, a + 0.2, a + 1.5, easeInOut);
  return <g><BG c="grey" floor="umber" y={1330} /><P d="M640 430 H980 V900 H640Z" c="sky" /><B d="M640 660 H980 M810 430 V900" c="greyL" w={18} />{Array.from({length: 20}, (_, i) => { const u = (t * 0.22 + rand(i)) % 1; return <circle key={i} cx={650 + rand(i + 9) * 320 + Math.sin(t + i) * 8} cy={440 + u * 450} r={7} fill={HEX.white} opacity={0.9} />; })}
    <G x={380} y={1030} s={1.05}><Easel /><P d="M-240 -300 H240 V244 H-240Z" c="white" /><g opacity={0.9 * (1 - gone * 0.85)}><G x={0} y={226} s={0.84}><Bust who="han" mood="flat" look={0} l={[-120, -10]} r={[120, -10]} /></G></g></G>
    <G x={830} y={1420}><B d="M-110 0 V-190 M110 0 V-190 M-130 -190 H130 M96 -190 V-430 M-96 -190 V-430 M-96 -400 H96 M-96 -310 H96" c="brown" w={26} /><G x={0} y={-226} r={-4}><Palette /></G></G>
    <G x={560} y={1440}><P d="M-26 0 V-110 H26 V0Z" c="cream" /><P d="M-70 -6 H70 L54 22 H-54Z" c="ochre" />{out < 1 ? <g opacity={1 - out}><path d={`M0 -112 Q-26 -140 0 -${196 + Math.sin(t * 15) * 8} Q26 -140 0 -112Z`} fill="#F7B53C" /><circle cy={-150} r={150} fill="url(#lamp)" opacity={0.7} /></g> : <B d={`M0 -120 q${26 + Math.sin(t * 2) * 10} -60 0 -120 q-30 -60 ${Math.sin(t * 1.5) * 16} -120`} c="greyL" w={12} o={Math.max(0, 0.8 - (t - a - 1.9) * 0.25)} />}</G>
    <Label x={330} y={540} k={up(t, a + 2.3)} w={470} h={180} size={116} en="December 1947">ديسمبر 1947</Label>
  </g>;
};
const Moral: S = ({t}) => {
  const a = L[22].start, b = L[23].start, br = prog(t, b, b + 1.1, easeInOut), wk = prog(t, b + 0.9, b + 2.7, lin), x = lerp(200, 830, wk), sh = t > a + 1 && t < b ? Math.sin(t * 26) * 4 : 0;
  return <g><BG c="blue" /><circle cx={790} cy={620} r={110} fill="url(#o-yellow)" opacity={br} /><circle cx={790} cy={620} r={330} fill="url(#lamp)" opacity={br * 0.8} />
    <P d="M-20 1200 H330 Q350 1400 310 1940 H-20Z M760 1200 H1100 V1940 H770 Q730 1500 760 1200Z" c="green" /><P d="M330 1200 Q350 1400 310 1940 H770 Q730 1500 760 1200 L760 1240 H330Z" c="black" /><P d="M-20 1190 H336 V1222 H-20Z M754 1190 H1100 V1222 H754Z" c="yellow" o={0.6} />
    <T x={545} y={1400} size={150} c="red" o={0.95 * (1 - br * 0.5)}>كذبة</T>
    <B d="M300 1206 Q540 1110 790 1206" c="yellow" w={54} k={br} /><B d="M300 1192 Q540 1096 790 1192" c="cream" w={14} k={br} />
    {br > 0.7 && <T x={400} y={650} size={170} c="cream" o={prog(t, b + 0.8, b + 1.2)}>الحقيقة</T>}
    <G x={x + sh} y={1206 - Math.sin(clamp01((x - 300) / 490) * Math.PI) * 48 - Math.abs(Math.sin(wk * 22)) * 10} s={0.8}><B d={`M-30 0 V${-10} M30 0 V-10`} c="umber" w={40} /><g transform="translate(0 -6)"><Bust who="han" mood={br > 0.5 ? 'smile' : 'o'} look={0.8} blink={blink(t)} l={[-150, -40]} r={br > 0 && wk < 0.1 ? [lerp(160, 230, br), -110] : [170, -200]} rh={<Brush x={10} y={10} c="yellow" s={0.55} r={210} />} tilt={wk > 0 && wk < 1 ? Math.sin(t * 8) * 4 : 0} /></g></G>
  </g>;
};
const Ask: S = ({t}) => {
  const a = S0('ask'), l = up(t, a + 0.35), r = up(t, a + 0.95);
  return <g><BG c="red" floor="umber" y={1390} /><P d="M-20 1360 H1100 V1400 H-20Z" c="ochre" />
    <G x={285} y={900} s={0.86} r={-2}><Frame w={440} h={640} bg="grey"><clipPath id="a1"><rect x={-220} y={-320} width={440} height={640} /></clipPath><g clipPath="url(#a1)"><G x={0} y={330} s={1.02}><Bust who="han" mood="mad" look={0.6} blink={blink(t)} l={[-130, 0]} r={[130, 0]} /></G>{[-165, -82, 0, 82, 165].map((x) => <B key={x} d={`M${x} ${-330} V${lerp(-330, 330, clamp01(l))}`} c="black" w={22} />)}</g></Frame></G>
    <G x={800} y={900} s={0.86} r={2}><Frame w={440} h={640} bg="blue"><clipPath id="a2"><rect x={-220} y={-320} width={440} height={640} /></clipPath><g clipPath="url(#a2)"><circle cy={-90} r={280} fill="url(#lamp)" opacity={clamp01(r)} /><G x={0} y={330} s={1.02}><Bust who="han" mood="smile" look={-0.6} blink={blink(t, 1)} l={[-130, 0]} r={[130, 0]} /></G><G y={300} k={r}>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><B d="M0 0 Q190 -40 176 -390" c="ochre" w={12} />{Array.from({length: 9}, (_, i) => { const u = (i + 1) / 9.5, x = 2 * u * (1 - u) * 190 + u * u * 176, y = -(2 * u * (1 - u) * 40 + u * u * 390); return <ellipse key={i} transform={`translate(${x + (i % 2 ? 18 : -18)} ${y}) rotate(${(i % 2 ? -30 : -120) - u * 20})`} rx={30} ry={13} fill="url(#o-yellow)" />; })}</g>)}</G></g></Frame></G>
    <Label x={285} y={1290} k={l} w={330} h={140} size={120} c="cream" tc="red">مجرم؟</Label><Label x={800} y={1290} k={r} w={330} h={140} size={120} c="yellow" tc="umber">بطل؟</Label>
    <T x={542} y={960} size={250} c="cream" o={prog(t, a + 1.5, a + 1.8)}>؟</T>
  </g>;
};

const SC: [S, string, string, number, Pig][] = [
  [Hook, 'المزوِّر العبقري', 'The Forger', 170, 'red'], [Goering, 'هولندا، 1945', 'The Netherlands, 1945', 170, 'blueL'], [Charge, 'التهمة', 'The Charge', 190, 'ochre'], [Price, 'الثمن', 'The Price', 190, 'green'], [Confess, 'الاعتراف', 'The Confession', 180, 'yellow'],
  [Prove, 'الإثبات', 'The Proof', 190, 'ochre'], [Verdict, 'الحُكم', 'The Verdict, 1947', 156, 'cream'], [Death, 'النهاية', 'The End', 190, 'grey'], [Moral, 'نجا بالحقيقة', 'Saved by the Truth', 170, 'blue'], [Ask, 'مجرمٌ أم بطل؟', 'Criminal or Hero?', 170, 'red'],
];
const View: React.FC<{n: number; t: number}> = ({n, t}) => {
  const [A, ar, , size] = SC[n], tk = prog(t, n === 0 ? -2 : IN[n] + 0.1, n === 0 ? -1 : IN[n] + 0.5);
  return <g><A t={Math.floor(t * 15) / 15} /><rect x={-20} y={-20} width={1120} height={1960} fill="url(#vig)" />
    <P d="M-20 -20 H1100 V372 Q820 402 540 376 Q260 398 -20 366Z" c="umber" big /><B d="M-20 380 Q260 412 540 388 Q820 414 1100 384" c="ochre" w={16} /><P d="M-20 1476 Q280 1452 540 1474 Q820 1454 1100 1480 V1940 H-20Z" c="umber" big /><B d="M-20 1470 Q280 1446 540 1468 Q820 1448 1100 1474" c="ochre" w={16} />
    <g opacity={tk}><T x={540} y={238} size={size * 0.92} c="cream">{ar}</T></g></g>;
};

export const Forger: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts('400 80px Katibeh');
  // the next painting is brushed straight over this one
  const LEAD = 0.42, LEN = 0.95, cur = IN.reduce((k, s, i) => (t >= s - LEAD ? i : k), 0), k = cur < 2 ? 1 : prog(t, IN[cur] - LEAD, IN[cur] - LEAD + LEN, (x) => lerp(x, easeInOut(x), 0.4)), end = S1('ask') + 0.45, p = cur + (cur > 0 ? prog(t, IN[cur] - LEAD, IN[cur] + 0.3) : 1);
  return (
    <AbsoluteFill style={{background: HEX.umber}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        <Defs f={f} />
        <g filter="url(#rough)">{k < 1 && <View n={cur - 1} t={t} />}<Painted id="tr" k={k} x={60} y={0} w={960} h={1920} rows={6} c={SC[cur][4]} tool={2.6}><View n={cur} t={t} /></Painted></g>
        <T en x={540} y={346} size={46} c={HEX.yellow} o={cur === 0 ? 1 : prog(t, IN[cur] + 0.15, IN[cur] + 0.5)}>{SC[cur][2]}</T>
        <g filter="url(#rough)">{Array.from({length: 10}, (_, i) => <circle key={i} cx={918 - i * 84} cy={1800} r={i < p ? 27 : 15} fill={`url(#o-${i < p ? (['red', 'yellow', 'blueL', 'green', 'ochre', 'cream', 'red', 'grey', 'yellow', 'blueL'] as Pig[])[i] : 'brown'})`} />)}</g>
      </svg>
      <Captions t={t} lines={L} y={1550} plate={HEX.white} ink={HEX.umber} hot={HEX.red} border={`5px solid ${HEX.ochre}`} />
      {t > end && <div style={{position: 'absolute', left: 0, right: 0, top: 1496, textAlign: 'center', fontFamily: 'Rakkas, serif', color: HEX.yellow, fontSize: 122, lineHeight: 1.15, opacity: prog(t, end, end + 0.4), textShadow: '6px 7px 0 #120a05'}}>باعوا الهوا<div style={{fontFamily: SF.display, fontSize: 52, color: HEX.white}}>@mishirytv</div></div>}
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={f} opacity={0.08} />
    </AbsoluteFill>
  );
};
