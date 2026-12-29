import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import tl from '../../../thinair/e07.json';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, sp} from '../../lib';
import {Captions, SeasonGrain, SF, useSeasonFonts} from '../../tarboush/kit';
import {Ident} from '../kit';
import {Bank, Bond, Bust, Coin, Defs, G, I, K, ln, Oval, Ribbon, Rosette, Seal, T, Weave} from './art';
import '@fontsource/scheherazade-new/arabic-700.css';
import '@fontsource/scheherazade-new/latin-700.css';
import '@fontsource/cinzel/latin-700.css';
import '@fontsource/pinyon-script/latin-400.css';

export const E07 = tl;
const FPS = tl.fps, W = 1080, H = 1920, L = tl.lines, IDS = [...new Set(L.map((l) => l.scene))];
const S0 = (s: string) => L.find((l) => l.scene === s)!.start;
const S1 = (s: string) => L.filter((l) => l.scene === s).slice(-1)[0].end;
const up = (t: number, a: number) => sp(t * FPS, a, {damping: 12, stiffness: 190, mass: 0.7}, FPS);
const hit = (t: number, a: number) => prog(t, a, a + 0.16, easeIn);
const say = (t: number, i: number) => (t > L[i].start && t < L[i].end ? 0.5 + Math.sin(t * 21) * 0.5 : 0);
const blink = (t: number, s = 0) => clamp01(1 - Math.abs(((t + s) % 2.9) - 0.1) / 0.09);
const lin = (x: number) => x;
type S = React.FC<{t: number}>;
const IN = IDS.map((s, i) => (i === 0 ? -9 : i === 1 ? tl.ident.start + 0.7 : (S0(s) + S1(IDS[i - 1])) / 2 - 0.05));
const FL = 1400; // where people stand

const Hook: S = ({t}) => {
  const b = L[1].start, dad = up(t, b - 0.05);
  return <g>
    {[[-1, 130], [1, 950]].map(([s, x]) => <G key={x} x={x + s * Math.max(0, 1 - (t + 1)) * 200} y={1090} s={0.78} r={s * -5 + Math.sin(t * 2.4 + s) * 1.5}><Bank /></G>)}
    <G x={540} y={660} k={dad}><Oval id="o0" x={0} y={0} rx={250} ry={270} t={t} bg="v1"><G x={0} y={290} s={0.98}><Bust who="carnegie" mood="o" look={0} blink={blink(t, 1)} l={null} r={null} /></G></Oval></G>
    <G x={540} y={FL + 70} s={lerp(1.62, 0.96, clamp01(dad))}><Bust who="cassie" mood={t > b ? 'smile' : 'sly'} look={Math.sin(t * 1.7)} talk={say(t, 1)} blink={blink(t)} l={[-150, -110]} r={[150, -150]} rh={<G r={Math.sin(t * 5) * 8}><I d="M0 10 L-86 -96 Q0 -156 86 -96Z" c="l1" /><path d="M0 10 L-52 -122 M0 10 L-16 -132 M0 10 L18 -132 M0 10 L54 -120" fill="none" {...ln} strokeWidth={3} /></G>} tilt={Math.sin(t * 2.2) * 3} /></G>
    {Array.from({length: 14}, (_, i) => { const s = i % 2 ? 1 : -1, u = ((t + 2) * 0.55 + i / 14) % 1; return <Coin key={i} x={540 + s * lerp(400, 120, u)} y={lerp(1000, 1330, u) - Math.sin(u * Math.PI) * 170} a={t * 9 + i} r={26} />; })}
    <Ribbon x={540} y={1350} k={up(t, b + 0.1)} w={640} h={160} size={112} c="red">أبي مليونير!</Ribbon>
  </g>;
};
const Who: S = ({t}) => {
  const b = L[3].start - 0.2, c = L[4].start, u = prog(t, b, b + 0.6, easeInOut), c2 = up(t, c + 0.1);
  return <g>
    <g transform={`translate(${-u * 1100} 0)`}>{Array.from({length: 22}, (_, i) => <Coin key={i} x={150 + (i * 137) % 800} y={1410 - Math.floor(i / 8) * 26} r={34} a={0.4} />)}<Oval id="o1" x={540} y={800} rx={320} ry={372} t={t} bg="v1"><G x={0} y={400} s={1.42}><Bust who="carnegie" mood="smile" look={Math.sin(t * 1.5) * 0.6} blink={blink(t)} l={[-140, 10]} r={[140, 10]} /></G></Oval><Ribbon x={540} y={1205} k={up(t, L[2].start + 0.15)} w={660} h={180} size={92} en="Andrew Carnegie">أندرو كارنيجي</Ribbon><Ribbon x={540} y={1366} k={up(t, L[2].start + 2.2)} w={520} h={100} size={62} c="ink">ملكُ الصُّلب</Ribbon></g>
    <g transform={`translate(${(1 - u) * 1100} 0)`}><Oval id="o2" x={540} y={800} rx={320} ry={372} t={-t} bg="l1"><G x={0} y={420} s={1.32}><Bust who="cassie" mood="sly" look={Math.sin(t * 1.5) * 0.8} blink={blink(t)} l={[-140, 10]} r={[60, -190]} bend={[1, -1.5]} /></G></Oval><Ribbon x={540} y={1205} k={up(t, b + 0.45)} w={660} h={180} size={92} en="Cassie Chadwick">كاسي تشادويك</Ribbon>
      <G x={540} y={1366} k={c2}><Ribbon x={0} y={0} w={620} h={100} size={62} c="red">كليفلاند، أمريكا</Ribbon></G></g>
  </g>;
};
const Secret: S = ({t}) => {
  const b = L[6].start, hs = t > b + 1.9;
  return <g>
    <G x={760} y={FL + 60} s={1.32}><Bust who="banker" mood={t > L[5].start + 1.9 ? 'o' : 'flat'} look={-0.8} blink={blink(t, 1)} l={[-170, t > b ? -120 : -30]} r={[140, -10]} tilt={t < b ? -6 : 0} /></G>
    <G x={lerp(270, 330, prog(t, L[5].start - 0.2, L[5].start + 0.4))} y={FL + 60} s={1.32}><Bust who="cassie" mood="sly" look={hs ? 0 : 0.9} talk={hs ? 0 : say(t, 5) || say(t, 6)} blink={blink(t)} l={[-130, -10]} r={hs ? [40, -300] : t < b ? [120, -330] : [170, -130]} bend={[1, -1.2]} tilt={t < b ? 7 : 0} /></G>
    {t < b + 0.1 && <G x={540} y={470} k={up(t, L[5].start + 0.9)}><Ribbon x={0} y={0} w={440} h={120} size={80}>ابنتُه في السرّ</Ribbon></G>}
    {t > b - 0.1 && Array.from({length: 9}, (_, i) => { const a = b + 0.1 + i * 0.2, u = prog(t, a, a + 0.6, easeOut); return u > 0 ? <G key={i} x={lerp(-300, 540 + (i % 3 - 1) * 40, u)} y={lerp(300, 1330 - i * 20, u)} r={lerp(-60, (i % 5) * 3 - 6, u)} s={0.42}><Bond /></G> : null; })}
    <Ribbon x={540} y={470} k={up(t, b + 0.9)} w={600} h={124} size={82} c="red">ملايين الدولارات</Ribbon>
  </g>;
};
const Pen: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) rotate(32) scale(${s})`}><I d="M0 0 L-13 -46 L-9 -84 H9 L13 -46Z" c="white" /><path d="M0 0 V-46" {...ln} strokeWidth={2.6} /><I d="M-11 -84 H11 L15 -360 Q0 -384 -15 -360Z" c="l3" /><I d="M-14 -84 H14 V-106 H-14Z" c="gold" /></g>;
const Sign: S = ({t}) => {
  const a = L[7].start, b = L[8].start, k = prog(t, a - 0.1, a + 1.55, lin), st = hit(t, b + 0.12), z = lerp(1, 1.13, prog(t, a, b)), x = lerp(-130, 380, k), wob = Math.sin(k * 44) * 20;
  return <g><g transform={`translate(540 720) scale(${z}) rotate(${st > 0 ? Math.sin(t * 40) * Math.exp(-(t - b - 0.28) * 9) * 2 : -2})`}><Bond sign={<g><clipPath id="sg7"><rect x={-150} y={70} width={x + 150} height={140} /></clipPath><g clipPath="url(#sg7)"><T en="sc" x={120} y={164} size={74} c="#1D2B5E">Andrew Carnegie</T></g></g>} />{k < 1 && <Pen x={x} y={144 + wob} />}<Seal x={-30} y={20} k={st} w={600} size={180}>مُزوَّرة!</Seal></g>
    <G x={270} y={FL + 70} s={0.66}><Bust who="cassie" mood={st > 0 ? 'o' : 'smile'} look={0.8} blink={blink(t)} l={[-130, -20]} r={[120, -190]} /></G><G x={820} y={FL + 70} s={0.66}><Bust who="banker" mood={st > 0 ? 'flat' : 'smile'} look={-0.7} blink={blink(t, 1)} l={[-130, -60]} r={[130, -20]} /></G>
  </g>;
};
const Why: S = ({t}) => {
  const a = L[9].start, b = L[10].start, sh = prog(t, b, b + 0.4, easeOut);
  return <g>
    <G x={540} y={620} k={up(t, a + 0.35)} r={-3 + Math.sin(t * 2) * 1.5}><I d="M-290 -170 H290 V170 H-290Z" /><path d="M-290 -170 L0 40 L290 -170" fill="none" {...ln} /><T y={118} size={74}>إلى السيد كارنيجي</T><circle cy={30} r={42} fill={K.red} {...ln} /><T en="sc" y={48} size={54} c={K.white}>?</T></G>
    {[0, 1, 2].map((i) => { const x = [210, 540, 870][i], reach = i === 1 ? prog(t, a + 1.0, a + 1.6, easeInOut) * (1 - prog(t, b - 0.05, b + 0.15, easeIn)) : 0; return <G key={i} x={x + (sh > 0 ? Math.sin(t * 34 + i) * 3 * (1 - prog(t, b, b + 0.8)) : 0)} y={FL + 70} s={1.02}><Bust who={(['clerk', 'newton', 'banker'] as const)[i]} mood={t > b ? 'o' : 'flat'} blush={sh} look={t > b ? [0.9, 0, -0.9][i] : [0.5, 0, -0.5][i]} blink={blink(t, i)} l={i === 1 ? [-130, -20] : [-130, -20]} r={i === 1 ? [lerp(130, 60, reach), lerp(-20, -640, reach)] : t > b ? [70, -300] : [130, -20]} bend={[1, -1.2]} /></G>; })}
    <Ribbon x={540} y={520} k={up(t, b + 0.15)} w={600} h={170} size={130} c="red">فضيحة!</Ribbon>
  </g>;
};
const Debt: S = ({t}) => {
  const a = L[11].start, b = L[12].start, op = prog(t, a + 0.4, a + 1.2, easeInOut), n = Math.min(1000, Math.floor(prog(t, b, b + 1.7, easeOut) * 1000));
  return <g>
    <G x={385} y={900}><circle r={285} fill="url(#b-l3)" {...ln} strokeWidth={9} /><circle r={236} fill={K.deep} />{Array.from({length: 20}, (_, i) => <I key={i} d={`M${-170 + (i % 5) * 70} ${170 - Math.floor(i / 5) * 46} h62 v38 h-62Z`} c="tint" />)}<g transform={`translate(-262 0) scale(${lerp(1, -0.28, op)} 1) translate(262 0)`}><circle r={250} fill="url(#b-l1)" {...ln} strokeWidth={9} /><g transform={`rotate(${op * 300 + prog(t, a, a + 0.5) * 200})`}><circle r={96} fill={K.white} {...ln} strokeWidth={7} />{[0, 60, 120].map((q) => <path key={q} d="M-130 0 H130" transform={`rotate(${q})`} {...ln} strokeWidth={16} />)}<circle r={34} fill={K.gold} {...ln} /></g>{Array.from({length: 12}, (_, i) => <circle key={i} cx={Math.cos((i * Math.PI) / 6) * 212} cy={Math.sin((i * Math.PI) / 6) * 212} r={13} fill={K.ink} />)}</g></G>
    {op > 0.5 && Array.from({length: 18}, (_, i) => { const u = ((t - a) * 0.9 + i / 18) % 1; return <g key={i} transform={`translate(${lerp(385, 760, u)} ${lerp(880, 1290, u) - Math.sin(u * Math.PI) * 260}) rotate(${u * 340 + i * 40})`}><I d="M-52 -26 H52 V26 H-52Z" c="tint" /><circle r={16} fill="none" {...ln} strokeWidth={3} /></g>; })}
    <G x={780} y={FL + 70} s={1.2}><Bust who="cassie" mood="smile" look={-0.6} blink={blink(t)} l={[-150, -90]} r={[130, -60]} tilt={Math.sin(t * 3) * 3} /></G><G x={780} y={1400}><I d="M-190 -70 H190 L150 110 H-150Z" c="v2" /><path d="M-190 -70 Q0 -30 190 -70" fill="none" {...ln} /></G>
    <G x={540} y={550} k={up(t, b - 0.05)}><Ribbon x={0} y={0} w={760} h={180} size={n >= 1000 ? 84 : 120} c={n >= 1000 ? 'red' : 'white'}>{n >= 1000 ? 'أكثر من مليون دولار' : `${n},000`}</Ribbon></G>
  </g>;
};
const Fall: S = ({t}) => {
  const a = L[13].start, b = L[14].start, c = L[15].start, d = prog(t, c - 0.05, c + 0.6, easeIn), pg = Math.min(3, Math.floor(prog(t, a + 0.3, a + 2.2, lin) * 4));
  return <g>
    <G x={300} y={FL + 60} s={1.2}><Bust who="cassie" mood={d >= 1 ? 'o' : t > b ? 'sad' : 'smile'} look={0.8} blink={blink(t)} l={d >= 1 ? [-60, -330] : [-130, -20]} r={d >= 1 ? [60, -330] : [130, -20]} bend={[1.6, -1.6]} /></G>
    {t < b - 0.1 ? <G x={760} y={930} k={up(t, IN[6] + 0.1)}><I d="M-210 -230 H210 V230 H-210Z" /><I d="M-210 -230 H210 V-130 H-210Z" c="red" /><T y={-158} size={76} c={K.white}>1904</T><T y={50} size={118}>{['أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر'][pg]}</T><T en y={150} size={44} c={K.red}>{['August', 'September', 'October', 'November'][pg]}</T>{[-130, 130].map((x) => <circle key={x} cx={x} cy={-230} r={16} fill={K.gold} {...ln} />)}</G>
      : <G x={800} y={FL + 60} s={1.2}><Bust who="newton" mood="mad" look={-0.9} talk={say(t, 14)} blink={blink(t, 1)} l={[-190, -200]} lh={<G r={-6} y={-60}><I d="M-90 -110 H90 V120 H-90Z" /><T y={-36} size={70} c={K.red}>دعوى</T><path d="M-62 0 H62 M-62 30 H62 M-62 60 H20" {...ln} strokeWidth={5} /></G>} r={[140, -10]} /></G>}
    {(() => { const y = lerp(-900, 0, d); return d > 0 && <g transform={`translate(0 ${y})`}><g opacity={1}>{Array.from({length: 9}, (_, i) => <I key={i} d={`M${i * 122 - 6} 380 H${i * 122 + 122} V${1060 + Math.sin(i * 2) * 30} Q${i * 122 + 58} ${1130 + Math.sin(i * 2) * 30} ${i * 122 - 6} ${1060 + Math.sin(i * 2) * 30}Z`} c="red" />)}{Array.from({length: 18}, (_, i) => <path key={i} d={`M${i * 61 + 24} 390 V1070`} stroke={K.ink} strokeWidth={5} opacity={0.5} />)}<path d="M-10 1030 H1090" stroke={K.gold} strokeWidth={20} /></g></g>; })()}
    {d >= 1 && <Ribbon x={540} y={700} k={up(t, c + 0.65)} w={700} h={160} size={100}>انكشفت الخدعة</Ribbon>}
  </g>;
};
const Oberlin: S = ({t}) => {
  const a = L[16].start, b = L[17].start, sh = prog(t, a + 1.9, a + 2.25, easeIn), u = prog(t, b - 0.35, b + 0.2, easeInOut);
  return <g><g transform={`translate(${-u * 1100} 0)`}><G x={540} y={1290} s={1.75}><Bank shut={sh > 0 ? sh : 0} name="OBERLIN" /></G>{sh >= 1 && <G x={540} y={1020} k={up(t, a + 2.3)} r={-5}><path d="M-120 -40 L0 -120 L120 -40" fill="none" {...ln} strokeWidth={5} /><I d="M-190 -50 H190 V80 H-190Z" c="red" /><T y={44} size={110} c={K.white}>مغلق</T></G>}{[0, 1, 2, 3].map((i) => <G key={i} x={150 + i * 260} y={1500 + (i % 2) * 20 - Math.abs(Math.sin(t * 5 + i)) * (sh > 0 ? 22 : 4)} s={0.62}><Bust who={(['clerk', 'newton', 'banker', 'clerk'] as const)[i]} mood={sh > 0 ? 'mad' : 'flat'} look={i < 2 ? 0.6 : -0.6} blink={blink(t, i)} r={sh > 0 ? [150, -420] : [130, -20]} l={[-130, -20]} /></G>)}</g>
    <g transform={`translate(${(1 - u) * 1100} 0)`}><Oval id="o7" x={540} y={960} rx={350} ry={410} t={t} bg="v1"><G x={0} y={430} s={1.46}><Bust who="carnegie" mood="mad" look={Math.sin(t * 9) * 0.6} talk={say(t, 17)} blink={blink(t)} l={[-140, 0]} r={[150, -210 + Math.sin(t * 13) * 14]} tilt={Math.sin(t * 9) * 5} /></G></Oval><Ribbon x={540} y={530} k={up(t, b + 0.8)} w={740} h={150} size={106} c="red">لم أعرفها قطّ!</Ribbon></g>
  </g>;
};
const Jail: S = ({t}) => {
  const a = L[18].start, b = L[19].start, br = prog(t, a + 1.1, a + 1.35, easeIn), fd = prog(t, b + 0.3, b + 1.8, easeInOut);
  return <g><Oval id="o8" x={540} y={880} rx={350} ry={420} t={t * (1 - fd)} bg="l1"><g opacity={1 - fd * 0.86}><G x={0} y={440} s={1.36}><Bust who="cassie" mood="sad" look={0} blink={Math.max(blink(t), fd > 0.3 ? 1 : 0)} l={br >= 1 ? [-110, -200] : [-130, 0]} r={br >= 1 ? [110, -200] : [130, 0]} bend={[1.6, -1.6]} /></G></g><g transform={`translate(0 ${lerp(-900, 0, br)})`}>{[-250, -150, -50, 50, 150, 250].map((x) => <g key={x}><path d={`M${x} -440 V440`} stroke={K.deep} strokeWidth={26} /><path d={`M${x - 5} -440 V440`} stroke={K.mid} strokeWidth={5} /></g>)}<path d="M-360 -190 H360 M-360 210 H360" stroke={K.deep} strokeWidth={24} /></g></Oval>
    <Ribbon x={540} y={1330} k={up(t, a + 0.3) * (t < b ? 1 : 0)} w={600} h={180} size={104} en="March 1905" c="red">مارس 1905</Ribbon><Ribbon x={540} y={1330} k={up(t, b + 0.2)} w={600} h={180} size={104} en="1857 – 1907" c="ink">توفّيت عام 1907</Ribbon></g>;
};
const Ask: S = ({t}) => {
  const a = L[20].start, b = L[21].start, hand = prog(t, a + 0.6, a + 1.2, easeOut) * (1 - prog(t, a + 1.7, a + 2.2, easeIn)), w2 = Math.max(0, 1 - Math.abs(t - b - 0.35) / 0.2);
  return <g>
    <G x={540} y={600} r={-3 + Math.sin(t * 1.8)}><I d="M-330 -210 H330 V190 H-330Z" /><path d="M-280 -130 H280 M-280 -80 H200" stroke={K.ink} strokeWidth={5} strokeDasharray="70 14 30 12" /><T y={30} size={92}>أسألُ أم أسكت؟</T><path d="M-250 120 H250" stroke={K.ink} strokeWidth={4} />{t > b && <T en="sc" y={108} size={110} c={K.red}>?</T>}</G>
    <G x={300} y={FL + 70} s={0.96}><Bust who="clerk" mood={hand > 0.3 ? 'o' : t > a + 1.8 ? 'sad' : 'flat'} look={0.8} blush={t > a + 1.8 ? 0.9 : 0} blink={blink(t, 1)} l={[-130, -10]} r={[lerp(130, 110, hand), lerp(-10, -440, hand)]} /></G>
    <G x={800} y={FL + 70} s={0.96}><Bust who="cassie" mood="sly" look={t > b ? 0 : -0.8} wink={w2} blink={blink(t)} l={[-140, -30]} r={[60, -220]} bend={[1, -1.5]} tilt={Math.sin(t * 2.4) * 3} /></G>
  </g>;
};

const SC: [S, string, string, number][] = [
  [Hook, 'ابنةُ المليونير', 'The Fake Heiress', 116], [Who, 'المليونير والسيدة', 'The Tycoon & The Lady', 88], [Secret, 'السرّ', 'The Secret', 136], [Sign, 'التوقيع', 'The Signature', 120], [Why, 'لماذا لم يسألوا؟', 'Why Did No One Ask?', 92],
  [Debt, 'القروض', 'The Loans', 128], [Fall, 'القضية', 'The Lawsuit', 142], [Oberlin, 'سقوطُ البنك', 'The Bank Fails', 116], [Jail, 'السجن', 'Prison', 150], [Ask, 'هل كنتَ ستسأل؟', 'Would You Have Asked?', 84],
];
const Num: React.FC<{x: number; y: number; n: number; t: number}> = ({x, y, n, t}) => <g transform={`translate(${x} ${y})`}><circle r={92} fill={K.paper} /><Rosette r={66} a={20} n={12} b={6} m={24} lines={6} c={K.ink} s={1.8} turn={t * 8} /><circle r={48} fill={K.white} {...ln} strokeWidth={3} /><T en y={20} size={56}>{String(n)}</T></g>;
const Note: React.FC<{n: number; t: number}> = ({n, t}) => {
  const [A, ar, en, size] = SC[n];
  return <g><rect width={W} height={H} fill={K.paper} /><rect x={30} y={30} width={W - 60} height={H - 60} fill={K.tint} opacity={0.55} />
    <clipPath id={`nt${n}`}><rect x={44} y={372} width={W - 88} height={1080} /></clipPath>
    <g clipPath={`url(#nt${n})`}><rect x={44} y={372} width={W - 88} height={1080} fill={K.paper} /><g transform="translate(540 880)"><Rosette r={400} a={150} n={16} b={44} m={32} lines={12} c="#A9C2A0" s={2} turn={t * 2} /><Rosette r={180} a={70} n={10} b={20} m={30} lines={8} c="#A9C2A0" s={2} turn={-t * 3} /></g><A t={t} /></g>
    {[70, 1500, 1850].map((y) => <Weave key={y} y={y} />)}<Weave y={340} c={K.ink} s={1.3} o={0.7} />
    <path d="M44 372 H1036 V1452 H44Z" fill="none" stroke={K.ink} strokeWidth={5} /><rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={K.ink} strokeWidth={8} /><rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke={K.ink} strokeWidth={14} strokeDasharray="5 6" /><rect x={46} y={46} width={W - 92} height={H - 92} fill="none" stroke={K.ink} strokeWidth={3} />
    <I d="M218 92 Q540 60 862 92 V296 Q540 328 218 296Z" c="white" /><path d="M232 106 Q540 76 848 106 V284 Q540 314 232 284Z" fill="none" stroke={K.ink} strokeWidth={2} /><T x={540} y={208} size={size}>{ar}</T><T en x={540} y={290} size={38} c={K.red}>{en}</T>
    <Num x={134} y={194} n={n + 1} t={t} /><Num x={946} y={194} n={n + 1} t={-t} /><Num x={134} y={1762} n={n + 1} t={-t} /><Num x={946} y={1762} n={n + 1} t={t} />
    <T en x={540} y={1716} size={44} c={K.red}>{`B 0${7000000 + n * 137731} H`}</T>
    <g transform="translate(540 1776)"><path d="M-300 26 H300" stroke={K.ink} strokeWidth={3} /></g></g>;
};
const sigs = 'Cassie L. Chadwick';

export const Heiress: React.FC = () => {
  const fr = useCurrentFrame(), t = fr / FPS;
  useSeasonFonts('700 80px "Scheherazade New"');
  // notes are counted off the stack: the old one flicks up, a few blanks flutter by, the next is on top
  const LEAD = 0.34, LEN = 0.66, cur = IN.reduce((k, s, i) => (t >= s - LEAD ? i : k), 0), k = cur < 2 ? 1 : prog(t, IN[cur] - LEAD, IN[cur] - LEAD + LEN, lin), end = S1('ask') + 0.45, p = clamp01((cur + (cur > 0 ? prog(t, IN[cur] - LEAD, IN[cur] + 0.3) : 1)) / 10);
  const flick = (u: number): string => { const q = easeIn(clamp01(u)); return `translate(0 ${-q * 2100}) rotate(${q * 9} 540 1900) scale(1 ${1 - q * 0.25})`; };
  return (
    <AbsoluteFill style={{background: K.deep}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        <Defs /><Note n={cur} t={t} />
        {k < 1 && [3, 2, 1].map((i) => { const u = k * 2.1 - i * 0.32; return u < 1 ? <g key={i} transform={flick(u)}><rect x={0} y={0} width={W} height={H + 40} fill={K.paper} stroke={K.ink} strokeWidth={8} /><rect x={34} y={34} width={W - 68} height={H - 40} fill={K.tint} stroke={K.ink} strokeWidth={12} strokeDasharray="5 6" /><g transform="translate(540 960)"><Rosette r={330} a={120} n={16} b={36} m={32} lines={10} c={K.mid} s={2.4} /></g></g> : null; })}
        {k * 2.1 < 1 && <g transform={flick(k * 2.1)}><Note n={cur - 1} t={t} /></g>}
        {/* the signature is the progress bar: she signs a little more on every note */}
        <clipPath id="sig"><rect x={236} y={1690} width={610 * p} height={150} /></clipPath><g clipPath="url(#sig)"><T en="sc" x={540} y={1800} size={78} c="#1D2B5E">{sigs}</T></g>
      </svg>
      <Captions t={t} lines={L} y={1530} plate={K.white} ink={K.deep} hot={K.red} border={`5px solid ${K.ink}`} />
      {t > end && <div style={{position: 'absolute', left: 120, right: 120, top: 1466, padding: '4px 0 22px', textAlign: 'center', background: K.white, border: `6px solid ${K.ink}`, fontFamily: 'Rakkas, serif', color: K.red, fontSize: 118, lineHeight: 1.15, opacity: prog(t, end, end + 0.35)}}>باعوا الهوا<div style={{fontFamily: SF.display, fontSize: 50, color: K.ink}}>@mishirytv</div></div>}
      <Ident f={fr} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={fr} opacity={0.1} />
    </AbsoluteFill>
  );
};
