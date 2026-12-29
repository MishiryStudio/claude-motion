import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import tl from '../../../thinair/e09.json';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, SeasonGrain, SF, useSeasonFonts} from '../../tarboush/kit';
import {Ident} from '../kit';
import {Bubble, Cut, Doll, G, Glyph, Head, House, K, Paper, Pop, Ship, Star, T, Tag, Tree, Waves} from './art';
import '@fontsource/aref-ruqaa/arabic-700.css';
import '@fontsource/aref-ruqaa/latin-700.css';
import '@fontsource/berkshire-swash/latin-400.css';

export const E09 = tl;
const FPS = tl.fps, W = 1080, H = 1920, L = tl.lines, IDS = [...new Set(L.map((l) => l.scene))];
const S0 = (s: string) => L.find((l) => l.scene === s)!.start;
const S1 = (s: string) => L.filter((l) => l.scene === s).slice(-1)[0].end;
const up = (t: number, a: number) => sp(t * FPS, a, {damping: 11, stiffness: 190, mass: 0.8}, FPS);
const hit = (t: number, a: number) => prog(t, a, a + 0.16, easeIn);
const say = (t: number, i: number) => (t > L[i].start && t < L[i].end ? 0.5 + Math.sin(t * 21) * 0.5 : 0);
const blink = (t: number, s = 0) => clamp01(1 - Math.abs(((t + s) % 2.9) - 0.1) / 0.08);
const lin = (x: number) => x;
/** `R(i)`: how far card number i has stood up on this spread. */
type S = React.FC<{t: number; R: (i: number) => number}>;
const IN = IDS.map((s, i) => (i === 0 ? -9 : i === 1 ? tl.ident.start + 0.7 : (S0(s) + S1(IDS[i - 1])) / 2 - 0.05));

const Hook: S = ({t, R}) => {
  const b = L[1].start, fl = prog(t, b - 0.1, b + 0.35, easeInOut), mary = fl > 0.5, sx = Math.max(0.03, Math.abs(1 - fl * 2)), q = 1 - prog(t, b + 0.3, b + 0.6);
  return <g><Pop x={540} y={1090} k={R(0)} w={460}><Cut p={[['M-210 0 V-420 Q-210 -560 0 -580 Q210 -560 210 -420 V0Z', mary ? K.stone : K.plum], ['M-150 0 V-400 Q-140 -500 0 -510 Q140 -500 150 -400 V0Z', mary ? K.page : K.rose]]}>{Array.from({length: 9}, (_, i) => <circle key={i} cx={Math.cos(Math.PI * (i / 8)) * 180} cy={-410 - Math.sin(Math.PI * (i / 8)) * 130} r={10} fill={mary ? K.brown : K.gold} />)}</Cut></Pop>
    <Pop x={540} y={1160} k={R(1)} w={280} s={1.12}><g transform={`scale(${sx} 1)`}>{mary ? <Doll hat="bonnet" c={K.brown} c2={K.stone} apron mood="sly" look={0.6} blink={blink(t)} l={20} r={70 + Math.sin(t * 6) * 12} rh={<Cut b={9} sh={4} p={[['M-34 -30 H4 V2 L50 14 Q60 34 40 36 H-34Z', K.hair]]}><path d="M-34 24 H48" stroke={K.gold} strokeWidth={5} /></Cut>} /> : <Doll hat="turban" c={K.teal} mood="smile" look={Math.sin(t * 1.6) * 0.7} blink={blink(t)} l={118 + Math.sin(t * 5) * 8} r={30} />}</g></Pop>
    {[0, 1, 2, 3].map((i) => { const x = [180, 330, 750, 900][i], d = i < 2 ? 1 : -1; return <Pop key={i} x={x} y={[1210, 1300, 1300, 1210][i]} k={R(2 + i)} w={170} s={0.74}><Doll man={i % 2 === 0} hat={(['tall', 'curls', 'bicorne', 'mob'] as const)[i]} hc={i === 0 ? K.hair : undefined} c={[K.night, K.plum, K.leaf, K.rose][i]} mood={mary ? 'o' : 'smile'} look={d * 0.8} blink={blink(t, i)} bow={d * (12 + Math.sin(t * 3 + i) * 7) * q} l={mary ? 60 : 24} r={mary ? 60 : 24} /></Pop>; })}
    {!mary && Array.from({length: 10}, (_, i) => <Star key={i} x={250 + ((i * 173) % 600)} y={520 + ((i * 97) % 330)} r={16 + Math.sin(t * 5 + i * 2) * 9} />)}
    <Tag x={540} y={510} k={up(t, b + 0.3)} w={640} h={180} size={98} c={K.rose} ink={K.white} en="A Cobbler’s Daughter">ابنةُ إسكافي!</Tag></g>;
};
const Arrive: S = ({t, R}) => {
  const a = L[2].start, b = L[3].start, c = L[4].start, wk = prog(t, b - 0.1, b + 1.7, lin), x = lerp(1180, 560, wk);
  return <g><Pop x={250} y={1030} k={R(0)} w={220}><House roof={K.plum} /></Pop><Pop x={830} y={1030} k={R(1)} w={220}><House c={K.stone} roof={K.teal} w={150} h={210} tower /></Pop><Pop x={560} y={1010} k={R(1)} w={220} s={0.8}><House c={K.page} /></Pop>
    <Pop x={90} y={1090} k={R(2)} w={120} s={1.05}><Tree /></Pop><Pop x={985} y={1100} k={R(3)} w={120}><Tree c={K.teal} /></Pop>
    {[0, 1].map((i) => <Pop key={i} x={[180, 345][i]} y={[1230, 1300][i]} k={R(3 + i)} w={180} s={0.82}><Doll man={i === 0} hat={i ? 'mob' : 'tall'} hc={i ? undefined : K.brown} c={[K.leaf, K.plum][i]} apron={!!i} mood={t > c ? 'o' : t > b ? 'flat' : 'smile'} look={t > b ? 0.9 : 0} blink={blink(t, i)} l={t > c ? 50 : 14} r={t > c ? 100 + Math.sin(t * 7 + i) * 12 : 14} stache={!i} /></Pop>)}
    {wk > 0 && <Pop x={x + 130} y={1280 - Math.abs(Math.sin(t * 9)) * (wk < 1 ? 16 : 0)} k={1} w={250} s={1.02}><Doll hat="turban" c={K.teal} mood={t > c ? 'o' : 'smile'} look={-0.8} blink={blink(t)} talk={say(t, 4)} bow={wk < 1 ? Math.sin(t * 9) * 4 : 0} l={t > c ? 110 + Math.sin(t * 9) * 16 : 20} r={t > c ? 60 : 26} lh={undefined} /></Pop>}
    <Tag x={540} y={530} k={up(t, a + 1.0) * (t < c - 0.15 ? 1 : 0)} w={560} h={168} size={96} c={K.gold} en="3 April 1817">3 أبريل 1817</Tag>
    <Tag x={540} y={730} k={up(t, b + 1.2) * (t < c - 0.15 ? 1 : 0)} w={560} h={150} size={76} en="Almondsbury, near Bristol">قرية ألموندزبري</Tag>
    <Bubble x={640} y={590} k={up(t, c + 0.1)} w={640} h={180} tail={70}>{Array.from({length: 6}, (_, i) => t > c + 0.25 + i * 0.16 ? <Glyph key={i} i={i} x={225 - i * 90} y={Math.sin(t * 6 + i) * 7} s={1.6} c={[K.rose, K.teal, K.plum][i % 3]} /> : null)}</Bubble>
    {t > c + 0.7 && [0, 1].map((i) => <G key={i} x={[180, 345][i]} y={[715, 850][i]} k={up(t, c + 0.7 + i * 0.2)} r={Math.sin(t * 4 + i) * 9}><T size={150} c={K.rose}>؟</T></G>)}
  </g>;
};
const Sailor: S = ({t, R}) => {
  const a = L[5].start, b = L[6].start, en = prog(t, a + 0.05, a + 0.6, easeOut), cr = prog(t, b + 0.5, b + 0.95, easeIn);
  return <g><Pop x={540} y={1010} k={R(0)} w={600}><Cut p={[['M-380 0 V-330 H380 V0Z', K.dusk], ['M-410 -330 H410 V-296 H-410Z', K.brown]]}>{[-250, 250].map((x) => <g key={x}><rect x={x - 70} y={-250} width={140} height={150} fill={K.sky} stroke={K.edge} strokeWidth={9} /><path d={`M${x} -250 V-100 M${x - 70} -175 H${x + 70}`} stroke={K.edge} strokeWidth={6} /></g>)}</Cut></Pop>
    <Pop x={790} y={1270} k={R(1)} w={260} s={1.12}><Doll hat="turban" c={K.teal} mood={t > b ? 'grin' : 'flat'} look={-0.8} blink={blink(t)} l={t > b ? 60 : 16} r={t > b ? 128 : 16} />{cr > 0 && <g transform={`translate(0 ${lerp(-900, -440, cr)})`}><Cut p={[['M-54 0 L-66 -72 L-32 -38 L0 -84 L32 -38 L66 -72 L54 0Z', K.gold]]}>{[-32, 0, 32].map((x) => <circle key={x} cx={x} cy={-16} r={7} fill={K.rose} />)}</Cut></g>}</Pop>
    <path d={`M-40 1296 H${lerp(-160, 330, en) - 60}`} stroke={K.brown} strokeWidth={22} /><path d={`M-40 1292 H${lerp(-160, 330, en) - 60}`} stroke={K.gold} strokeWidth={9} />
    <Pop x={lerp(-160, 300, en)} y={1290} k={1} w={200} s={1.12}><Doll man hat="sailor" c={K.white} c2={K.sea} stripes beard hair={K.brown} mood="sly" look={0.7} blink={blink(t)} talk={say(t, 5) || say(t, 6)} l={t > b ? 20 : 150 + Math.sin(t * 8) * 12} r={t > b ? 82 + Math.sin(t * 5) * 7 : 24} /></Pop>
    <Bubble x={370} y={590} k={up(t, a + 1.6) * (t < b - 0.15 ? 1 : 0)} w={560} h={180} tail={-60}><T y={34} size={104}>أنا أفهمها!</T></Bubble>
    <Tag x={540} y={520} k={up(t, b + 0.45)} w={760} h={190} size={118} c={K.rose} ink={K.white} en="Princess Caraboo">الأميرة كارابو</Tag>
    <Tag x={548} y={710} k={up(t, b + 1.9)} w={350} h={136} size={66} c={K.gold} en="Island of Javasu">جزيرة جافاسو</Tag>
  </g>;
};
const Pirates: S = ({t, R}) => {
  const a = L[7].start, b = L[8].start, j = prog(t, b + 0.05, b + 0.85, lin), sw = prog(t, b + 1.0, b + 2.3, lin), px = lerp(400, 640, j), py = lerp(930, 1190, j) - Math.sin(j * Math.PI) * 250, splash = clamp01((t - b - 0.8) * 3) * (1 - clamp01((t - b - 1.1) * 2));
  return <g><Waves y={960} t={t} sp={1} c={K.teal} h={130} />
    <Pop x={lerp(700, 400, prog(t, IN[3], a + 0.9, easeOut))} y={1100} k={R(0)} w={520} s={1.08}><g transform={`rotate(${Math.sin(t * 1.8) * 3})`}><Ship pirate t={t} flag={K.rose} />
      <g transform="translate(-160 -126) scale(0.5)"><Doll man hat="bandana" patch beard c={K.leaf} mood="grin" look={0.8} l={20} r={t < b ? 95 : 150 + Math.sin(t * 9) * 14} /></g>{j <= 0 && <g transform="translate(0 -126) scale(0.5)"><Doll hat="turban" c={K.teal} mood="o" look={-0.7} l={118 + Math.sin(t * 12) * 12} r={118 - Math.sin(t * 12) * 12} /></g>}<g transform="translate(170 -126) scale(0.5)"><Doll man hat="bandana" hc={K.teal} c={K.rose} stripes c2={K.white} mood="sly" look={-0.8} l={t < b ? 95 : 150 - Math.sin(t * 9) * 14} r={20} /></g></g></Pop>
    <Waves y={1090} t={t} sp={2} h={120} />
    {j > 0 && j < 1 && <G x={px} y={py} s={0.62} r={lerp(0, 160, j)}><g transform="translate(0 200)"><Doll hat="turban" c={K.teal} mood="o" l={165} r={165} /></g></G>}
    {splash > 0 && Array.from({length: 9}, (_, i) => { const q = (i - 4) * 0.28, u = clamp01((t - b - 0.8) / 0.55); return <circle key={i} cx={640 + Math.sin(q) * 190 * u} cy={1160 - Math.cos(q) * 210 * u + u * u * 160} r={16 - i % 3 * 3} fill={K.edge} opacity={splash} />; })}
    {sw > 0 && <G x={lerp(650, 860, sw)} y={1190 + Math.sin(t * 7) * 12} s={0.74}><g transform="rotate(8)"><Head hat="turban" mood="smile" look={0.8} /></g><g transform={`translate(66 40) rotate(${-90 + Math.sin(t * 8) * 60})`}><Cut b={10} p={[['M-16 0 L-20 -110 H20 L16 0Z', K.teal], ['M-16 -122 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0', K.skin]]} /></g></G>}
    <Waves y={1200} t={t} sp={3} c="#5C9CC0" h={120} />
    <Pop x={985} y={1330} k={up(t, b + 0.4)} w={300}><Cut p={[['M-150 0 Q-130 -90 -60 -110 Q-40 -200 60 -210 L120 -200 V0Z', K.leaf], ['M-150 0 Q-130 -60 -50 -50 Q20 -40 120 -60 V0Z', K.gold]]} /></Pop>
    <Tag x={540} y={515} k={up(t, a + 0.2) * (t < b - 0.1 ? 1 : 0)} w={620} h={168} size={96} c={K.plum} ink={K.white} en="Kidnapped by pirates?">خطفها القراصنة؟</Tag>
    <Tag x={640} y={515} k={up(t, b + 0.3)} w={620} h={168} size={96} en="She swam ashore?">سبحت إلى الشاطئ؟</Tag></g>;
};
const Fake: S = ({t, R}) => {
  const a = L[9].start, b = L[10].start, c = L[11].start, go = prog(t, a + 0.55, a + 1.0, easeIn), pg = prog(t, b - 0.35, b + 0.1, easeInOut);
  return <g>{pg < 1 && <g transform={`translate(${-pg * 1100} 0)`}><Pop x={540} y={1230} k={R(0)} w={820} s={1.06}><Cut p={[['M-400 0 L-420 -580 L-140 -540 L140 -580 L420 -540 L400 -20 L140 -40 L-140 0Z', K.sky]]}><path d="M-140 -540 V0 M140 -580 V-40" stroke={K.sea} strokeOpacity={0.35} strokeWidth={6} /><path d="M-390 -470 q50 -36 96 0 t96 0 M150 -130 q40 -30 80 0 t80 0 M-360 -110 q40 -30 80 0 t80 0" fill="none" stroke={K.sea} strokeWidth={7} strokeLinecap="round" /><g transform="translate(300 -440)"><circle r={52} fill={K.edge} /><path d="M0 -46 L12 0 L0 46 L-12 0Z" fill={K.rose} /><path d="M-46 0 L0 -12 L46 0 L0 12Z" fill={K.plum} /></g>
        <path d="M-150 -240 Q-160 -350 -40 -360 Q40 -420 110 -340 Q190 -300 130 -230 Q60 -170 -20 -200 Q-110 -170 -150 -240Z" fill="none" stroke={K.ink} strokeWidth={6} strokeDasharray="16 14" opacity={go} /></Cut>
        {go < 1 && <g transform={`translate(0 ${go * 420}) rotate(${go * 24}) scale(${1 - go * 0.5})`} opacity={1 - go * go}><Cut p={[['M-150 -240 Q-160 -350 -40 -360 Q40 -420 110 -340 Q190 -300 130 -230 Q60 -170 -20 -200 Q-110 -170 -150 -240Z', K.leaf]]}><g transform="translate(-40 -262) scale(0.4)"><Tree c={K.teal} /></g><T x={20} y={-220} size={60}>جافاسو</T></Cut></g>}{go >= 1 && <G y={-262} k={up(t, a + 1.0)}><T size={180} c={K.rose} y={40}>؟</T></G>}</Pop>
      <Tag x={540} y={505} k={up(t, a + 1.0)} w={680} h={168} size={100} c={K.rose} ink={K.white} en="No Such Island">لا وجود للجزيرة!</Tag></g>}
    {pg > 0 && <g transform={`translate(${(1 - pg) * 1100} 0)`}><Pop x={648} y={1250} k={1} w={600} s={1}><Cut p={[['M-330 0 V-590 H330 V0Z', K.plum], ['M-300 -24 V-566 H0 V-24Z M0 -24 V-566 H300 V-24Z', K.white]]}><path d="M0 -566 V-24" stroke={K.stone} strokeWidth={9} />{Array.from({length: 18}, (_, i) => { const on = t > b + 0.1 + i * 0.09, col = i % 3, row = Math.floor(i / 3) % 3, pgx = i < 9 ? 1 : 0; return on ? <G key={i} k={up(t, b + 0.1 + i * 0.09)} x={(pgx ? 250 : -50) - col * 100} y={-470 + row * 160}><Glyph i={i * 5 + 1} x={0} y={0} s={1.9} c={[K.rose, K.teal, K.plum, K.ink][i % 4]} /></G> : null; })}</Cut></Pop>
      <Pop x={230} y={1320} k={R(1)} w={260} s={1.02}><Doll hat="turban" c={K.teal} mood={t > c ? 'sly' : 'smile'} look={0.9} blink={blink(t)} l={20} r={112 + Math.sin(t * 14) * 9} rh={<g transform="rotate(20)"><Cut b={8} sh={4} p={[['M0 20 L-10 -20 Q-46 -110 20 -170 Q50 -100 10 -20Z', K.rose]]}><path d="M0 20 L14 -140" stroke={K.white} strokeWidth={4} /></Cut></g>} /></Pop>
      <Tag x={540} y={510} k={up(t, c + 0.05)} w={700} h={168} size={96} c={K.gold} en="She made it up!">لغةٌ من تأليفها!</Tag></g>}
  </g>;
};
const Fame: S = ({t, R}) => {
  const a = L[12].start, b = L[13].start, n = prog(t, b - 0.1, b + 0.5, easeOut);
  return <g><Pop x={540} y={1010} k={R(0)} w={700}><Cut p={[['M-400 0 V-440 H-300 V0Z M300 0 V-440 H400 V0Z', K.rose], ['M-160 -150 V-540 H160 V-150Z', K.gold], ['M-126 -182 V-508 H126 V-182Z', K.sky]]}><g transform="translate(0 -300) scale(1.05)"><Head hat="turban" mood="smile" /></g></Cut></Pop>
    {[0, 1, 2].map((i) => <Pop key={i} x={[190, 540, 880][i]} y={[1230, 1290, 1230][i]} k={R(1 + i)} w={230} s={0.98}><Doll man={i === 1} hat={(['curls', 'bicorne', 'bonnet'] as const)[i]} hc={i === 2 ? K.gold : undefined} c={[K.plum, K.night, K.leaf][i]} mood={t > b ? 'flat' : 'o'} look={[0.7, 0, -0.7][i]} blink={blink(t, i)} l={t < b ? 150 + Math.sin(t * 10 + i) * 14 : 16} r={t < b ? 150 - Math.sin(t * 10 + i) * 14 : 16} stache={i === 1} /></Pop>)}
    {[0, 1, 2, 3, 4, 5].map((i) => { const s = a + 1.7 + i * 0.22, u = prog(t, s, s + 0.6, easeOut), k = 1 - n; return u > 0 && k > 0 ? <G key={i} x={[210, 860, 420, 690, 150, 930][i]} y={lerp(-300, [640, 600, 900, 940, 960, 930][i], u) - n * 200} r={lerp(70, [-12, 10, 8, -9, 6, -7][i], u)} s={0.62} k={k}><Paper face={<Head hat="turban" />} /></G> : null; })}
    {n > 0 && <g transform={`translate(540 ${lerp(1500, 800, n)}) rotate(${lerp(30, -4, n) + Math.sin(t * 3) * 1.2}) scale(1.45)`}><Paper face={<Head hat="turban" mood="smile" blink={blink(t)} />} /><circle cy={-32} r={100} fill="none" stroke={K.rose} strokeWidth={13} strokeDasharray={`${prog(t, b + 0.5, b + 1.0) * 654} 700`} transform="rotate(-90 0 -32)" /></g>}
    <Tag x={540} y={1180} k={up(t, b + 0.75)} w={580} h={164} size={102} c={K.rose} ink={K.white} en="The Mistake">غلطةُ الشهرة</Tag>
  </g>;
};
const Caught: S = ({t, R}) => {
  const a = L[14].start, b = L[15].start, fl = prog(t, b - 0.05, b + 0.35), sx = Math.max(0.03, Math.abs(1 - fl * 2));
  return <g><Pop x={300} y={1020} k={R(0)} w={300}><House c={K.dusk} roof={K.brown} w={320} h={270} lit /></Pop><Pop x={300} y={960} k={R(1)} w={300}><Cut p={[['M-150 -10 V-86 H150 V-10Z', K.gold]]}><T y={-32} size={52}>بنسيون</T></Cut></Pop>
    <Pop x={270} y={1300} k={R(2)} w={250} s={1.2}><Doll hat="mob" c={K.leaf} c2={K.gold} apron mood={t > b ? 'grin' : t > a + 1.4 ? 'o' : 'flat'} look={0.8} blink={blink(t)} talk={say(t, 15)} l={t > b ? 40 : 30} r={t > b ? 96 + Math.sin(t * 9) * 6 : 62} hair="#8D5A3A" /></Pop>
    <Pop x={740} y={1250} k={R(3)} w={480} s={1.5}><g transform="translate(0 -205)"><Paper /><g transform={`translate(0 0) scale(${0.62 * sx} 0.62)`}>{fl < 0.5 ? <Head hat="turban" mood="smile" blink={blink(t)} /> : <Head hat="bonnet" mood="o" blink={blink(t)} />}</g></g></Pop>
    {fl >= 1 && <Tag x={740} y={1210} k={up(t, b + 0.35)} w={480} h={150} size={84} c={K.gold} en="Mary Baker">ماري بيكر</Tag>}
    <Bubble x={430} y={560} k={up(t, b)} w={640} h={200} tail={-110}><T y={40} size={122} c={K.rose}>هذه ماري!</T></Bubble>
    {t < b && <Tag x={540} y={520} k={up(t, a + 0.25)} w={600} h={160} size={88} en="The Landlady">صاحبةُ البنسيون</Tag>}
  </g>;
};
const Forgive: S = ({t, R}) => {
  const a = L[16].start, b = L[17].start, c = L[18].start, off = prog(t, a + 0.1, a + 0.5), hug = prog(t, c, c + 0.5), out = prog(t, c + 0.75, c + 1.2, easeIn), sh = prog(t, c + 0.8, c + 2.4, easeOut);
  return <g>{out < 1 && <g transform={`translate(0 ${out * 60}) `} opacity={1 - out}><Pop x={540} y={1010} k={R(0)} w={600}><House c={K.page} roof={K.plum} w={560} h={250} /></Pop>
      <Pop x={lerp(760, 650, hug)} y={1280} k={R(1)} w={250} s={1.14}><Doll hat="none" c={K.teal} mood={t > c ? 'smile' : 'sad'} look={-0.6} blink={blink(t)} l={lerp(70, 84, hug)} r={14} bow={-hug * 5} lh={hug < 0.3 ? <g transform={`translate(-10 ${lerp(-150, 34, off)}) scale(0.72) translate(0 70)`}><Cut p={[['M-6 -100 Q-20 -190 44 -206 Q74 -160 26 -96Z', K.rose], ['M-74 -30 Q-96 -92 -30 -110 Q0 -124 36 -108 Q96 -92 74 -30 Q0 -62 -74 -30Z', K.teal]]} /></g> : undefined} /></Pop>
      <Pop x={lerp(290, 400, hug)} y={1290} k={R(2)} w={250} s={1.18}><Doll hat="bonnet" hc={K.gold} c={K.plum} hair="#7A4A33" mood={t > c ? 'smile' : 'flat'} look={0.7} blink={blink(t, 1)} l={14} r={t > c ? 80 : t > b ? 30 : 14} bow={hug * 5} /></Pop>
      {t > c && t < c + 1 && [0, 1, 2].map((i) => { const u = (t - c - i * 0.15) / 0.8; return u > 0 ? <path key={i} transform={`translate(${530 + (i - 1) * 90} ${860 - u * 170}) scale(${1.2 - i * 0.15})`} d="M0 30 Q-46 -4 -26 -28 Q-8 -40 0 -16 Q8 -40 26 -28 Q46 -4 0 30Z" fill={K.rose} stroke={K.edge} strokeWidth={7} opacity={1 - u * 0.8} /> : null; })}</g>}
    {sh > 0 && <g opacity={clamp01(sh * 5)}><Waves y={1000} t={t} sp={1} c={K.teal} h={130} /><g transform={`translate(${lerp(1150, 450, sh)} ${1130 + Math.sin(t * 2.2) * 8}) rotate(${Math.sin(t * 1.8) * 2.5}) scale(-1.02 1.02)`}><Ship t={t} flag={K.leaf} /><g transform="translate(180 -126) scale(-0.52 0.52)"><Doll hat="bonnet" c={K.teal} mood="grin" look={-0.6} l={140 + Math.sin(t * 9) * 16} r={14} /></g></g><Waves y={1120} t={t} sp={2} /><Waves y={1220} t={t} sp={3} c="#5C9CC0" h={110} /></g>}
    <Tag x={540} y={510} k={up(t, a + 0.15) * (t < b - 0.1 ? 1 : 0)} w={460} h={160} size={100} c={K.rose} ink={K.white} en="She Confessed">اعترفت!</Tag>
    <Tag x={540} y={510} k={up(t, b + 0.5) * (t < c - 0.1 ? 1 : 0)} w={560} h={160} size={96} en="Mrs Worrall">السيدة وورال</Tag>
    <Tag x={540} y={510} k={up(t, c + 0.95)} w={600} h={160} size={100} c={K.gold} en="To America!">إلى أمريكا!</Tag>
  </g>;
};
const Leech: S = ({t, R}) => {
  const a = L[19].start, b = L[20].start, wk = prog(t, a, a + 1.1, lin);
  const jar = (s: number, n: number) => <Cut p={[['M-74 0 Q-96 -20 -92 -90 Q-92 -170 -56 -186 H56 Q92 -170 92 -90 Q96 -20 74 0Z', '#CFE7E4'], ['M-66 -186 H66 V-216 H-66Z', K.brown]]}><path d="M-82 -120 H82 Q90 -20 70 -8 H-70 Q-90 -20 -82 -120Z" fill={K.sea} opacity={0.45} />{Array.from({length: n}, (_, i) => { const x = -46 + ((i * 37) % 92), y = -100 + ((i * 29) % 84), w = Math.sin(t * 5 + i * 2 + s) * 9; return <path key={i} d={`M${x} ${y} q${8 + w} 9 0 20 t0 20`} fill="none" stroke={K.hair} strokeWidth={11} strokeLinecap="round" />; })}<path d="M-66 -150 Q-74 -90 -66 -40" fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={8} strokeLinecap="round" /></Cut>;
  return <g><Pop x={640} y={1010} k={R(0)} w={600}><Cut p={[['M-330 0 V-300 H330 V0Z', K.stone], ['M-360 -300 L0 -420 L360 -300Z', K.teal]]}>{[-250, -150, 150, 250].map((x) => <rect key={x} x={x - 26} y={-240} width={52} height={90} fill={K.sky} stroke={K.edge} strokeWidth={6} />)}<path d="M-60 0 V-150 Q0 -200 60 -150 V0Z" fill={K.brown} /><circle cy={-340} r={34} fill={K.white} /><path d="M0 -362 V-318 M-22 -340 H22" stroke={K.rose} strokeWidth={15} /></Cut></Pop>
    <Pop x={lerp(-160, 250, wk)} y={1290 - Math.abs(Math.sin(t * 9)) * (wk < 1 ? 16 : 0)} k={1} w={250} s={1.16}><Doll hat="bonnet" c={K.brown} c2={K.gold} apron mood={t > b ? 'grin' : 'smile'} look={0.8} blink={blink(t)} l={16} r={t > b ? 86 + Math.sin(t * 6) * 6 : 30} /></Pop>
    <Pop x={690} y={1330} k={up(t, b - 0.1)} w={560}><Cut p={[['M-300 0 L-280 -130 H280 L300 0Z', K.plum], ['M-310 -130 H310 V-164 H-310Z', K.gold]]}><T y={-42} size={76} c={K.white}>علق طبي</T></Cut></Pop>
    {[0, 1, 2].map((i) => <Pop key={i} x={490 + i * 200} y={1172} k={up(t, b + 0.1 + i * 0.18)} w={0} s={i === 1 ? 1.05 : 0.88}>{jar(i, 5 + i)}</Pop>)}
    <Tag x={620} y={500} k={up(t, a + 0.3) * (t < b - 0.1 ? 1 : 0)} w={600} h={160} size={94} en="Back in England">العودة إلى إنجلترا</Tag>
    <Tag x={620} y={500} k={up(t, b + 0.9)} w={720} h={164} size={86} c={K.gold} en="Leeches for the Infirmary">علقٌ لمستشفى بريستول</Tag>
  </g>;
};
const Ask: S = ({t, R}) => {
  const a = L[21].start;
  return <g><Waves y={960} t={t} sp={1} c={K.teal} h={130} /><Pop x={540} y={1110} k={R(0)} w={760} s={1.1}><Cut p={[['M-360 0 Q-330 -110 -200 -120 Q-120 -260 20 -230 Q150 -290 220 -140 Q340 -120 360 0Z', K.leaf], ['M-360 0 Q-240 -60 -100 -40 Q60 -70 200 -40 Q300 -50 360 0Z', K.gold]]} /></Pop>
    <Pop x={270} y={960} k={R(1)} w={120} s={0.8}><Tree c={K.teal} /></Pop><Pop x={880} y={990} k={R(2)} w={150} s={0.8}><House c={K.dusk} roof={K.plum} w={130} h={190} tower lit /></Pop>
    <Waves y={1110} t={t} sp={2} />
    <Pop x={540} y={1060} k={R(3)} w={60} s={1.05}><Cut p={[['M-11 0 V-420 H11 V0Z', K.brown], ['M-270 -470 H250 L300 -380 L250 -290 H-270Z', K.white]]}><T y={-352} size={110} c={K.grey}>……………</T>{Math.sin(t * 8) > 0 && <path d="M150 -430 V-340" stroke={K.rose} strokeWidth={9} />}</Cut></Pop>
    <Pop x={260} y={1340} k={R(4)} w={250} s={1.02}><Doll hat="turban" c={K.teal} mood="sly" look={0.7} blink={blink(t)} l={20} r={130 + Math.sin(t * 5) * 10} /></Pop>
    {t > a + 0.8 && [0, 1, 2, 3].map((i) => <G key={i} x={[180, 420, 900, 830][i]} y={[600, 790, 520, 760][i] + Math.sin(t * 2 + i) * 12} k={up(t, a + 0.8 + i * 0.25)} r={Math.sin(t * 2 + i) * 10}><Glyph i={i + 1} x={0} y={0} s={2.1} c={[K.rose, K.plum, K.teal, K.sea][i]} /></G>)}
    <Waves y={1230} t={t} sp={3} c="#5C9CC0" h={100} x0={480} /></g>;
};

const SC: [S, string, string, number, string][] = [
  [Hook, 'الأميرة المزيّفة', 'The Fake Princess', 128, K.dusk], [Arrive, 'فتاةٌ من المجهول', 'A Girl from Nowhere', 122, K.sky], [Sailor, 'البحّار يترجم', 'The Sailor Translates', 128, K.page], [Pirates, 'حكايةُ القراصنة', 'The Pirate Tale', 128, '#8FC3D6'], [Fake, 'جزيرةٌ من الخيال', 'An Imaginary Island', 122, K.dusk],
  [Fame, 'نجمةُ المجتمع', 'Toast of the Town', 128, '#C9A3C4'], [Caught, 'انكشفت الحيلة', 'Found Out', 130, '#A9B7DA'], [Forgive, 'السماح', 'Forgiven', 150, K.sky], [Leech, 'مهنةٌ جديدة', 'A New Trade', 138, '#BFD8B8'], [Ask, 'ما اسمُ بلدك؟', 'Name Your Country', 134, K.dusk],
];
const Book: React.FC<{p: number}> = ({p}) => <g><path d="M28 1408 L112 1012 H968 L1052 1408 V1440 H28Z" fill="#1B1436" opacity={0.35} transform="translate(10 26)" /><path d="M12 1404 L104 1000 H976 L1068 1404 V1452 H12Z" fill={K.rose} />
  {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${24 + i * 2} ${1436 - i * 8} Q290 ${1408 - i * 8} 540 ${1440 - i * 8} Q790 ${1408 - i * 8} ${1056 - i * 2} ${1436 - i * 8}`} fill="none" stroke={i % 2 ? K.stone : K.edge} strokeWidth={8} />)}
  <path d="M30 1398 L118 994 Q330 976 540 1000 Q750 976 962 994 L1050 1398 Q790 1368 540 1402 Q290 1368 30 1398Z" fill={K.page} /><path d="M540 1000 L540 1402" stroke={K.brown} strokeOpacity={0.4} strokeWidth={6} /><path d="M540 1000 Q470 984 420 984 L380 1378 Q470 1382 540 1402 Q610 1382 700 1378 L660 984 Q610 984 540 1000Z" fill={K.brown} opacity={0.1} />
  {Array.from({length: 10}, (_, i) => { const x = 940 - i * 89, on = i < Math.floor(p); return <path key={i} d={`M${x - 34} 1450 H${x + 34} V${on ? 1492 : 1474} Q${x} ${on ? 1512 : 1488} ${x - 34} ${on ? 1492 : 1474}Z`} fill={on ? [K.gold, K.teal, K.leaf, K.dusk][i % 4] : K.grey} />; })}</g>;
const Scene: React.FC<{n: number; t: number}> = ({n, t}) => {
  const [A, ar, en, size, sky] = SC[n], a = IN[n], out = n === 0 ? 99 : IN[n + 1] ?? 99, fold = 1 - prog(t, out - 0.42, out - 0.12, easeIn), R = (i: number) => (n === 0 ? 1 : up(t, a + 0.1 + i * 0.07)) * fold, b = R(0);
  return <g>
    {b > 0.02 && <g transform={`translate(0 1004) skewX(${(1 - b) * 10}) scale(1 ${b}) translate(0 -1004)`}><path d="M110 1010 V520 Q130 430 250 420 Q330 366 420 410 Q540 350 660 410 Q750 366 830 420 Q950 430 970 520 V1010Z" fill="#1B1436" opacity={0.3} transform="translate(12 6)" stroke="#1B1436" strokeWidth={18} /><path d="M110 1010 V520 Q130 430 250 420 Q330 366 420 410 Q540 350 660 410 Q750 366 830 420 Q950 430 970 520 V1010Z" fill={sky} stroke={K.edge} strokeWidth={20} strokeLinejoin="round" /><path d="M112 1006 V880 Q300 800 520 870 Q760 780 968 880 V1006Z" fill="#fff" opacity={0.28} /></g>}
    <A t={t} R={R} />
    <g transform={`translate(540 ${lerp(-160, 226, n === 0 ? 1 : up(t, a + 0.02)) - (1 - fold) * 420}) rotate(${Math.sin(t * 1.4) * 0.7})`}><path d="M-300 -110 V-400 M300 -110 V-400" stroke={K.gold} strokeWidth={8} /><Cut p={[['M-440 -112 H440 V104 Q330 136 220 104 Q110 136 0 104 Q-110 136 -220 104 Q-330 136 -440 104Z', K.plum]]}><path d="M-420 -94 H420 V78 H-420Z" fill="none" stroke={K.gold} strokeWidth={5} /><T y={-8} size={size * 0.76} c={K.edge}>{ar}</T><T en y={64} size={42} c={K.gold}>{en}</T></Cut></g>
  </g>;
};
/** The leaf that carries one spread away: it swings over the fold, left to right as an Arabic book opens. */
const Leaf: React.FC<{t: number}> = ({t}) => {
  const i = IN.findIndex((s, j) => j > 0 && t > s - 0.24 && t < s + 0.3); if (i < 0) return null;
  const u = prog(t, IN[i] - 0.24, IN[i] + 0.3, easeInOut), a = Math.PI * (1 - u), c = Math.cos(a), h = Math.sin(a) * 300, X = (r: number) => 540 + c * r;
  return <path d={`M540 1000 Q${(540 + X(424)) / 2} ${985 - h * 0.7} ${X(424)} ${994 - h} L${X(510)} ${1398 - h * 1.35} Q${(540 + X(510)) / 2} ${1375 - h * 0.6} 540 1402Z`} fill={c < 0 ? K.page : K.edge} stroke={K.stone} strokeWidth={4} />;
};

export const Princess: React.FC = () => {
  const fr = useCurrentFrame(), t = fr / FPS;
  useSeasonFonts('700 80px "Aref Ruqaa"');
  const cur = IN.reduce((k, s, i) => (t >= s ? i : k), 0), end = S1('ask') + 0.45;
  return (
    <AbsoluteFill style={{background: K.night}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill={K.night} /><circle cx={540} cy={860} r={760} fill="#3A4A85" opacity={0.55} />{Array.from({length: 46}, (_, i) => <Star key={i} x={rand(i) * W} y={rand(i + 90) * H} r={5 + rand(i + 9) * 9} c={K.gold} o={0.25 + 0.35 * Math.abs(Math.sin(t * 1.2 + i))} />)}
        <Book p={cur + 1} /><Scene n={cur} t={t} /><Leaf t={t} />
      </svg>
      <Captions t={t} lines={L} y={1540} plate={K.edge} ink={K.ink} hot={K.rose} border={`6px solid ${K.plum}`} />
      {t > end && <div style={{position: 'absolute', left: 90, right: 90, top: 1470, padding: '6px 0 26px', textAlign: 'center', background: K.edge, border: `7px solid ${K.gold}`, fontFamily: 'Rakkas, serif', color: K.rose, fontSize: 128, lineHeight: 1.15, opacity: prog(t, end, end + 0.3)}}>باعوا الهوا<div style={{fontFamily: SF.display, fontSize: 54, color: K.ink}}>@mishirytv</div></div>}
      <Ident f={fr} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={fr} opacity={0.2} />
    </AbsoluteFill>
  );
};
