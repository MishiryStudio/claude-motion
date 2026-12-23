import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import tl from '../../../tarboush/r01.json';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, Ident, SeasonGrain, SF, useSeasonFonts} from '../kit';
import {Coin, Factory, Fez, Hand, KUFI, Law, Man, P, Pointer, Pop, Scissors, Sheet, Strips, T, Tag, Walker, zig} from './art';
import '@fontsource/noto-kufi-arabic/arabic-900.css';
import '@fontsource/noto-kufi-arabic/latin-900.css';

export const R01 = tl;
const FPS = tl.fps, W = 1080, H = 1920;
const L = Object.fromEntries(tl.lines.map((l) => [l.id, l])) as Record<string, (typeof tl.lines)[number]>;
const at = (id: string, k: number) => lerp(L[id].start, L[id].end, k);
const up = (t: number, a: number) => sp(t * FPS, a, {damping: 12, stiffness: 190, mass: 0.7}, FPS);
type S = React.FC<{t: number}>;
const Rays: React.FC<{y: number; t: number; c?: string}> = ({y, t, c = P.cream2}) => <g>{Array.from({length: 14}, (_, i) => <path key={i} d="M0 0 L-130 -1700 L130 -1700Z" fill={c} transform={`translate(540 ${y}) rotate(${i * (360 / 14) + t * 2.5})`} />)}</g>;

const CRACK = 'L1140 900 L960 960 L880 890 L760 990 L640 900 L560 985 L430 905 L330 985 L210 900 L100 970 L-60 900Z';
const Hook: S = ({t}) => {
  const hit = at('hook', 0.34), d = prog(t, 0, hit, easeIn), o = prog(t, hit, hit + 0.5, easeOut) + prog(t, hit + 0.5, L.hook.end + 0.4) * 0.25, y = lerp(800, 1080, d), sq = Math.max(0, 1 - Math.abs(t - hit - 0.07) / 0.1) * 0.14;
  return (
    <g><rect width={W} height={H} fill={P.red} />
      <Sheet h={16} tf={`translate(0 ${-o * 105}) rotate(${-o * 2.4} 540 900)`}><path d={`M-60 -60 H1140 ${CRACK}`} fill={P.cream2} /></Sheet>
      <Sheet h={16} tf={`translate(0 ${o * 105}) rotate(${o * 1.8} 540 900)`}><path d={`M-60 2000 H1140 ${CRACK}`} fill={P.cream2} /></Sheet>
      <Sheet h={8} tf={`translate(0 ${-o * 105}) rotate(${-o * 2.4} 540 900)`}><path d="M120 600 L250 560 L330 590 L470 540 L640 560 L800 530 L960 580 L980 650 L880 690 L740 680 L690 730 L560 700 L460 740 L330 710 L230 730 L150 680Z" fill={P.tan} /><T x={846} y={650} size={58}>تركيا</T></Sheet>
      <Sheet h={8} tf={`translate(0 ${o * 105}) rotate(${o * 1.8} 540 900)`}><path d="M240 1090 L420 1110 L520 1080 L640 1100 L700 1090 L770 1200 L730 1270 L680 1190 L760 1360 H240Z" fill={P.tan} /><path d="M556 1090 L540 1200 L570 1290 L558 1360" stroke={P.cream2} strokeWidth={13} fill="none" /><T x={390} y={1270} size={72}>مصر</T></Sheet>
      <Sheet h={lerp(70, 14, d)} tf={`translate(540 ${y}) rotate(${lerp(-13, 4, d)}) scale(${1.55 * (1 + sq)} ${1.55 * (1 - sq)})`}><Fez swing={Math.sin(t * 8) * 14 * Math.exp(-Math.max(0, t - hit) * 1.3)} /></Sheet></g>
  );
};
const Ankara: S = ({t}) => {
  const en = prog(t, at('ankara', 0.68), at('ankara', 0.8), easeOut), row = (y: number, n: number, s: number, k: number, dx: number, seed: number) => Array.from({length: n}, (_, i) => <Pop key={i} x={dx + i * (1080 / (n - 1))} y={y + Math.sin(t * 2 + i * 2 + seed) * 5} s={s} k={up(t, L.ankara.start + k + i * 0.06)}><Man hat="top" coat={i % 2 ? P.ink : P.ink2} /></Pop>);
  return (
    <g><path d="M0 470 H1080 V1500 H0Z" fill={P.cream2} />{[120, 400, 680, 960].map((x) => <path key={x} d={`M${x - 70} 1300 V760 L${x} 690 L${x + 70} 760 V1300Z`} fill={P.tan} />)}
      <Sheet h={8}>{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 90 - 40} ${486 + Math.sin((i / 12) * Math.PI) * 60} h78 l-39 84Z`} fill={i % 2 ? P.red : P.white} transform={`rotate(${Math.sin(t * 2 + i) * 4} ${i * 90} ${486})`} />)}</Sheet>
      {row(960, 6, 0.72, 0, 0, 1)}
      <Pop x={540} y={lerp(1420, 1110, en)} s={1.12} k={en > 0 ? 1 : 0} h={14}><Man hat="fez" swing={Math.sin(t * 5) * 8} /></Pop>
      {row(1340, 5, 1, 0.3, 0, 4).map((e, i) => i === 2 ? <g key="m" transform={`translate(0 ${en * 420})`}>{e}</g> : e)}
      <rect y={1400} width={W} height={520} fill={P.cream} /><Sheet h={-6}><path d={`M${zig(1410)} V1940 H0Z`} fill={P.cream} /></Sheet></g>
  );
};
const LawS: S = ({t}) => {
  const m = at('law', 0.62), dn = prog(t, L.law.start - 0.1, L.law.start + 0.5, easeOut), c = prog(t, at('law', 0.18), at('law', 0.46), (x) => x), f = prog(t, at('law', 0.46), at('law', 0.6), easeIn), ptr = prog(t, m + 0.2, m + 0.65, easeOut);
  if (t > m) return <g><Rays y={1000} t={t} /><Pop x={620} y={1330} s={1.75} k={up(t, m - 0.05)} h={14}><Man hat="fez" swing={Math.sin(t * 26) * 9 * ptr} /></Pop><Sheet h={18} tf={`translate(${lerp(-200, 215, ptr) + Math.sin(t * 9) * 8} 740) scale(1.2)`}><Pointer /></Sheet><path d={`M${zig(1410)} V1940 H0Z`} fill={P.cream} /></g>;
  const cy = 1030, half = (top: boolean) => <g><clipPath id={top ? 'lt' : 'lb'}><path d={top ? `M-400 -700 H400 V${100} H-400Z` : 'M-400 100 H400 V700 H-400Z'} /></clipPath><g clipPath={`url(#${top ? 'lt' : 'lb'})`}><g transform="scale(1.6)"><Law /><g transform="translate(0 170) scale(0.72)"><Fez /></g></g></g></g>;
  return (
    <g><Rays y={1000} t={t} /><g transform={`translate(0 ${lerp(-1300, 0, dn)})`}>
      <Sheet h={14} tf={`translate(540 ${cy})`}>{half(false)}</Sheet><Sheet h={14 + f * 20} tf={`translate(${540 - f * 160} ${cy - 60 - f * 30 + 60 + f * f * 1200}) rotate(${-f * 34})`}>{half(true)}</Sheet></g>
      {c > 0 && f < 0.9 && <Sheet h={22} tf={`translate(${lerp(-360, 760, c) + f * 900} ${cy + 100}) scale(1.15)`}><Scissors open={Math.abs(Math.sin(c * Math.PI * 4))} /></Sheet>}</g>
  );
};
const Accounts: S = ({t}) => {
  const a = at('accounts', 0.1), b = at('accounts', 0.54), sp1 = prog(t, a, a + 0.45, easeOut), take = prog(t, at('accounts', 0.24), at('accounts', 0.44), easeInOut), w = Math.max(0, t - b - 0.2);
  return (
    <g><g><rect x={540} width={540} height={H} fill={P.tan} /><rect width={540} height={H} fill={P.red} /></g>
      <g transform={`translate(${(1 - sp1) * -270} 0)`}><Pop x={810} y={1300} s={1.35} k={1} h={12}><Man hat="none" lift={1} /></Pop><Sheet h={12 + take * 24} tf={`translate(${810 + take * 60} ${933 - take * 130}) rotate(${take * 16}) scale(0.81)`}><Fez swing={Math.sin(t * 6) * 10 * take} /></Sheet>{take > 0 && <Sheet h={16} tf={`translate(${lerp(1250, 1050, Math.min(1, take * 1.6))} ${860 - take * 110}) rotate(-62) scale(0.8)`}><Hand /></Sheet>}</g>
      <clipPath id="lp"><rect width={540} height={H} /></clipPath><g clipPath="url(#lp)" opacity={sp1 > 0 ? 1 : 0}>
        <Sheet h={-7}><path d="M60 1400 V690 H330 V1400Z" fill={P.white} /></Sheet><path d="M84 1400 V714 H306 V1400Z" fill={P.gold} />
        <g>{w > 0 ? <Sheet h={10} tf={`translate(${Math.max(-140, 430 - w * 150)} 1400) scale(0.98)`}><Walker p={w * 7} /></Sheet> : <Sheet h={10} tf="translate(430 1400) scale(0.98)"><Walker p={0.4} /></Sheet>}</g></g>
      <rect x={530} y={0} width={20} height={H * sp1} fill={P.white} />
      <Tag x={810} y={560} w={300} k={up(t, at('accounts', 0.2))} c={P.ink}>خلعه</Tag><Tag x={270} y={560} w={380} k={up(t, b + 0.15)} c={P.ink} r={2}>رفض ومشى</Tag>
      <path d={`M${zig(1410)} V1940 H0Z`} fill={P.cream} /></g>
  );
};
const Honor: S = ({t}) => {
  const f = prog(t, at('honor', 0.66), at('honor', 0.8), easeInOut), st = up(t, at('honor', 0.86)), flip = Math.cos(f * Math.PI), k = up(t, L.honor.start);
  return (
    <g><Rays y={930} t={t} c={P.tan} /><Pop x={540} y={1400} k={k} h={14}><path d="M-260 0 L-220 -150 H220 L260 0Z" fill={P.white} /><path d="M-240 -150 L-250 -196 H250 L240 -150Z" fill={P.cream2} />{f < 0.4 && <T x={0} y={-50} size={74} c={P.red}>كرامة</T>}{f > 0.6 && <T x={0} y={-50} size={74} c={P.ink}>مستورد</T>}</Pop>
      <Sheet h={16} tf={`translate(540 ${lerp(1200, 880, Math.sin(f * Math.PI / 2))}) translate(0 ${f > 0 ? Math.sin(f * Math.PI) * -90 : 0}) scale(${2.2 * k} ${2.2 * k * (Math.abs(flip) < 0.04 ? 0.04 : flip)})`}><Fez swing={f > 0 ? 0 : Math.sin(t * 3) * 6} /></Sheet>
      {f > 0.85 && <g transform="translate(540 868)"><ellipse rx={262} ry={74 * clamp01((f - 0.85) / 0.15)} fill={P.ink} /><ellipse rx={262} ry={74 * clamp01((f - 0.85) / 0.15)} fill="none" stroke={P.red2} strokeWidth={16} /></g>}
      {st > 0 && <g transform={`translate(540 1040) rotate(-9) scale(${lerp(2.4, 1, clamp01(st))})`} opacity={clamp01(st * 1.6)}><rect x={-222} y={-74} width={444} height={148} rx={14} fill={P.white} stroke={P.ink} strokeWidth={10} /><T x={0} y={22} size={66}>وارد الخارج</T></g>}
      <path d={`M${zig(1424)} V1940 H0Z`} fill={P.cream} /></g>
  );
};
const HANDS = Array.from({length: 15}, (_, i) => ({x: 90 + (i % 5) * 225 + (Math.floor(i / 5) % 2 ? 0 : -45) + (rand(i) - 0.5) * 40, y: 860 + Math.floor(i / 5) * 230 + rand(i + 4) * 60, r: (rand(i + 8) - 0.5) * 18, c: [P.ink, P.red, P.ink2, P.tan][Math.floor(rand(i + 3) * 4)]}));
const Piastre: S = ({t}) => {
  const m = at('piastre', 0.56), a = at('piastre', 0.83);
  if (t < m) return <g><Rays y={1000} t={t} />{([[790, 0.24, 'أحمد حسين'], [290, 0.38, 'فتحي رضوان']] as const).map(([x, k, n], i) => <g key={n}><Pop x={x} y={1230} s={1.35} k={up(t, L.piastre.start + i * 0.15)} h={12}><Man hat="fez" coat={i ? P.ink2 : P.ink} swing={Math.sin(t * 4 + i * 2) * 7} /></Pop><Tag x={x} y={1390} w={440} k={up(t, at('piastre', k))} c={i ? P.red : P.ink} r={i ? 2 : -2} size={54}>{n}</Tag></g>)}<path d={`M${zig(1420)} V1940 H0Z`} fill={P.cream} /></g>;
  return <g><Rays y={1000} t={t} />{HANDS.map((h, i) => { const k = up(t, m + i * 0.06), c = up(t, a - 0.5 + i * 0.05); return <g key={i} transform={`translate(${h.x} ${h.y + (1 - k) * 900 + Math.sin(t * 5 + i) * 9}) rotate(${h.r})`}><Sheet h={9}><Hand sleeve={h.c} c={i % 3 ? P.skin : P.skin2} /></Sheet>{c > 0 && <Sheet h={9}><Coin x={0} y={-215} s={0.86 * c} r={-h.r} /></Sheet>}</g>; })}<path d={`M${zig(1430)} V1940 H0Z`} fill={P.cream} /></g>;
};
const N = 26, Money: S = ({t}) => {
  const a = L.money.start, b = at('money', 0.74), n = prog(t, a, b, (x) => x) * (N + 2.2), v = Math.round((17000 * clamp01(n / N)) / 500) * 500;
  return (
    <g><Rays y={1000} t={t} c={P.cream2} />{Array.from({length: N}, (_, i) => { const k = clamp01((n - i) / 2.2); return k > 0 && <Sheet key={i} h={5}><Coin flat x={540 + (rand(i) - 0.5) * 22 * (1 - prog(t, b, b + 0.4))} y={lerp(500, 1395 - i * 31, easeIn(k))} s={1.5} /></Sheet>; })}
      {t > b + 0.3 && [0, 1, 2].map((i) => { const u = clamp01((t - b - 0.3) * 0.55 - i * 0.16); return u > 0 && <Sheet key={i} h={7} tf={`translate(${540 + u * 230 + i * 20} ${560 - u * 40}) scale(${0.4 + u * 0.8})`}><path d="M-90 20 L-70 -40 L-20 -66 L40 -50 L88 -14 L70 40 L0 54 L-60 50Z" fill={P.white} /></Sheet>; })}
      <Tag x={855} y={1010} w={370} k={up(t, a + 0.15)} c={P.ink} size={74} r={3}>{v.toLocaleString('en-US')}</Tag><Tag x={840} y={1130} w={220} k={up(t, at('money', 0.8))} c={P.red} r={-3} size={56}>جنيه</Tag>
      <path d={`M${zig(1420)} V1940 H0Z`} fill={P.cream} /></g>
  );
};
const Stack: React.FC<{x: number; t: number; k?: number}> = ({x, t, k = 1}) => <g>{Array.from({length: 24}, (_, i) => <Coin key={i} flat x={x} y={1290 - i * 31 * k} />)}{[0, 1, 2, 3].map((i) => { const u = (t * 0.32 + i / 4) % 1; return <g key={i} transform={`translate(${x + u * 260} ${540 - u * 60}) scale(${0.3 + u * 0.9})`} opacity={u > 0.85 ? (1 - u) / 0.15 : 1}><Sheet h={6}><path d="M-90 20 L-70 -40 L-20 -66 L40 -50 L88 -14 L70 40 L0 54 L-60 50Z" fill={P.white} /></Sheet></g>; })}</g>;
const FactoryS: S = ({t}) => {
  const k = up(t, L.factory.start - 0.1), g = prog(t, at('factory', 0.56), at('factory', 0.72), easeInOut), o = Math.max(0, t - at('factory', 0.66));
  return (
    <g><Rays y={1000} t={t} /><Stack x={210} t={t} /><Pop x={540} y={1290} s={1.2} k={k} h={14}><Factory gate={g} /></Pop><Tag x={540} y={900} w={560} k={up(t, at('factory', 0.3))} c={P.white} size={60}>مصنع القرش</Tag>
      <path d={`M${zig(1300)} V1940 H0Z`} fill={P.cream} />
      {Array.from({length: 7}, (_, i) => { const u = o * 0.85 - i * 0.42; if (u <= 0) return null; const s = clamp01(u * 1.7), r = Math.max(0, u - 0.6), d = i % 2 ? 1 : -1; return <Sheet key={i} h={10} tf={`translate(${540 + d * r * 420} ${1285 + s * 105 - Math.abs(Math.sin(u * 7)) * 34}) scale(${lerp(0.3, 0.66, s)})`}><Fez swing={Math.sin(u * 9) * 14} /></Sheet>; })}</g>
  );
};
const Contrast: S = ({t}) => {
  const a = up(t, at('contrast', 0.12)), b = up(t, at('contrast', 0.56)), x = prog(t, at('contrast', 0.56), at('contrast', 0.7), easeInOut);
  return (
    <g><rect width={W} height={H} fill={P.cream2} /><Rays y={1000} t={t} c={P.cream} />
      <g transform="translate(-10 0) scale(1)">{b > 0 && <g transform={`translate(0 ${(1 - clamp01(b)) * 700})`}><Stack x={420} t={t} /><Pop x={690} y={1290} s={0.86} k={1} h={14}><Factory gate={1} /></Pop></g>}</g>
      <path d={`M${zig(1300)} V1940 H0Z`} fill={P.cream} />
      <Sheet h={16} tf={`translate(${lerp(540, 235, x)} ${lerp(930, 1150, x) - (1 - clamp01(a)) * 1200}) rotate(${lerp(-4, -8, x)}) scale(${lerp(1.35, 0.78, x)})`}><Law /><g transform="translate(0 170) scale(0.66)"><Fez /></g><path d="M-120 20 L110 190 M110 20 L-120 190" stroke={P.ink} strokeWidth={30} opacity={clamp01((t - at('contrast', 0.4)) * 6)} /></Sheet>
      {b > 0.5 && <Sheet h={14} tf={`translate(700 ${1385 - Math.abs(Math.sin(t * 5)) * 26}) scale(${0.95 * clamp01(b)})`}><Fez swing={Math.sin(t * 5) * 10} /></Sheet>}</g>
  );
};
const Ask: S = ({t}) => {
  const d = prog(t, L.ask.start, at('ask', 0.5), easeInOut), end = tl.duration, r = lerp(1300, 430, d);
  return (
    <g><rect width={W} height={H} fill={P.cream2} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 200 - 10} 0 h70 V1400 h-70Z`} fill={P.cream} />)}
      <Pop x={540} y={1410} k={up(t, L.ask.start - 0.15)} h={12}><path d="M-14 -30 L-10 -560 H12 L16 -30Z" fill={P.gold2} /><path d="M-150 0 L-120 -34 H120 L150 0Z" fill={P.gold2} /><path d="M-8 -430 L-120 -500 L-112 -516 L0 -458 L112 -516 L120 -500 L10 -430Z" fill={P.gold2} /><path d="M-70 -552 L0 -590 L70 -552Z" fill={P.gold2} /></Pop>
      <Sheet h={14} tf="translate(540 860) scale(1.42)"><Fez swing={Math.sin(t * 2.4) * 7 * lerp(1, 0.35, prog(t, L.ask.start, end))} /></Sheet>
      <path fillRule="evenodd" d={`M-10 -10 H1090 V1930 H-10Z M${540 - r} 780 a${r} ${r} 0 1 0 ${r * 2} 0 a${r} ${r} 0 1 0 ${-r * 2} 0Z`} fill={P.ink} opacity={0.86 * d} /></g>
  );
};

const TITLES: [string, string, string, number, number, number][] = [
  ['hook', 'أزمةُ الطربوش', 'The Tarboosh Incident', -0.6, 1, 96], ['ankara', 'أنقرة، 29 أكتوبر 1932', 'Ankara', 0.03, 1, 68], ['law', 'قانونُ القبعة، 1925', 'Hat Law', 0.04, 1, 76], ['accounts', 'روايتان مختلفتان', 'Two Accounts', 0.04, 1, 84], ['honor', 'رمزٌ وطنيّ… مستورد', 'Imported', 0.04, 1, 74],
  ['piastre', 'مشروعُ القرش', 'The Piastre Plan', 0.04, 1, 96], ['money', 'نحو 17,000 جنيه', 'EGP, First Year', 0.05, 1, 84], ['factory', 'مصنعُ القرش، 1933', 'Tarboosh Factory', 0.05, 1, 78], ['contrast', 'قانونٌ هنا، ومصنعٌ هناك', 'Banned / Built', 0.05, 1, 62], ['ask', 'هل ارتداه جدُّك؟', 'Did Your Grandfather Wear One?', 0.42, 3, 88],
];
const SCENES: [string, S][] = [['hook', Hook], ['ankara', Ankara], ['law', LawS], ['accounts', Accounts], ['honor', Honor], ['piastre', Piastre], ['money', Money], ['factory', FactoryS], ['contrast', Contrast], ['ask', Ask]];
const STARTS = SCENES.map(([id], i) => (i === 0 ? -9 : i === 1 ? tl.ident.start + 0.6 : L[id].start - 0.18));

export const OneTarboosh: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts('900 80px "Noto Kufi Arabic"');
  const cur = STARTS.reduce((k, s, i) => (t >= s ? i : k), 0), Sc = SCENES[cur][1], k = cur < 2 ? 1 : prog(t, STARTS[cur], STARTS[cur] + 0.5, easeInOut), Pr = SCENES[Math.max(0, cur - 1)][1], fromTop = cur % 2 === 0;
  // the next page comes in as a sheet cut with pinking shears, alternately from above and below
  const e = fromTop ? lerp(-60, 1990, k) : lerp(1980, -70, k), page = fromTop ? `M${zig(e, true)} V-90 H0Z` : `M${zig(e)} V2010 H0Z`;
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        <defs><clipPath id="page"><path d={page} /></clipPath></defs>
        {k < 1 && <><Pr t={t} /><Sheet h={26}><path d={page} fill={P.cream} /></Sheet></>}
        <g clipPath={k < 1 ? 'url(#page)' : undefined}><rect width={W} height={H} fill={P.cream} /><Sc t={t} /></g>
      </svg>
      {TITLES.map(([id, ar, en, a, b, size], i) => <Strips key={id} t={t} a={at(id, a)} b={at(id, b)} ar={ar} en={en} size={size} seed={i} />)}
      <Captions t={t} lines={tl.lines} y={1490} plate={P.white} ink={P.ink} hot={P.red} />
      {t > L.ask.end + 0.3 && <div style={{position: 'absolute', left: 0, right: 0, top: 1490, textAlign: 'center', fontFamily: KUFI, fontWeight: 900, color: P.white, fontSize: 78, lineHeight: 1.4, opacity: prog(t, L.ask.end + 0.3, L.ask.end + 0.8)}}>زمن الطربوش<div style={{fontFamily: SF.display, fontWeight: 400, fontSize: 46, color: P.gold}}>@mishirytv</div></div>}
      <Img src={staticFile('tarboush/paper.jpg')} style={{position: 'absolute', width: W, height: H, mixBlendMode: 'multiply'}} />
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={f} opacity={0.12} />
    </AbsoluteFill>
  );
};
