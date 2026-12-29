import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import tl from '../../../thinair/e10.json';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, SeasonGrain, SF, useSeasonFonts} from '../../tarboush/kit';
import {Ident} from '../kit';
import {Bubble, Burst, Bust, Cap, Defs, G, I, K, ln, Pan, Rays, Sea, Speed, Suit, T, Warship} from './art';
import '@fontsource/changa/arabic-800.css';
import '@fontsource/changa/latin-800.css';
import '@fontsource/bangers/latin-400.css';

export const E10 = tl;
const FPS = tl.fps, W = 1080, H = 1920, L = tl.lines, IDS = [...new Set(L.map((l) => l.scene))];
const S0 = (s: string) => L.find((l) => l.scene === s)!.start;
const S1 = (s: string) => L.filter((l) => l.scene === s).slice(-1)[0].end;
const up = (t: number, a: number) => sp(t * FPS, a, {damping: 11, stiffness: 210, mass: 0.7}, FPS);
const hit = (t: number, a: number) => prog(t, a, a + 0.16, easeIn);
const say = (t: number, i: number) => (t > L[i].start && t < L[i].end ? 0.5 + Math.sin(t * 21) * 0.5 : 0);
const blink = (t: number, s = 0) => clamp01(1 - Math.abs(((t + s) % 2.9) - 0.1) / 0.08);
const lin = (x: number) => x;
type S = React.FC<{t: number}>;
type Q = [number, number][];
const IN = IDS.map((s, i) => (i === 0 ? -9 : i === 1 ? tl.ident.start + 0.7 : (S0(s) + S1(IDS[i - 1])) / 2 - 0.05));
/** Panel i of a page opens with spoken line n; the first one is already there when the page lands. */
const pk = (t: number, n: number, first = false) => (first ? 1 : prog(t, L[n].start - 0.16, L[n].start + 0.12, easeOut));
const A0 = 40, B0 = 1040, Y0 = 338, Y1 = 1424;

const Hook: S = ({t}) => {
  const b = L[1].start, k = prog(t, b - 0.12, b + 0.12, easeOut);
  return <g><Pan id="h1" p={[[A0, Y0], [B0, Y0], [B0, 960], [A0, 1050]]} k={1} bg={K.cyan} dot="white"><Rays x={300} y={560} c={K.white} t={t} o={0.35} /><g transform={`translate(350 ${800 + Math.sin(t * 2) * 7}) rotate(${Math.sin(t * 1.7) * 1.5})`}><Warship s={0.92} /></g><Sea y={800} t={t} h={320} />
      <G x={760} y={1030} s={1.12}><Bust suit="doctor" mood="grin" look={-0.6} blink={blink(t)} tilt={Math.sin(t * 2.4) * 2} /></G>
      <G x={535} y={850} r={-24 + Math.sin(t * 5) * 9} s={1.15}><I d="M-15 0 H15 V150 H-15Z" c={K.grey} /><I d="M-15 0 Q-22 -70 15 -112 V0Z" /></G>
      <Cap x={300} y={410} k={up(t, 1.3)} w={460} h={110} size={62}>طبيبٌ وجرّاح؟</Cap></Pan>
    <Pan id="h2" p={[[A0, 1078], [B0, 988], [B0, Y1], [A0, Y1]]} k={k} bg={K.red} dot="ink"><Rays x={540} y={1230} c={K.orange} t={t} /><G x={270} y={1240} r={-7 + Math.sin(t * 3) * 1.5}><I d="M-190 -130 H190 V130 H-190Z" /><I d="M-172 -112 H172 V112 H-172Z" c={K.paper} w={4} /><T y={-40} size={58}>شهادة طب</T><path d="M-130 10 H130 M-100 46 H100" stroke={K.grey} strokeWidth={10} /><T y={96} size={190} c={K.red} out={14}>؟</T></G>
      <Burst x={730} y={1220} k={up(t, b + 0.12)} w={600} h={330} size={104} en="No Medical School!">بلا شهادة!</Burst></Pan></g>;
};
const Ship: S = ({t}) => {
  const a = L[2].start, b = L[3].start, c = L[4].start;
  return <g><Pan id="s1" p={[[A0, Y0], [B0, Y0], [B0, 640], [A0, 700]]} k={1} bg={K.orange} dot="red"><path d="M0 720 L140 560 L260 640 L420 500 L560 620 L720 480 L880 600 L1080 520 V760 H0Z" fill={K.ink} />{[0, 1, 2].map((i) => { const s = a + 0.4 + i * 0.7, u = clamp01((t - s) / 0.5); return u > 0 && u < 1 ? <G key={i} x={[250, 620, 880][i]} y={[520, 470, 500][i]} k={0.4 + u} o={1 - u * u}><path d="M0 -90 L26 -36 L84 -46 L46 0 L84 46 L26 36 L0 90 L-26 36 L-84 46 L-46 0 L-84 -46 L-26 -36Z" fill={K.yellow} {...ln} /></G> : null; })}
      <Cap x={230} y={425} k={up(t, a + 0.9)} w={300} h={120} size={104}>1951</Cap><Cap x={760} y={425} k={up(t, a + 2.2)} w={430} h={130} size={74} c={K.white} en="Korean War">حربُ كوريا</Cap></Pan>
    <Pan id="s2" p={[[A0, 728], [B0, 668], [B0, 1000], [A0, 1040]]} k={pk(t, 3)} bg={K.cyan} dot="white"><g transform={`translate(${lerp(1000, 580, prog(t, b - 0.1, b + 1.2, easeOut))} ${950 + Math.sin(t * 2) * 7}) rotate(${Math.sin(t * 1.7) * 1.4})`}><Warship s={0.98} /></g><Sea y={945} t={t} h={150} /><Cap x={270} y={800} k={up(t, b + 1.1)} w={380} h={130} size={72} en="HMCS Cayuga">المدمّرة كايوجا</Cap></Pan>
    <Pan id="s3" p={[[A0, 1068], [B0, 1028], [B0, Y1], [A0, Y1]]} k={pk(t, 4)} bg={K.yellow} dot="orange"><Rays x={740} y={1300} c={K.white} t={t} o={0.6} /><G x={760} y={1440} s={0.82}><Bust suit="navy" mood="smile" look={-0.5} blink={blink(t)} tilt={Math.sin(t * 2) * 2} /></G><Cap x={310} y={1240} k={up(t, c + 0.3)} w={450} h={160} size={78} c={K.white} en="Dr. Joseph Cyr">د. جوزيف سير</Cap></Pan></g>;
};
const Fake: S = ({t}) => {
  const a = L[5].start, b = L[6].start, c = L[7].start, x1 = hit(t, a + 0.75), x2 = hit(t, a + 1.6), st = prog(t, c + 0.5, c + 1.4, easeInOut);
  return <g><Pan id="f1" p={[[A0, Y0], [B0, Y0], [B0, 700], [A0, 640]]} k={1} bg={K.red} dot="ink"><Rays x={540} y={500} c={K.orange} t={t} o={0.6} />{[['جوزيف', x1], ['دكتور', x2]].map(([w, k], i) => <G key={i} x={i ? 300 : 780} y={500} r={i ? 4 : -4}><rect x={-196} y={-76} width={410} height={170} fill={K.ink} /><I d="M-205 -85 H205 V85 H-205Z" w={9} /><T y={36} size={116}>{w as string}</T>{(k as number) > 0 && <g transform={`scale(${lerp(1.8, 1, k as number)})`}><path d="M-200 60 L200 -60 M-190 -66 L190 66" stroke={K.ink} strokeWidth={27} strokeLinecap="round" /><path d="M-200 60 L200 -60 M-190 -66 L190 66" stroke={K.red} strokeWidth={15} strokeLinecap="round" /></g>}</G>)}</Pan>
    <Pan id="f2" p={[[510, 696], [B0, 728], [B0, Y1], [410, Y1]]} k={pk(t, 6)} bg={K.yellow} dot="orange"><Rays x={740} y={1000} c={K.white} t={t} o={0.7} /><G x={745} y={1300} s={1.02}><Bust suit="civil" mood="sly" look={-0.4} blink={blink(t)} tilt={Math.sin(t * 2) * 3} /></G><Cap x={735} y={1322} k={up(t, b + 0.4)} w={560} h={160} size={76} c={K.white} en="Ferdinand Demara">فرديناند ديمارا</Cap></Pan>
    <Pan id="f3" p={[[A0, 668], [482, 694], [382, Y1], [A0, Y1]]} k={pk(t, 7)} bg={K.green} dot="blue"><G x={225} y={1290} s={0.72}><Bust suit="cyr" slim specs hair={K.brown} mood={st > 0.5 ? 'o' : 'flat'} look={st > 0.3 ? 1 : 0} blink={blink(t, 1)} /></G><Cap x={215} y={1345} k={up(t, c + 0.2)} w={300} h={120} size={56} en="The real one">الطبيب الحقيقي</Cap></Pan>
    {t > c && <g transform={`translate(${lerp(230, 750, st)} ${lerp(800, 1150, st) - Math.sin(st * Math.PI) * 60}) rotate(${lerp(-6, 8, st)})`}><rect x={-126} y={-66} width={270} height={150} fill={K.ink} /><I d="M-135 -75 H135 V75 H-135Z" /><circle cx={84} cy={-6} r={36} fill={K.skin} {...ln} /><path d="M-112 -34 H20 M-112 0 H20 M-112 34 H-20" stroke={K.blue} strokeWidth={13} /><path d="M-135 -58 H135" stroke={K.red} strokeWidth={20} /></g>}</g>;
};
const Stretcher: React.FC<{i: number; t: number}> = ({i, t}) => <g><path d="M-270 40 H270" stroke={K.brown} strokeWidth={20} strokeLinecap="round" /><path d="M-280 40 H280" fill="none" stroke={K.ink} strokeWidth={4} /><I d="M-190 32 Q-60 -60 120 -40 Q200 -30 220 32Z" c={[K.khaki, K.green, K.cyan][i]} /><path d="M-60 -20 Q0 10 80 -34" fill="none" {...ln} /><g transform={`translate(-196 ${-12 + Math.sin(t * 3 + i) * 3}) rotate(-80) scale(0.62)`}><circle r={70} fill={K.skin} {...ln} strokeWidth={10} /><path d="M-70 -18 Q0 -50 70 -18 L66 -54 Q0 -92 -66 -54Z" fill={K.white} {...ln} strokeWidth={10} /><path d="M20 -58 l24 26 M44 -58 l-24 26" stroke={K.red} strokeWidth={13} /><path d="M-36 4 l22 8 M36 4 l-22 8 M-18 42 Q0 30 18 42" fill="none" {...ln} strokeWidth={9} /></g></g>;
const Wounded: S = ({t}) => {
  const a = L[8].start, b = L[9].start, go = prog(t, a, a + 1.7, easeOut);
  return <g><Pan id="w1" p={[[A0, Y0], [B0, Y0], [B0, 850], [A0, 790]]} k={1} bg={K.purple} dot="ink"><circle cx={840} cy={450} r={70} fill={K.yellow} {...ln} /><path d="M560 340 H1060 V900 H700Z" fill={K.grey} {...ln} strokeWidth={10} /><path d="M640 340 L770 900" stroke={K.ink} strokeWidth={5} /><path d="M900 340 V900 M560 560 H1060" stroke={K.ink} strokeWidth={5} /><T en x={880} y={510} size={120} c={K.white} out={16}>218</T>
      <g transform={`translate(${lerp(-200, 370, go)} ${735 + Math.sin(t * 3) * 10}) rotate(${Math.sin(t * 2.3) * 4})`}><path d="M0 -70 V-330" {...ln} strokeWidth={13} /><I d="M8 -326 Q160 -250 150 -100 L8 -90Z" c={K.orange} dot="red" /><path d="M20 -270 L120 -226 M16 -210 L146 -170 M14 -150 L150 -130" {...ln} strokeWidth={5} />{[-150, -70].map((x, i) => <g key={x} transform={`translate(${x} -64)`}><circle r={34} fill={K.skin} {...ln} /><path d="M-34 -10 Q0 -26 34 -10 L30 -28 Q0 -46 -30 -28Z" fill={K.white} {...ln} strokeWidth={5} /><path d={`M${-12} 6 h8 M12 6 h-8 M-8 18 Q0 12 8 18`} {...ln} strokeWidth={5} fill="none" />{i < 0 && null}</g>)}<I d="M-240 -60 H230 Q210 30 150 40 H-170 Q-230 20 -240 -60Z" c={K.brown} /></g><Sea y={745} t={t} h={180} c={K.navy} />
      <Cap x={270} y={415} k={up(t, a + 0.5)} w={400} h={104} size={62}>وفي يومٍ ما…</Cap></Pan>
    <Pan id="w2" p={[[A0, 818], [B0, 878], [B0, Y1], [A0, Y1]]} k={pk(t, 9)} bg={K.red} dot="ink"><Rays x={540} y={1150} c={K.orange} t={t} o={0.5} />{[0, 1, 2].map((i) => <G key={i} x={[330, 640, 450][i]} y={[1010, 1170, 1340][i]} k={up(t, b + i * 0.28)} s={0.95} sx={i === 1 ? -1 : 1}><Stretcher i={i} t={t} /></G>)}<Burst x={880} y={1010} k={up(t, b + 1.0)} w={270} h={250} size={150} n={13}>3</Burst><Cap x={840} y={1350} k={up(t, b + 1.25)} w={330} h={130} size={66} en="Critical!">حالاتٌ خطيرة</Cap></Pan></g>;
};
const Surgery: S = ({t}) => {
  const a = L[10].start, b = L[11].start, c = L[12].start;
  return <g><Pan id="g1" p={[[A0, Y0], [620, Y0], [540, 800], [A0, 800]]} k={1} bg={K.yellow} dot="orange"><G x={300} y={835} s={0.8}><Bust suit="doctor" mood="worry" look={Math.sin(t * 7) * 0.9} sweat={t} /></G><g transform="translate(300 760)"><I d="M-230 -110 Q-110 -150 0 -104 Q110 -150 230 -110 V60 Q110 20 0 66 Q-110 20 -230 60Z" c={K.blue} w={9} /><T x={-112} y={-12} size={66} c={K.white}>طب</T><T x={112} y={-12} size={54} c={K.white}>جراحة</T><path d="M0 -104 V66" {...ln} /></g><Cap x={190} y={404} k={up(t, a + 0.7)} w={260} h={90} size={54}>كيف نبدأ؟!</Cap></Pan>
    <Pan id="g2" p={[[650, Y0], [B0, Y0], [B0, 800], [570, 800]]} k={pk(t, 11)} bg={K.cyan} dot="blue"><G x={850} y={840} s={0.78}><Bust suit="sailor" mood="smile" look={-0.9} blink={blink(t)} hair={K.brown} /></G><g transform={`translate(${lerp(1150, 690, prog(t, b + 0.3, b + 0.7, easeOut))} 690) rotate(${Math.sin(t * 4) * 4})`}><I d="M-90 0 H110 L90 34 H-70Z" c={K.grey} />{[-50, 0, 50].map((x, i) => <I key={x} d={i === 1 ? `M${x - 8} 0 V-90 Q${x} -112 ${x + 8} -90 V0Z` : `M${x - 7} 0 L${x - 14} -80 L${x + 4} -100 L${x + 9} 0Z`} c={K.white} w={5} />)}</g><Cap x={850} y={404} k={up(t, b + 0.2)} w={330} h={104} size={58} c={K.white} en="The Medic">الممرّض</Cap></Pan>
    <Pan id="g3" p={[[A0, 828], [B0, 828], [B0, Y1], [A0, Y1]]} k={pk(t, 12)} bg={K.green} dot="ink"><path d="M540 760 L160 1430 H920Z" fill={K.white} opacity={0.85} /><I d="M420 820 H660 L700 890 H380Z" c={K.yellow} /><G x={540} y={1330} s={0.92}><Bust suit="surgeon" mask mood="angry" look={0} /></G><G x={235} y={1390} s={0.6}><Bust suit="sailor" mood="o" look={0.9} hair={K.brown} /></G><g transform={`translate(720 ${1110 + Math.sin(t * 6) * 10}) rotate(24)`}><I d="M-13 0 H13 V160 H-13Z" c={K.grey} /><I d="M-13 0 Q-18 -60 13 -96 V0Z" /><path transform="translate(8 -110)" d="M0 -46 L10 -10 L46 0 L10 10 L0 46 L-10 10 L-46 0 L-10 -10Z" fill={K.yellow} {...ln} strokeWidth={5} opacity={0.5 + 0.5 * Math.sin(t * 9)} /></g><I d="M0 1340 Q300 1290 540 1330 T1080 1330 V1440 H0Z" c={K.white} /><Burst x={835} y={1330} k={up(t, c + 0.75)} w={390} h={220} size={86}>نجحت!</Burst></Pan></g>;
};
const News: React.FC<{t: number}> = ({t}) => <g><rect x={-240} y={-280} width={500} height={580} fill={K.ink} /><I d="M-250 -290 H250 V290 H-250Z" w={9} /><T en y={-226} size={62}>Daily News</T><path d="M-230 -208 H230" {...ln} /><T y={-138} size={74} c={K.red}>الطبيب البطل!</T><clipPath id="nw"><rect x={-130} y={-112} width={260} height={270} /></clipPath><rect x={-130} y={-112} width={260} height={270} fill={K.yellow} {...ln} /><g clipPath="url(#nw)"><g transform="translate(0 190) scale(0.52)"><Bust suit="navy" mood="grin" blink={blink(t)} /></g></g>{[-190, 190].map((x) => [0, 1, 2, 3, 4, 5, 6].map((i) => <path key={`${x}${i}`} d={`M${x - 40} ${-90 + i * 40} H${x + 40}`} stroke={K.grey} strokeWidth={12} />))}<path d="M-220 196 H220 M-220 232 H180" stroke={K.grey} strokeWidth={12} /></g>;
const Mother: S = ({t}) => {
  const a = L[13].start, b = L[14].start, c = L[15].start, sl = prog(t, a - 0.1, a + 0.55, easeOut);
  return <g><Pan id="m1" p={[[A0, Y0], [600, Y0], [600, 980], [A0, 1030]]} k={1} bg={K.blue} dot="white"><Rays x={320} y={660} c={K.cyan} t={t} o={0.7} /><g transform={`translate(${lerp(-400, 322, sl)} 680) rotate(${lerp(-200, -5, sl) + Math.sin(t * 2.4)}) scale(0.98)`}><News t={t} /></g></Pan>
    <Pan id="m2" p={[[630, Y0], [B0, Y0], [B0, 936], [630, 976]]} k={pk(t, 14)} bg={K.purple} dot="ink"><g transform="translate(850 960) scale(0.86)"><path d="M-215 0 Q-222 -150 -150 -182 L-52 -214 V-262 Q-100 -300 -92 -370 Q-104 -500 0 -500 Q104 -500 92 -370 Q100 -300 52 -262 V-214 L150 -182 Q222 -150 215 0Z M-50 -500 a50 50 0 1 1 100 0" fill={K.ink} /></g><G x={842} y={760} k={up(t, b + 0.15)} r={Math.sin(t * 4) * 6}><T size={300} y={90} c={K.yellow} out={26}>؟</T></G><Cap x={842} y={410} k={up(t, b + 0.2)} w={330} h={92} size={56} c={K.white}>مَن قرأ الخبر؟</Cap></Pan>
    <Pan id="m3" p={[[A0, 1060], [B0, 966], [B0, Y1], [A0, Y1]]} k={pk(t, 15)} bg={K.red} dot="ink"><Rays x={760} y={1200} c={K.yellow} t={t} /><G x={770} y={1440} s={0.92}><Bust suit="lady" bun specs hair={K.grey} mood="o" look={-0.4} talk={say(t, 15)} tilt={Math.sin(t * 9) * 2} /></G><Bubble x={300} y={1180} k={up(t, c + 0.35)} w={370} h={210} tx={300} ty={-20} size={130} shout>ابني؟!</Bubble><Cap x={300} y={1360} k={up(t, c + 0.9)} w={450} h={104} size={58} en="His Real Mother">أمُّ الطبيب الحقيقي</Cap></Pan></g>;
};
const Deport: S = ({t}) => {
  const a = L[16].start, go = prog(t, a + 0.3, a + 2.6, lin), st = hit(t, a + 1.35), no = up(t, a + 2.2);
  return <g><Pan id="d1" p={[[A0, Y0], [B0, Y0], [B0, 1010], [A0, 1080]]} k={1} bg={K.cyan} dot="white"><path d="M0 900 Q300 800 560 880 T1080 850 V1100 H0Z" fill={K.green} {...ln} /><path d="M0 1000 Q540 940 1080 990 V1100 H0Z" fill={K.khaki} {...ln} />
      <path d="M540 1000 V430" {...ln} strokeWidth={26} />{([[-1, 'أمريكا', 'U.S.A.', K.blue], [1, 'كندا', 'Canada', K.red]] as const).map(([q, ar, en, c]) => <G key={en} x={540 + q * 200} y={q < 0 ? 560 : 500}><path d={q < 0 ? 'M190 -72 H-140 L-205 0 L-140 72 H190Z' : 'M-190 -72 H140 L205 0 L140 72 H-190Z'} fill={c} {...ln} strokeWidth={9} /><T y={2} size={74} c={K.white}>{ar}</T><T en y={58} size={40} c={K.yellow}>{en}</T></G>)}
      <G x={lerp(930, 130, go)} y={1070 - Math.abs(Math.sin(t * 9)) * 18} s={0.8} r={Math.sin(t * 9) * 3}><Bust suit="civil" mood="sly" look={-1} blink={blink(t)} /><g transform="translate(190 -40)"><I d="M-80 -60 H80 V60 H-80Z" c={K.brown} /><path d="M-30 -60 V-84 H30 V-60 M-80 -10 H80" fill="none" {...ln} /></g></G></Pan>
    <Pan id="d2" p={[[A0, 1108], [B0, 1038], [B0, Y1], [A0, Y1]]} k={prog(t, a + 1.1, a + 1.35, easeOut)} bg={K.yellow} dot="orange">{st > 0 && <g transform={`translate(300 1270) rotate(-8) scale(${lerp(2.2, 1, st)})`}><path d="M-210 -96 H210 V96 H-210Z" fill={K.white} stroke={K.red} strokeWidth={17} /><T y={20} size={130} c={K.red}>ترحيل</T><T en y={76} size={52} c={K.red}>Deported</T></g>}<Cap x={760} y={1240} k={no} w={460} h={170} size={84} c={K.white} r={3} en="No Prosecution">بلا محاكمة!</Cap></Pan></g>;
};
const Prison: S = ({t}) => {
  const a = L[17].start, b = L[18].start, c = L[19].start, see = up(t, c + 1.9);
  return <g><Pan id="p1" p={[[A0, Y0], [B0, Y0], [B0, 560], [A0, 520]]} k={1} bg={K.orange} dot="red"><I d="M80 560 V430 H300 V380 H400 V430 H900 V560Z" c={K.grey} />{Array.from({length: 9}, (_, i) => <rect key={i} x={450 + i * 48} y={466} width={24} height={40} fill={K.ink} />)}<I d="M130 430 V370 H230 V430Z" /><Cap x={700} y={400} k={up(t, a + 0.05)} w={320} h={92} size={70}>وهناك؟</Cap></Pan>
    <Pan id="p2" p={[[A0, 548], [560, 570], [480, Y1], [A0, Y1]]} k={pk(t, 18)} bg={K.blue} dot="white"><G x={262} y={1200} s={0.98}><Bust suit="guard" mood="smile" look={0.6} blink={blink(t)} tilt={Math.sin(t * 2) * 2} /></G>{Array.from({length: 3}, (_, i) => <path key={i} d={`M${80 + i * 30} 1210 V1440`} stroke={K.ink} strokeWidth={0} />)}<Cap x={258} y={1220} k={up(t, b + 0.3)} w={400} h={104} size={66}>موظفُ سجن</Cap><Cap x={250} y={1345} k={up(t, b + 1.3)} w={380} h={124} size={62} c={K.red} ink={K.white} en="Another Fake Name">اسمٌ مزوَّر جديد</Cap></Pan>
    <Pan id="p3" p={[[590, 570], [B0, 588], [B0, Y1], [510, Y1]]} k={pk(t, 19)} bg={K.yellow} dot="orange"><G x={800} y={1190} s={0.84}><Bust suit="inmate" mood={see > 0 ? 'o' : 'flat'} look={see > 0 ? -1 : 0} blink={blink(t)} hair={K.brown} /></G><g transform={`translate(790 1262) rotate(${-4 + Math.sin(t * 2) * 1.5})`}><I d="M-190 -170 H190 V190 H-190Z" w={9} /><path d="M-190 -170 H190 V-96 H-190Z" fill={K.red} {...ln} /><T y={-110} size={60} c={K.white}>مجلة</T><clipPath id="mg"><rect x={-110} y={-84} width={220} height={250} /></clipPath><rect x={-110} y={-84} width={220} height={250} fill={K.cyan} /><g clipPath="url(#mg)"><g transform="translate(0 196) scale(0.5)"><Bust suit="navy" mood="grin" /></g></g><rect x={-110} y={-84} width={220} height={250} fill="none" {...ln} /></g><Bubble x={800} y={664} k={see} w={360} h={150} tx={-20} ty={10} size={100} shout>هذا هو!</Bubble></Pan></g>;
};
/** The ten hustles of the season, one stamp each. */
const TEN: [string, React.ReactNode][] = [
  [K.cyan, <><I d="M-80 -50 H80 V44 H-80Z" c={K.red} /><path d="M-56 -30 h30 v32 h-30Z M-14 -30 h30 v32 h-30Z M28 -30 h30 v32 h-30Z" fill={K.white} {...ln} strokeWidth={5} /><circle cx={-44} cy={52} r={15} fill={K.ink} /><circle cx={44} cy={52} r={15} fill={K.ink} /></>],
  [K.yellow, <path d="M-8 -80 H8 L16 -10 Q26 40 62 72 H28 Q0 30 -28 72 H-62 Q-26 40 -16 -10Z M-26 -8 H26 M-40 30 H40" fill={K.brown} {...ln} />],
  [K.green, <><I d="M-84 -50 L-28 -66 L28 -50 L84 -66 V50 L28 66 L-28 50 L-84 66Z" /><path d="M-20 10 l34 -34 M-20 -24 l34 34" stroke={K.red} strokeWidth={12} /></>],
  [K.purple, <><I d="M-60 70 H60 V44 H-60Z" c={K.brown} /><I d="M-30 44 L-14 -10 H14 L30 44Z M-26 -10 H26 V-30 H-26Z" /><I d="M-12 -30 V-50 H-28 V-66 H-12 V-84 H12 V-66 H28 V-50 H12 V-30Z" c={K.yellow} /></>],
  [K.orange, <><path d="M-90 40 H90 M-90 -10 Q-48 -60 -44 -60 Q0 30 44 -60 Q48 -60 90 -10" fill="none" {...ln} strokeWidth={9} /><I d="M-56 66 V-66 H-32 V66Z M32 66 V-66 H56 V66Z" c={K.grey} /></>],
  [K.red, <><I d="M-76 -66 H76 V66 H-76Z" c={K.yellow} /><I d="M-54 -46 H54 V46 H-54Z" c={K.cyan} w={5} /><path d="M-54 46 L-14 -4 L12 24 L30 6 L54 46Z" fill={K.green} {...ln} strokeWidth={5} /></>],
  [K.blue, <><I d="M-86 -46 H86 V46 H-86Z" c={K.green} /><circle r={30} fill={K.white} {...ln} /><T en y={20} size={56}>$</T></>],
  [K.pink, <><I d="M-34 70 V-50 H34 V70Z" c={K.red} />{[-28, 4, 36].map((y) => <path key={y} d={`M-18 ${y} h12 M8 ${y} h12`} stroke={K.white} strokeWidth={14} />)}<path d="M64 72 V-52 M54 -52 H76 M54 72 H76" {...ln} /></>],
  [K.white, <><I d="M-60 30 Q-78 -46 -14 -52 Q-20 -86 24 -88 Q34 -60 16 -50 Q76 -44 60 30 Q0 4 -60 30Z" c={K.purple} /><path d="M0 -18 L13 0 L0 18 L-13 0Z" fill={K.yellow} {...ln} strokeWidth={5} /></>],
  [K.navy, <><I d="M-70 -34 H70 V64 H-70Z" /><path d="M-28 -34 V-60 H28 V-34" fill="none" stroke={K.white} strokeWidth={12} /><path d="M0 -14 V44 M-29 15 H29" stroke={K.red} strokeWidth={24} /></>],
];
const Trust: S = ({t}) => {
  const a = L[20].start, b = L[21].start, k = up(t, b);
  return <g>{TEN.map(([c, ic], i) => { const col = i % 3, row = Math.floor(i / 3), last = i === 9, x0 = B0 - (col + 1) * 325 - col * 12.5, y0 = Y0 + row * 276, q: Q = last ? [[A0, y0], [B0, y0], [B0, y0 + 258], [A0, y0 + 258]] : [[x0, y0], [x0 + 325, y0], [x0 + 325, y0 + 252], [x0, y0 + 252]], cx = last ? 540 : x0 + 162, z = prog(t, a - 0.15 + i * 0.2, a + 0.05 + i * 0.2, easeOut); return <Pan key={i} id={`t${i}`} p={q} k={i === 0 ? 1 : z} bg={c} dot={i % 2 ? 'white' : 'ink'}>{last && <Rays x={540} y={y0 + 130} c={K.blue} t={t} />}<G x={cx} y={y0 + 128} s={last ? 1.35 : 1.28} r={Math.sin(t * 3 + i) * 3}>{ic}</G></Pan>; })}
    <rect x={A0} y={Y0} width={B0 - A0} height={Y1 - Y0} fill={K.ink} opacity={0.5 * clamp01(k)} />
    <Burst x={540} y={870} k={k * (1 + Math.sin(t * 8) * 0.015)} w={790} h={560} size={205} en="TRUST" n={22}>الثقة!</Burst></g>;
};
const SUITS: Suit[] = ['doctor', 'navy', 'monk', 'guard', 'teacher', 'civil', 'surgeon', 'sailor'];
const Ask: S = ({t}) => {
  const a = S0('ask'), P4: Q[] = [[[A0, Y0], [530, Y0], [500, 690], [A0, 690]], [[560, Y0], [B0, Y0], [B0, 690], [530, 690]], [[A0, 718], [497, 718], [470, 1060], [A0, 1060]], [[527, 718], [B0, 718], [B0, 1060], [500, 1060]]];
  return <g>{P4.map((p, i) => { const n = Math.floor(Math.max(0, t - a + 0.4 + i * 0.13) / 0.52), s = SUITS[(n + i * 3) % SUITS.length], u = (Math.max(0, t - a + 0.4 + i * 0.13) % 0.52) / 0.52, j = u < 0.2 ? 1 + (0.2 - u) * 0.4 : 1; return <Pan key={i} id={`a${i}`} p={p} k={1} bg={[K.cyan, K.yellow, K.red, K.green][(n + i) % 4]} dot={(['white', 'orange', 'ink', 'blue'] as const)[(n + i) % 4]}><G x={i % 2 ? 790 : 275} y={i < 2 ? 730 : 1100} s={0.68 * j}><Bust suit={s} mask={false} mood={(['sly', 'grin', 'smile', 'sly'] as const)[(n + i) % 4]} look={Math.sin(t * 2 + i)} wink={(n + i) % 3 === 0} blink={blink(t, i)} /></G></Pan>; })}
    <Pan id="a5" p={[[A0, 1088], [B0, 1088], [B0, Y1], [A0, Y1]]} k={prog(t, a + 1.0, a + 1.3, easeOut)} bg={K.purple} dot="ink"><Rays x={540} y={1260} c={K.red} t={t} o={0.7} /><Burst x={540} y={1256} k={up(t, a + 1.25)} w={760} h={280} size={126} c={K.white} ink={K.ink} r={-2} n={20}>وأنت؟</Burst></Pan></g>;
};

const SC: [S, string, string, number, string][] = [
  [Hook, 'الطبيب المزيّف', 'The Fake Doctor', 122, K.yellow], [Ship, 'على سفينةٍ حربية', 'Aboard a Warship', 108, K.cyan], [Fake, 'مَن هو حقًا؟', 'Who Is He Really?', 120, K.red], [Wounded, 'ثلاثةُ مصابين', 'Three Wounded', 118, K.orange], [Surgery, 'غرفةُ العمليات', 'The Operating Room', 116, K.green],
  [Mother, 'خبرٌ في الجريدة', 'In the Papers', 114, K.blue], [Deport, 'خارج البلاد', 'Kicked Out', 126, K.yellow], [Prison, 'وظيفةٌ في السجن', 'A Job in Prison', 112, K.orange], [Trust, 'ماذا باعوا كلُّهم؟', 'What Did They All Sell?', 104, K.cyan], [Ask, 'أيُّهم سيخدعك؟', 'Which One Would Fool You?', 116, K.red],
];
const Page: React.FC<{n: number; t: number}> = ({n, t}) => {
  const [A, ar, en, size, c] = SC[n], light = c === K.yellow || c === K.cyan || c === K.orange;
  return <g><rect width={W} height={H} fill={K.paper} />{Array.from({length: 40}, (_, i) => <circle key={i} cx={rand(i + n * 9) * W} cy={rand(i + 300) * H} r={1 + rand(i) * 2.4} fill={K.brown} opacity={0.3} />)}
    <rect x={A0} y={66} width={B0 - A0} height={244} fill={c} stroke={K.ink} strokeWidth={13} /><rect x={A0} y={66} width={B0 - A0} height={244} fill={`url(#c-${light ? 'white' : 'ink'})`} opacity={0.35} />
    <g transform="translate(540 0) skewX(-5)"><T x={8} y={186} size={size * 0.95} c={K.ink} out={30}>{ar}</T><T y={180} size={size * 0.95} c={K.white} out={12}>{ar}</T></g><T en x={540} y={290} size={50} c={light ? K.ink : K.yellow} out={light ? 0 : 10}>{en}</T>
    <A t={t} /></g>;
};

export const Impostor: React.FC = () => {
  const fr = useCurrentFrame(), t = fr / FPS;
  useSeasonFonts('800 80px Changa');
  // a page is ripped away sideways, speed lines and all
  const cur = IN.reduce((k, s, i) => (t >= s - 0.3 ? i : k), 0), k = cur < 2 ? 1 : prog(t, IN[cur] - 0.3, IN[cur] + 0.2, easeInOut), end = S1('ask') + 0.45, shake = cur < 2 ? 0 : Math.exp(-Math.max(0, t - IN[cur] - 0.18) * 14) * (k >= 0.99 ? 1 : 0);
  const done = cur + (cur ? prog(t, IN[cur] - 0.2, IN[cur] + 0.3) : 1);
  return (
    <AbsoluteFill style={{background: K.ink}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        <Defs />
        {k < 1 && <g transform={`translate(${k * 1240} ${k * 60}) rotate(${k * 9})`}><Page n={cur - 1} t={t} /></g>}
        <g transform={k < 1 ? `translate(${(1 - k) * -1180} 0) skewX(${Math.sin(k * Math.PI) * 9})` : `translate(${Math.sin(t * 90) * shake * 9} ${Math.cos(t * 80) * shake * 7})`}><Page n={cur} t={t} /></g>
        {k > 0 && k < 1 && <Speed y0={60} y1={1860} t={t * 5} n={30} />}
        {Array.from({length: 10}, (_, i) => { const on = i < Math.floor(done), x = 950 - i * 101; return <g key={i} transform={`translate(${x} 1812)`}><rect width={86} height={54} fill={on ? [K.red, K.yellow, K.cyan, K.green, K.orange][i % 5] : K.paper} stroke={K.ink} strokeWidth={7} />{on && <rect width={86} height={54} fill="url(#c-white)" opacity={0.5} />}</g>; })}
      </svg>
      <Captions t={t} lines={L} y={1500} plate={K.white} ink={K.ink} hot={K.red} border={`8px solid ${K.ink}`} />
      {t > end && <div style={{position: 'absolute', left: 90, right: 90, top: 1448, padding: '6px 0 26px', textAlign: 'center', background: K.yellow, border: `10px solid ${K.ink}`, boxShadow: `14px 16px 0 ${K.ink}`, fontFamily: 'Rakkas, serif', color: K.red, fontSize: 128, lineHeight: 1.15, opacity: prog(t, end, end + 0.3)}}>باعوا الهوا<div style={{fontFamily: SF.display, fontSize: 54, color: K.ink}}>@mishirytv</div></div>}
      <Ident f={fr} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={fr} opacity={0.18} />
    </AbsoluteFill>
  );
};
