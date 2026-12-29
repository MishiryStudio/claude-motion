import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import tl from '../../../thinair/e05.json';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, SeasonGrain, SF, useSeasonFonts} from '../../tarboush/kit';
import {Ident} from '../kit';
import {Bridge, Case, Coin, Copy, Defs, G, HatOnly, Head, I, K, ln, Man, River, Stamp, T, Tag} from './art';
import '@fontsource/markazi-text/arabic-700.css';
import '@fontsource/markazi-text/latin-700.css';
import '@fontsource/old-standard-tt/latin-700.css';
import '@fontsource/unifrakturcook/latin-700.css';

export const E05 = tl;
const FPS = tl.fps, W = 1080, H = 1920, L = tl.lines, IDS = [...new Set(L.map((l) => l.scene))];
const S0 = (s: string) => L.find((l) => l.scene === s)!.start;
const S1 = (s: string) => L.filter((l) => l.scene === s).slice(-1)[0].end;
const up = (t: number, a: number) => sp(t * FPS, a, {damping: 11, stiffness: 200, mass: 0.7}, FPS);
const hit = (t: number, a: number) => prog(t, a, a + 0.16, easeIn);
const say = (t: number, i: number) => (t > L[i].start && t < L[i].end ? 0.5 + Math.sin(t * 21) * 0.5 : 0);
const blink = (t: number, s = 0) => clamp01(1 - Math.abs(((t + s) % 2.9) - 0.1) / 0.08);
const lin = (x: number) => x;
type S = React.FC<{t: number}>;
const IN = IDS.map((s, i) => (i === 0 ? -9 : i === 1 ? tl.ident.start + 0.7 : (S0(s) + S1(IDS[i - 1])) / 2 - 0.05));
// the picture box of the page, in page coordinates
const BX = 48, BY = 442, BW = 984, BH = 816, FLOOR = 1236;
const Sky: React.FC<{c?: 'h1' | 'white' | 'hatch'}> = ({c = 'white'}) => <><rect x={BX} y={BY} width={BW} height={BH} fill={c === 'white' ? K.white : `url(#n-${c})`} />{c === 'white' && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${BX} ${BY + 14 + i * 20} H${BX + BW}`} stroke={K.ink} strokeWidth={7 - i * 1.3} opacity={0.75} />)}</>;
const Cloud: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <G x={x} y={y} s={s}><I d="M-100 20 Q-130 -20 -80 -34 Q-60 -80 -10 -60 Q40 -90 66 -44 Q120 -44 104 20Z" /><path d="M-70 6 H60 M-50 -12 H30" stroke={K.ink} strokeWidth={4} /></G>;
const Floor: React.FC<{y?: number}> = ({y = 1190}) => <><rect x={BX} y={y} width={BW} height={BY + BH - y} fill="url(#n-hatch)" /><path d={`M${BX} ${y} H${BX + BW}`} stroke={K.ink} strokeWidth={6} /></>;

const Hook: S = ({t}) => {
  const tag = up(t, L[0].start + 1.0), deal = L[1].start - 0.15;
  return <g><Sky /><Cloud x={240 + t * 9} y={600} /><Cloud x={850 + t * 6} y={690} s={0.7} /><River y={1010} t={t} />
    <G x={560} y={960} s={0.98}><Bridge /></G>
    <G x={600} y={890} k={tag} r={Math.sin(t * 2.6) * 7}><path d="M0 -40 L-40 40 M0 -40 L40 40" stroke={K.ink} strokeWidth={6} /><Tag x={0} y={96} w={330} h={150} size={118} red>للبيع</Tag></G>
    <G x={270} y={1330} s={1.08}><Man hat="bowler" stache coat="h3" mood={t > deal ? 'grin' : 'sly'} look={0.7} blink={blink(t)} tilt={Math.sin(t * 3) * 3} l={[-150, -230]} r={t > deal ? [300, -170] : [200, -470 + Math.sin(t * 4) * 12]} /></G>
    {t > deal && Array.from({length: 9}, (_, i) => { const a = deal + 0.05 + i * 0.13, u = prog(t, a, a + 0.5, lin); return u > 0 && u < 1 ? <Coin key={i} x={lerp(1080, 690, u)} y={lerp(860, 1140, u) - Math.sin(u * Math.PI) * 170} a={t * 14 + i} /> : null; })}
    {t > deal && <G x={690} y={1166} k={up(t, deal + 0.3)}><I d="M-62 0 H62 L50 70 H-50Z" c="ink" /><Coin x={-24} y={-8} r={26} /><Coin x={18} y={-16} r={26} /></G>}
  </g>;
};
const NAMES: [string, string, 'fedora' | 'top' | 'cap', boolean][] = [['جيمس أوبراين', "James J. O'Brien", 'fedora', false], ['المأمور كينيدي', 'Warden Kennedy', 'top', true], ['السيد تايلور', 'Mr. Taylor', 'cap', false]];
const Name: S = ({t}) => {
  const a = IN[1], n = L[3].start - 0.15, sh = prog(t, n, n + 0.45, easeInOut), fl = Math.max(0, 1 - Math.abs(t - L[2].start - 1.0) / 0.12);
  return <g><Sky c="h1" />
    <G x={lerp(540, 300, sh)} y={850} s={lerp(1, 0.62, sh)} r={-2}><rect x={-330} y={-370} width={680} height={780} fill={K.ink} /><rect x={-345} y={-385} width={680} height={780} fill={K.white} {...ln} /><rect x={-310} y={-350} width={610} height={560} fill="url(#n-hatch)" {...ln} /><clipPath id="ph5"><rect x={-310} y={-350} width={610} height={560} /></clipPath><g clipPath="url(#ph5)"><G x={0} y={760} s={1.42}><Man hat="bowler" stache mood={t > n ? 'sly' : 'grin'} look={t > n ? 1 : Math.sin(t * 2) * 0.6} blink={blink(t)} talk={0} /></G></g><T y={286} size={104}>جورج باركر</T><T en y={368} size={54} c={K.red}>George C. Parker</T></G>
    {NAMES.map(([ar, en, hat, st], i) => <G key={en} x={[760, 770, 755][i]} y={[570, 830, 1090][i]} k={up(t, n + 0.35 + i * 0.42)} r={[2, -2, 1.5][i]}><rect x={-216} y={-104} width={450} height={222} fill={K.ink} /><rect x={-226} y={-114} width={450} height={222} fill={K.white} {...ln} /><G x={136} y={28} s={0.86}><Head hat={hat} stache={st} mood={i === 1 ? 'flat' : 'sly'} look={-0.6} blink={blink(t, i)} /></G><T x={-86} y={-6} size={52}>{ar}</T><T en x={-86} y={48} size={31} c={K.red}>{en}</T></G>)}
    <rect x={BX} y={BY} width={BW} height={BH} fill="#fff" opacity={fl * 0.9} />{a < 0 && null}
  </g>;
};
const Client: S = ({t}) => {
  const a = L[4].start, b = L[5].start, c = L[6].start, sh = prog(t, a - 0.4, b + 0.2, easeOut), wk = prog(t, b, b + 1.9, lin), q = up(t, c + 0.1), mx = lerp(880, 430, wk);
  return <g><Sky /><Cloud x={250} y={600} s={0.9} /><River y={1010} t={t} />
    <g transform={`translate(${lerp(1100, 0, sh)} ${Math.sin(t * 2) * 5})`}><I d="M560 860 H1200 V1080 H640 Q580 980 560 860Z" c="h3" /><path d="M570 900 H1200" stroke={K.white} strokeWidth={8} /><I d="M680 780 H1200 V860 H680Z" /><I d="M740 770 L752 600 H832 L844 770Z M900 770 L912 600 H992 L1004 770Z" c="red" />{[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 0.4 + i / 6) % 1; return <circle key={i} cx={(i % 2 ? 952 : 792) + u * 130} cy={590 - u * 130} r={14 + u * 40} fill="url(#n-h2)" stroke={K.ink} strokeWidth={4} opacity={1 - u} />; })}{[700, 780, 860, 940, 1010].map((x) => <circle key={x} cx={x} cy={826} r={15} fill={K.ink} />)}</g>
    <Floor y={1140} />
    <G x={mx} y={1226} s={0.98}><Man hat="cap" coat="hatch" mood={t > c ? 'o' : 'smile'} look={t > c ? Math.sin(t * 5) : -0.8} blink={blink(t)} walk={wk > 0 && wk < 1 ? t * 9 : undefined} l={[-110, -230]} r={[130, -190]} lh={<g transform="translate(-10 20)"><Case /></g>} /></G>
    {t > c - 0.2 && <><G x={620} y={690} k={q}><T size={230} c={K.red} y={0}>؟</T></G><G x={760} y={940} k={q} r={-5}><I d="M-150 -190 H130 Q150 -190 150 -170 V190 H-150Z" c="ink" /><I d="M-140 -178 H126 V176 H-140Z" c="red" /><T y={-20} size={82} c={K.white}>قوانين</T><T y={60} size={82} c={K.white}>البلد</T><T en y={126} size={40} c={K.white}>The Law</T></G></>}
    <Tag x={820} y={530} k={up(t, a + 0.35) * (t < b ? 1 : 0)} w={330} h={110} size={74}>زبونٌ جديد</Tag>
  </g>;
};
const Offer: S = ({t}) => {
  const a = L[7].start, b = L[8].start, c = L[9].start, d = L[10].start, sold = hit(t, b + 0.65), gate = prog(t, c + 0.25, c + 0.8, easeOut), n = Math.max(0, Math.floor((t - d - 0.35) / 0.32));
  return <g><Sky /><Cloud x={860} y={590} s={0.7} /><G x={540} y={1090} s={1.35}><g transform="translate(0 0)"><Bridge span={620} /></g></G><rect x={BX} y={1090} width={BW} height={170} fill="url(#n-h1)" /><path d={`M${BX} 1092 H${BX + BW} M${BX} 1232 H${BX + BW}`} stroke={K.ink} strokeWidth={7} />
    {t > d - 0.2 && [0, 1, 2, 3].map((i) => { const x = 1220 + i * 300 - (t - d + 0.2) * 420; return x > -100 && x < 1250 ? <G key={i} x={x} y={1236} s={0.62}><Man hat={(['top', 'cap', 'scarf', 'fedora'] as const)[i]} coat={(['h3', 'hatch', 'h2', 'white'] as const)[i]} dress={i === 2} mood={x < 470 ? 'flat' : 'smile'} look={-0.7} walk={t * 11 + i} /></G> : null; })}
    {gate > 0 && <g transform={`translate(0 ${(1 - gate) * -500})`}><I d="M392 700 H452 V1240 H392Z" c="wood" /><G x={422} y={930} r={d - 0.1 < t ? -62 + 8 * Math.sin(t * 9) : 0}><I d="M0 -17 H520 V17 H0Z" /><path d="M60 -15 L90 15 M160 -15 L190 15 M260 -15 L290 15 M360 -15 L390 15 M460 -15 L490 15" stroke={K.red} strokeWidth={26} /></G><Tag x={600} y={770} w={330} h={150} size={84} en="Toll">رسم عبور</Tag></g>}
    <G x={205} y={1250} s={0.92}><Man hat="bowler" stache coat="h3" mood="grin" look={0.8} blink={blink(t)} talk={say(t, 8) || say(t, 9) || say(t, 10)} l={[-110, -220]} r={t > c ? [150, -260] : [180, -440 + Math.sin(t * 5) * 16]} tilt={Math.sin(t * 4) * 3} /></G>
    {t > d + 0.2 && [0, 1, 2, 3, 4].map((i) => { const u = ((t - d) * 1.5 + i / 5) % 1; return <Coin key={i} x={lerp(700, 420, u)} y={1050 - Math.sin(u * Math.PI) * 210 - u * 60} a={t * 13 + i} />; })}
    {t < b + 0.1 && t > a - 0.1 && <G x={620} y={690} k={up(t, a + 0.1)} r={-4}><Tag x={0} y={0} w={620} h={190} size={120} red en="Special Offer">عرضٌ خاص!</Tag></G>}
    {t < c + 0.2 && <Stamp x={690} y={820} k={sold} w={500} size={170}>مَبيع!</Stamp>}
    {n > 0 && <Tag x={850} y={590} w={270} h={130} size={96}>{`$${Math.min(n, 9) * 5}`}</Tag>}
  </g>;
};
const Count: S = ({t}) => {
  const a = L[11].start, b = L[12].start, c = L[13].start, stop = up(t, b), mix = prog(t, c + 0.9, c + 2.6, easeInOut), sw = prog(t, c - 0.25, c + 0.35, easeInOut), num = 1 + Math.floor(Math.max(0, t - IN[4]) * 11) % 9;
  return <g><Sky c="hatch" />
    <g opacity={1 - sw}><rect x={170} y={560} width={740} height={560} rx={24} fill={K.ink} /><rect x={155} y={545} width={740} height={560} rx={24} fill={K.white} {...ln} strokeWidth={9} /><T x={525} y={650} size={92}>عدد مرات البيع</T>{[0, 1, 2].map((i) => <g key={i}><rect x={205 + i * 220} y={700} width={200} height={300} rx={14} fill={K.ink} /><path d={`M205 ${850} h200`} stroke={K.white} strokeWidth={0} /><g transform={`translate(${305 + i * 220} 850)`}>{t < b ? <T en y={86 + ((t * 11) % 1) * 20 - 10} size={250} c={K.white}>{String((num + i * 4) % 10)}</T> : <G k={stop}><T y={80} size={280} c={K.white}>؟</T></G>}</g></g>)}<T en x={525} y={1066} size={50} c={K.red}>Times Sold</T></g>
    {sw > 0 && <g opacity={sw}><rect x={BX} y={BY} width={BW} height={BH} fill={K.white} />
      {([[-1, 'الحقيقة', 'Fact', 'none'], [1, 'الأسطورة', 'Legend', 'red']] as const).map(([s, ar, en, fl]) => <g key={en} transform={`translate(${540 + s * lerp(470, 165, mix)} 850)`} style={{mixBlendMode: 'multiply'}}><circle r={305} fill={fl === 'red' ? K.red : 'url(#n-h2)'} opacity={fl === 'red' ? 0.85 : 1} /><circle r={305} fill="none" stroke={K.ink} strokeWidth={8} /></g>)}
      <Tag x={lerp(210, 300, mix)} y={850} w={300} h={140} size={86} en="Fact">الحقيقة</Tag><Tag x={lerp(870, 780, mix)} y={850} w={320} h={140} size={86} red en="Legend">الأسطورة</Tag>
      <G x={540} y={850} k={up(t, c + 2.7)} s={0.72}><Head hat="bowler" stache mood="sly" look={Math.sin(t * 4)} /></G></g>}
    {a < 0 && null}
  </g>;
};
const Escape: S = ({t}) => {
  const a = L[14].start, b = L[15].start, hop = prog(t, b + 0.1, b + 0.65, easeInOut), on = hop >= 1, walk = prog(t, b + 0.85, b + 2.95, lin), px = lerp(620, -140, walk), sal = up(t, b + 1.15);
  return <g><Sky c="h1" /><Floor y={1170} />
    <g><rect x={470} y={560} width={420} height={612} fill={K.white} {...ln} strokeWidth={8} /><rect x={480} y={570} width={400} height={600} fill="url(#n-h3)" /></g>
    <path d="M944 640 V690" stroke={K.ink} strokeWidth={14} strokeLinecap="round" />
    {hop < 1 && <G x={lerp(955, 620, hop)} y={lerp(690, 700, hop) - Math.sin(hop * Math.PI) * 160} r={hop * 360}><HatOnly hat="fedora" /></G>}
    {!on && <G x={lerp(955, 620, hop)} y={lerp(1190, 1190, hop) - Math.sin(hop * Math.PI) * 90} s={0.86}><I d="M-70 -432 Q0 -466 70 -432 L98 -120 H-98Z" c="h3" /><path d="M0 -440 V-120" {...ln} />{[-360, -300, -240].map((y) => <circle key={y} cx={18} cy={y} r={9} fill={K.red} {...ln} strokeWidth={3} />)}</G>}
    <G x={px} y={1210} s={0.98} sx={1}><Man hat={on ? 'fedora' : 'none'} stache long={on} coat={on ? 'h3' : 'hatch'} mood={on ? 'sly' : 'flat'} look={on ? -0.8 : 0.9} blink={blink(t)} walk={walk > 0 && walk < 1 ? t * 8 : undefined} l={[-110, -230]} r={[110, -230]} /></G>
    <g opacity={1 - prog(t, b + 0.4, b + 0.9)}>{Array.from({length: 7}, (_, i) => <path key={i} d={`M${500 + i * 60} 565 V1170`} stroke={K.ink} strokeWidth={17} />)}<path d="M475 800 H885" stroke={K.ink} strokeWidth={17} /></g>
    <path d="M470 560 H890 V1172 M470 560 V1172" fill="none" stroke={K.ink} strokeWidth={16} />
    <G x={245} y={1230} s={0.94}><Man hat="guard" coat="h2" mood={sal > 0 ? 'flat' : 'smile'} look={walk > 0 ? lerp(0.9, -0.8, walk) : 0.6} blink={blink(t, 1)} l={[-110, -210]} r={sal > 0 ? [70, lerp(-300, -545, clamp01(sal))] : [120, -210]} bend={[1, -1.6]} /></G>
    <Tag x={290} y={530} k={up(t, a + 0.15)} w={330} h={116} size={80} red>يُحكى أنّ…</Tag>
  </g>;
};
const Cheque: S = ({t}) => {
  const a = L[16].start, b = L[17].start, no = hit(t, a + 1.7), wr = prog(t, b + 0.1, b + 1.3, lin), st = hit(t, b + 1.75), sl = prog(t, b - 0.35, b + 0.1, easeOut);
  return <g><Sky c="h1" />
    <G x={540} y={1010} s={0.98}><Bridge span={580} /></G><River y={1080} t={t} h={180} />
    {t < b && no > 0 && <g transform={`translate(540 850) scale(${lerp(1.8, 1, no)})`}><path d="M-230 -230 L230 230 M230 -230 L-230 230" stroke={K.red} strokeWidth={62} strokeLinecap="round" opacity={0.92} /></g>}
    {sl > 0 && <g transform={`translate(540 ${lerp(1500, 850, sl)}) rotate(-4)`}><rect x={-446} y={-236} width={912} height={500} fill={K.ink} /><rect x={-460} y={-250} width={912} height={500} fill={K.white} {...ln} strokeWidth={8} /><rect x={-440} y={-230} width={872} height={460} fill="none" stroke={K.ink} strokeWidth={3} /><rect x={-440} y={-230} width={872} height={92} fill="url(#n-h1)" /><T en x={-400} y={-160} size={56} anchor="start">Bank Cheque</T><T x={400} y={-160} size={76} anchor="start">شيك</T>
      <path d="M-400 -30 H140 M-400 60 H140 M-400 170 H-60" stroke={K.ink} strokeWidth={3} /><rect x={180} y={-90} width={230} height={110} fill={K.paper} {...ln} /><clipPath id="wr"><rect x={-420} y={-240} width={840 * wr} height={480} /></clipPath><g clipPath="url(#wr)"><path d="M-390 -44 q20 -50 40 0 t40 0 t40 -14 t40 14 q30 -50 50 0 t50 0 t60 -8 M-390 46 q30 -40 50 0 q20 -50 50 0 t60 0 t70 -10 t60 10 M-380 160 q40 -110 60 -10 q20 -60 50 0 q30 -40 60 0 q20 -20 90 -20" fill="none" stroke={K.ink} strokeWidth={6} strokeLinecap="round" /><T en x={295} y={-8} size={96} c={K.red}>$150</T></g>
      {wr > 0 && wr < 1 && <G x={-420 + 840 * wr} y={-20 + Math.sin(t * 40) * 26} r={24}><I d="M0 0 L16 -50 L50 -270 L86 -262 L48 -40Z" c="ink" /></G>}
      <Stamp x={40} y={70} k={st} w={440} size={160}>مُزوَّر!</Stamp></g>}
    {t < b && <Tag x={540} y={540} k={up(t, a + 0.2)} w={560} h={120} size={82}>ما الذي أوقعه؟</Tag>}
  </g>;
};
const Prison: S = ({t}) => {
  const a = L[18].start, b = L[19].start, sl = prog(t, a + 1.5, a + 1.75, easeIn), z = prog(t, b - 0.3, b + 0.5, easeInOut), y = 1928 + Math.floor(prog(t, b + 0.2, b + 1.6, lin) * 9);
  return <g><Sky c="hatch" />
    {z < 1 && <g opacity={1 - z}><rect x={BX} y={BY} width={BW} height={BH} fill="url(#n-h2)" /><G x={540} y={1370} s={1.32}><Man hat="none" stache coat="hatch" mood={sl > 0 ? 'sad' : 'flat'} look={0} blink={blink(t)} l={sl >= 1 ? [-130, -400] : [-120, -210]} r={sl >= 1 ? [130, -400] : [120, -210]} bend={[2, -2]} /></G><g transform={`translate(${lerp(-1100, 0, sl)} 0)`}>{Array.from({length: 9}, (_, i) => <path key={i} d={`M${100 + i * 110} ${BY - 10} V${BY + BH + 10}`} stroke={K.ink} strokeWidth={30} />)}{Array.from({length: 9}, (_, i) => <path key={i} d={`M${94 + i * 110} ${BY - 10} V${BY + BH + 10}`} stroke={K.white} strokeWidth={6} />)}<path d={`M0 620 H1100 M0 1130 H1100`} stroke={K.ink} strokeWidth={34} /></g></g>}
    {z > 0 && <g opacity={z}><Sky /><Cloud x={830 + t * 4} y={590} s={0.8} /><circle cx={230} cy={620} r={60} fill={K.white} {...ln} />
      <I d="M120 820 H960 V1130 H120Z" c="h2" />{Array.from({length: 24}, (_, i) => <rect key={i} x={168 + (i % 8) * 98} y={850 + Math.floor(i / 8) * 90} width={42} height={58} fill={i === 11 ? K.red : K.ink} />)}{[90, 850].map((x) => <g key={x}><I d={`M${x} 1140 V730 H${x + 140} V1140Z`} c="h1" /><I d={`M${x - 14} 730 L${x + 70} 640 L${x + 154} 730Z`} c="ink" /><rect x={x + 48} y={780} width={44} height={66} fill={K.ink} /></g>)}<River y={1140} t={t} h={120} />
      <Tag x={540} y={735} k={up(t, b + 0.1)} w={520} h={156} size={78} en="Sing Sing Prison">سجن سينج سينج</Tag></g>}
    <Tag x={800} y={545} k={up(t, a + 0.15)} w={280} h={130} size={112} red>{String(Math.min(1937, y))}</Tag>
    {z <= 0 && <Stamp x={350} y={980} k={hit(t, a + 1.95)} w={440} size={170}>مؤبَّد</Stamp>}
  </g>;
};
const Bubble: React.FC<{x: number; y: number; k: number; w: number; h: number; tail: number; red?: boolean; children: React.ReactNode}> = ({x, y, k, w, h, tail, red, children}) => <G x={x} y={y} k={k}><I d={`M${-w / 2} ${-h / 2} H${w / 2} V${h / 2} H${tail + 40} L${tail} ${h / 2 + 70} L${tail - 30} ${h / 2} H${-w / 2}Z`} c={red ? 'red' : 'white'} s={7} />{children}</G>;
const Saying: S = ({t}) => {
  const a = L[20].start, b = L[21].start;
  return <g><Sky c="h1" /><Floor />
    <G x={800} y={1240} s={0.86}><Man hat="cap" coat="hatch" mood={t > b + 0.6 ? 'o' : 'smile'} look={-0.8} blink={blink(t, 1)} talk={t > a + 0.4 && t < a + 3 ? say(t, 20) : 0} l={[-130, -330]} r={[120, -220]} tilt={Math.sin(t * 5) * 3} /></G>
    <G x={270} y={1240} s={0.86}><Man hat="fedora" coat="h3" mood={t > b ? 'grin' : 'flat'} look={0.8} blink={blink(t)} talk={say(t, 21)} l={[-120, -220]} r={t > b ? [190, -400] : [120, -220]} /></G>
    <Bubble x={720} y={540} k={up(t, a + 0.35) * (t < b - 0.1 ? 1 : 0)} w={540} h={140} tail={60}><T y={24} size={76}>أنا أصدّق كلّ شيء!</T></Bubble>
    <Bubble x={430} y={548} k={up(t, b - 0.05)} w={700} h={176} tail={-150} red><T y={2} size={90} c={K.white}>عندي جسرٌ للبيع!</T><T en y={64} size={42} c={K.white}>I have a bridge to sell you</T></Bubble>
    <G x={535} y={980} k={up(t, b + 0.7)} s={0.24}><Bridge span={560} draw={0.62} /></G>
  </g>;
};
const Ask: S = ({t}) => {
  const a = S0('ask'), tr = prog(t, a + 0.5, a + 3.6, lin), x = lerp(1350, 250, tr);
  return <g><Sky /><Cloud x={260 + t * 5} y={760} s={0.8} /><River y={1110} t={t} h={150} /><G x={540} y={1050} s={1.06}><Bridge /></G>
    <g transform={`translate(${x} ${1044 + Math.sin(t * 22) * 2})`}><I d="M-190 -170 H190 V-30 H-190Z" c="red" /><I d="M-206 -190 H206 V-166 H-206Z" />{[-150, -76, -2, 72].map((q) => <I key={q} d={`M${q} -150 h56 v58 h-56Z`} c="white" />)}<path d="M0 -190 L40 -250 L-20 -286" fill="none" {...ln} strokeWidth={7} />{[-110, 110].map((q) => <g key={q} transform={`translate(${q} -16) rotate(${-t * 260})`}><circle r={26} fill={K.white} {...ln} /><path d="M-20 0 H20 M0 -20 V20" {...ln} strokeWidth={4} /></g>)}<T y={-52} size={48} c={K.white}>ترام 30</T></g>
    <Bubble x={540} y={600} k={up(t, a + 0.05)} w={760} h={220} tail={-120}><T y={34} size={110} c={K.grey}>{'عندي …… للبيع!'}</T>{Math.sin(t * 9) > 0 && <rect x={30} y={-46} width={8} height={96} fill={K.red} />}</Bubble>
  </g>;
};

const SC: [S, string, string, number][] = [
  [Hook, 'جسرٌ للبيع!', 'Bridge for Sale', 168], [Name, 'صاحبُ الجسر', 'The Bridge Man', 160], [Client, 'الزبونُ المثالي', 'The Perfect Mark', 150], [Offer, 'عرضٌ لا يُفوَّت', 'An Offer You Can’t Refuse', 150], [Count, 'كم مرةً باعه؟', 'How Many Times?', 156],
  [Escape, 'هروبٌ بالقبّعة', 'Out in the Warden’s Hat', 150], [Cheque, 'شيكٌ بـ150 دولارًا', 'A $150 Cheque', 136], [Prison, 'حكمٌ مؤبَّد', 'Life at Sing Sing', 160], [Saying, 'مثلٌ أمريكي', 'An American Saying', 160], [Ask, 'وماذا نقول نحن؟', 'And What Do We Say?', 146],
];
const Page: React.FC<{n: number; t: number}> = ({n, t}) => {
  const [A, ar, en, size] = SC[n], a = n === 0 ? -2 : IN[n] + 0.12, pr = prog(t, a, a + 0.5, easeInOut), rx = lerp(1060, 20, pr);
  return <g>
    <rect width={W} height={H} fill={K.paper} />{Array.from({length: 90}, (_, i) => <circle key={i} cx={rand(i + n * 7) * W} cy={rand(i + 200) * H} r={1 + rand(i + 5) * 2} fill="#6B5632" opacity={0.35} />)}
    <path d="M48 84 H1032 M48 146 H1032" stroke={K.ink} strokeWidth={4} /><path d="M48 76 H1032" stroke={K.ink} strokeWidth={9} />
    <T en="bl" y={130} x={540} size={48}>The Thin Air Times</T><T x={1026} y={130} size={40} anchor="start">باعوا الهوا</T><T en x={54} y={128} size={32} anchor="start">{`Page ${n + 1}`}</T>
    <clipPath id={`hd${n}`}><rect x={rx} y={150} width={W - rx} height={290} /></clipPath><g clipPath={`url(#hd${n})`}><T x={540} y={298} size={size}>{ar}</T><path d="M230 372 H60 M850 372 H1020" stroke={K.ink} strokeWidth={4} /><T en x={540} y={396} size={50} c={K.red}>{en}</T></g>
    {pr > 0 && pr < 1 && <g transform={`translate(${rx} 0)`}><rect x={-34} y={156} width={68} height={270} rx={14} fill={K.ink} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-24 + ((t * 160 + i * 17) % 52)} 164 V418`} stroke="#5A5148" strokeWidth={4} />)}<rect x={-9} y={136} width={18} height={310} fill={K.grey} /></g>}
    <Copy x={48} y={1318} w={300} n={27} seed={n * 31} head={1} /><Copy x={390} y={1318} w={300} n={27} seed={n * 31 + 400} head={1} /><Copy x={732} y={1318} w={300} n={27} seed={n * 31 + 800} head={1} /><path d="M369 1284 V1826 M711 1284 V1826" stroke={K.ink} strokeWidth={2.5} />
    <clipPath id={`bx${n}`}><rect x={BX} y={BY} width={BW} height={BH} /></clipPath><g clipPath={`url(#bx${n})`}><A t={t} /></g><rect x={BX} y={BY} width={BW} height={BH} fill="none" stroke={K.ink} strokeWidth={8} /><rect x={BX - 10} y={BY - 10} width={BW + 20} height={BH + 20} fill="none" stroke={K.ink} strokeWidth={2.5} />
    <rect width={W} height={H} fill="url(#n-age)" />
  </g>;
};

export const BridgeForSale: React.FC = () => {
  const fr = useCurrentFrame(), t = fr / FPS;
  useSeasonFonts('700 80px "Markazi Text"');
  // each new page comes spinning at the camera, the way old films break the news
  const LEAD = 0.36, LEN = 0.62, cur = IN.reduce((k, s, i) => (t >= s - LEAD ? i : k), 0), k = cur < 2 ? 1 : prog(t, IN[cur] - LEAD, IN[cur] - LEAD + LEN, lin), e = easeOut(k), end = S1('ask') + 0.45, land = cur < 2 ? 0 : Math.exp(-Math.max(0, t - IN[cur] - 0.1) * 9) * (k >= 0.6 ? 1 : 0);
  const p = cur + (cur > 0 ? prog(t, IN[cur] - LEAD, IN[cur] + 0.3) : 1);
  return (
    <AbsoluteFill style={{background: K.ink}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        <Defs />
        {k < 1 && <Page n={cur - 1} t={t} />}
        <g transform={k < 1 ? `translate(540 960) rotate(${(1 - e) * -760}) scale(${lerp(0.02, 1, e)}) translate(-540 -960)` : `translate(540 960) scale(${1 + land * 0.012}) translate(-540 -960)`}>{k < 1 && <rect x={26} y={30} width={W} height={H} fill="#000" opacity={0.35} />}<Page n={cur} t={t} /></g>
        {Array.from({length: 10}, (_, i) => <rect key={i} x={952 - i * 101} y={1846} width={80} height={16} fill={i < Math.floor(p) ? K.red : K.paper} stroke={K.ink} strokeWidth={4} />)}
      </svg>
      <Captions t={t} lines={L} y={1470} plate={K.white} ink={K.ink} hot={K.red} border={`6px solid ${K.ink}`} />
      {t > end && <div style={{position: 'absolute', left: 90, right: 90, top: 1400, padding: '6px 0 26px', textAlign: 'center', background: K.white, border: `7px solid ${K.ink}`, fontFamily: 'Rakkas, serif', color: K.red, fontSize: 128, lineHeight: 1.15, opacity: prog(t, end, end + 0.3)}}>باعوا الهوا<div style={{fontFamily: SF.display, fontSize: 54, color: K.ink}}>@mishirytv</div></div>}
      <Ident f={fr} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={fr} opacity={0.14} />
    </AbsoluteFill>
  );
};
