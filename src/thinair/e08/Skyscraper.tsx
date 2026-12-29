import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import tl from '../../../thinair/e08.json';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, SeasonGrain, SF, useSeasonFonts} from '../../tarboush/kit';
import {Ident} from '../kit';
import {At, Bill, Board, Box, Derrick, G, K, Man, P, shade, Shadow, T, Tag, Tower, Tree, Windows} from './art';
import '@fontsource/baloo-bhaijaan-2/arabic-800.css';
import '@fontsource/baloo-bhaijaan-2/latin-800.css';
import '@fontsource/fredoka/latin-700.css';

export const E08 = tl;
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
const CX = 584, CY = 1090; // the middle of the board on the page
const World: React.FC<{y?: number; s?: number; children: React.ReactNode}> = ({y = CY, s = 1, children}) => <g transform={`translate(${CX} ${y}) scale(${s})`}>{children}</g>;
const X: React.FC<{k: number; s?: number}> = ({k, s = 100}) => k <= 0 ? null : <g transform={`scale(${lerp(1.9, 1, clamp01(k))})`} opacity={clamp01(k * 2)}>{[['#fff', 46], [K.red, 30]].map(([c, w]) => <path key={c} d={`M${-s} ${-s} L${s} ${s} M${s} ${-s} L${-s} ${s}`} stroke={c as string} strokeWidth={w} strokeLinecap="round" />)}</g>;
/** Four brick floors and a cream cornice: the real thing. */
const Real: React.FC<{n?: number; fh?: number; w?: number; d?: number}> = ({n = 4, fh = 84, w = 96, d = 170}) => <Tower n={n} w={w} d={d} fh={fh} c={K.brick} win={2} roof={n >= 4} />;

const Hook: S = ({t}) => {
  const b = L[1].start, k = prog(t, 0, 2.6, easeOut), n = lerp(3, 18, k), drop = prog(t, b - 0.12, b + 0.3, easeIn), bounce = t > b + 0.3 ? Math.exp(-(t - b - 0.3) * 7) * Math.sin((t - b - 0.3) * 26) * 0.12 : 0;
  return <World y={1130}><Board w={520} d={520} c={K.mint} />
    <At p={[-200, 170]}><Tree /></At><At p={[190, -200]}><Tree /></At>
    <Shadow w={230} />
    {drop < 1 ? <g transform={`scale(1 ${1 - drop * 0.6})`}><Tower n={n} w={210} d={210} fh={42} c={K.red} tiers={[8, 13, 16]} /></g> : <g transform={`scale(${1 + bounce} ${1 - bounce * 2})`}><Real fh={64} /></g>}
    <At p={[-60, 225]} s={0.92}><Man f="L" hat="top" stache c={K.navy} tie={K.red} mood={drop > 0 ? 'o' : 'grin'} look={0.8} blink={blink(t)} a={drop > 0 ? [0.1, 0.1] : [-1, 0.7 + Math.sin(t * 6) * 0.2]} hop={drop > 0 ? Math.max(0, Math.sin((t - b) * 9)) * 26 * Math.exp(-(t - b)) : 0} /></At>
    {drop < 0.2 && Array.from({length: 14}, (_, i) => { const a = 0.15 + i * 0.22, u = prog(t, a, a + 0.75, easeIn), [x, y] = P(lerp(rand(i) * 260 + 160, 40, u), lerp(-120 - rand(i + 9) * 200, 40, u), 0); return u > 0 && u < 1 ? <G key={i} x={x} y={y - Math.sin(u * Math.PI) * 260 - 60} s={1.25}><Bill r={rand(i) * 40 - 20 + t * 60} /></G> : null; })}
    <Tag x={-230} y={-640} k={up(t, 1.0) * (1 - drop)} w={410} h={120} size={92} c={K.green} ink="#fff" r={-4}>$200,000</Tag>
    <Tag x={0} y={-520} k={up(t, b + 0.35)} w={560} h={196} size={126} c={K.red} ink="#fff" r={-3} en="Only 4 Floors">4 أدوار فقط!</Tag>
  </World>;
};
const Texas: S = ({t}) => {
  const a = L[2].start, b = L[3].start, c = L[4].start, der = prog(t, b - 0.5, b + 0.35, lin), gush = prog(t, b + 0.4, b + 0.8, easeOut) * (1 - prog(t, c + 0.2, c + 0.8)), q = prog(t, c - 0.2, c + 0.9, easeOut);
  return <World><Board w={540} d={540} c={K.sand} t={<><rect x={0} y={330} width={540} height={92} fill={K.grey} /><path d="M10 376 H540" stroke="#fff" strokeWidth={7} strokeDasharray="34 26" /></>} />
    {[[-190, -190], [-60, -200]].map(([x, y], i) => <At key={i} p={[x, y]} k={up(t, a + 0.5 + i * 0.2)}><Tower n={2 + i} w={100} d={90} fh={58} c={[K.teal, K.navy][i]} win={2} roof /></At>)}
    <At p={[150, -130]}><Derrick k={der} />{gush > 0 && <g>{Array.from({length: 26}, (_, i) => { const u = (t * 1.5 + i / 26) % 1, s = (i % 2 ? 1 : -1) * (20 + rand(i) * 130); return <circle key={i} cx={s * u} cy={-370 - Math.sin(u * 2.5) * 190 * gush + u * u * 170} r={(20 - u * 9) * gush} fill={K.dark} />; })}<rect x={-13} y={-520 * gush} width={26} height={520 * gush - 340 > 0 ? 520 * gush - 340 : 0} rx={13} fill={K.dark} /></g>}</At>
    {t < c + 0.2 && t > b + 0.9 && Array.from({length: 16}, (_, i) => { const s = b + 0.95 + i * 0.1, u = prog(t, s, s + 0.6, easeIn), [x, y] = P(rand(i * 3) * 420 - 210, rand(i * 7) * 180 + 30); return u > 0 ? <G key={i} x={x} y={y - (1 - u) * 700} s={1.1}><Bill r={rand(i) * 80} /></G> : null; })}
    {q > 0 && [0, 1, 2, 3].map((i) => { const x = lerp(520, -205 + i * 118, clamp01(q * 1.25 - i * 0.08)); return x < 360 ? <At key={i} p={[x, 105]} s={0.8}><Man f="L" hat={(['cowboy', 'none', 'top', 'cap'] as const)[i]} hc={[K.wood, K.ink, K.ink, K.red][i]} c={[K.red, K.teal, K.navy, K.yellow][i]} mood={i % 2 ? 'sad' : 'flat'} look={Math.sin(t * 3 + i * 2)} blink={blink(t, i)} a={[-1, -1]} walk={q < 1 ? t * 12 + i : undefined} stache={i === 0} /></At> : null; })}
    {q > 0 && [0, 1, 2].map((i) => <At key={i} p={[-150 + i * 135, 215]} k={up(t, c + 0.35 + i * 0.14)}><Box x={-46} y={-22} w={12} d={44} h={44} c={K.wood} /><Box x={34} y={-22} w={12} d={44} h={44} c={K.wood} /><Box x={-52} y={-28} z={44} w={104} d={56} h={11} c={K.wood} /><Box x={-18} y={-12} z={55} w={36} d={28} h={20} c={K.dark} /></At>)}
    <Tag x={-300} y={-620} k={up(t, a + 1.0)} w={280} h={140} size={128} c={K.red} ink="#fff" r={-4}>1919</Tag>
    <Tag x={150} y={-620} k={up(t, a + 0.15) * (t < b - 0.3 ? 1 : 0)} w={420} h={160} size={84} en="Wichita Falls, Texas">ويتشيتا فولز</Tag>
    <Tag x={150} y={-620} k={up(t, b + 0.2) * (t < c - 0.1 ? 1 : 0)} w={400} h={160} size={96} c={K.dark} ink="#fff" en="Oil Boom">البترول!</Tag>
    <Tag x={150} y={-620} k={up(t, c + 0.15)} w={450} h={160} size={84} en="No Office Space">لا مكاتب خالية</Tag>
  </World>;
};
const TowerPlan: React.FC<{k?: number}> = ({k = 1}) => <g stroke={K.navy} strokeWidth={6} fill="none" strokeLinejoin="round" pathLength={1}><path d="M-130 250 V-20 H-96 V-150 H-60 V-240 H0 V-300 V-240 H60 V-150 H96 V-20 H130 V250Z" pathLength={1} strokeDasharray={`${k} 1`} fill={K.blue} fillOpacity={k > 0.95 ? 0.5 : 0} />{k > 0.5 && Array.from({length: 13}, (_, i) => { const y = 226 - i * 36, w = y > -20 ? 100 : y > -150 ? 70 : 34; return i / 13 < (k - 0.5) * 2 ? <path key={i} d={`M${-w} ${y} H${w}`} strokeWidth={13} strokeDasharray="15 13" stroke={K.navy} /> : null; })}</g>;
const Plan: S = ({t}) => {
  const a = L[5].start, b = L[6].start, c = L[7].start, roll = prog(t, b - 0.25, b + 0.3, easeOut), dr = prog(t, b + 0.15, b + 1.35, lin), cnt = Math.round(prog(t, c, c + 1.3, easeOut) * 200);
  return <World y={1130}><Board w={540} d={500} c={K.lilac} />
    {roll > 0 && <g transform={`translate(30 -430)`}><rect x={-230} y={-350} width={460} height={690 * roll} rx={8} fill={shade(K.lilac, -0.45)} transform="translate(12 14)" /><rect x={-230} y={-350} width={460} height={690 * roll} rx={8} fill={K.cream} /><rect x={-252} y={-374} width={504} height={34} rx={17} fill={K.wood} /><rect x={-252} y={-364 + 690 * roll} width={504} height={34} rx={17} fill={K.wood} />{roll > 0.9 && <><TowerPlan k={dr} />{dr >= 1 && [0, 1, 2].map((i) => { const u = up(t, b + 1.35 + i * 0.12); return <G key={i} x={[-165, 170, 150][i]} y={[-250, -200, 60][i]} k={u}><path d="M0 -34 L9 -9 L34 0 L9 9 L0 34 L-9 9 L-34 0 L-9 -9Z" fill={K.yellow} stroke={K.ink} strokeWidth={4} /></G>; })}</>}</g>}
    <At p={[-150, 110]} s={1.28}><Man f="L" hat="top" stache c={K.navy} tie={K.red} mood={t > c ? 'grin' : 'sly'} look={0.7} blink={blink(t)} talk={say(t, 6)} a={t > c ? [0.05, 0.05] : t > b - 0.2 ? [-1, 0.75 + Math.sin(t * 7) * 0.15] : [-1, 0.5 + Math.sin(t * 9) * 0.4]} /></At>
    {t > c - 0.5 && [0, 1].map((i) => <At key={i} p={[lerp(420, 60 + i * 130, prog(t, c - 0.45 + i * 0.1, c + 0.05 + i * 0.1, easeOut)), 120 - i * 10]} s={1.05}><Man f="L" hat={i ? 'cowboy' : 'none'} hc={K.wood} c={i ? K.red : K.teal} mood="smile" look={-0.8} blink={blink(t, i + 1)} a={[0.1, -1]} stache={!!i} /></At>)}
    {t > c && Array.from({length: 11}, (_, i) => { const s = c + 0.05 + i * 0.12, u = prog(t, s, s + 0.45, lin), A = P(80, 170), B = P(-130, 190); return u > 0 && u < 1 ? <G key={i} x={lerp(A[0], B[0], u)} y={lerp(A[1], B[1], u) - 130 - Math.sin(u * Math.PI) * 190} s={1.2}><Bill r={u * 200} /></G> : null; })}
    <Tag x={-215} y={-560} k={up(t, a + 0.7) * (t < b - 0.2 ? 1 : 0)} w={440} h={170} size={104} en="J.D. McMahon">ماكماهون</Tag>
    <Tag x={0} y={200} k={up(t, c + 0.05)} w={460} h={136} size={104} c={K.green} ink="#fff">{`$${cnt},000`}</Tag>
  </World>;
};
/** A wooden rule with its reading. */
const Dim: React.FC<{a: [number, number]; b: [number, number]; k: number; n: number}> = ({a, b, k, n}) => { const x = lerp(a[0], b[0], k), y = lerp(a[1], b[1], k), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (-(b[1] - a[1]) / l) * 1, ny = (b[0] - a[0]) / l; return k <= 0 ? null : <g><path d={`M${a[0]} ${a[1]} L${x} ${y}`} stroke={shade(K.wood, -0.3)} strokeWidth={40} /><path d={`M${a[0]} ${a[1]} L${x} ${y}`} stroke={K.yellow} strokeWidth={32} />{Array.from({length: n + 1}, (_, i) => { const q = i / n; return q <= k ? <path key={i} d={`M${lerp(a[0], b[0], q) - nx * 16} ${lerp(a[1], b[1], q) - ny * 16} l${nx * (i % 2 ? 14 : 24)} ${ny * (i % 2 ? 14 : 24)}`} stroke={K.ink} strokeWidth={4} /> : null; })}</g>; };
const Size: S = ({t}) => {
  const a = L[8].start, b = L[9].start, off = prog(t, a + 0.45, a + 0.95, easeIn), w = prog(t, b + 0.1, b + 0.8), h = prog(t, b + 1.35, b + 2.5), A = P(-74, 122), B = P(74, 122);
  return <World y={1110}><Board w={520} d={520} c={K.blue} /><Shadow w={150} d={244} />
    <Real fh={132} w={148} d={244} />
    {off < 1 && <g transform={`translate(0 ${-off * 900})`} opacity={1 - off * 0.3}><Box x={-88} y={-136} w={176} d={272} h={590} c={K.rose} l={Array.from({length: 4}, (_, i) => <path key={i} d={`M${22 + i * 44} 0 q12 280 0 590`} stroke={shade(K.rose, -0.25)} strokeWidth={6} fill="none" />)} r={Array.from({length: 6}, (_, i) => <path key={i} d={`M${22 + i * 46} 0 q12 280 0 590`} stroke={shade(K.rose, -0.4)} strokeWidth={6} fill="none" />)} /></g>}
    <At p={[-150, 200]} s={0.98}><Man f="L" hat="cap" hc={K.red} c={K.yellow} mood={off > 0.5 ? 'o' : 'smile'} look={0.9} blink={blink(t)} a={off > 0.5 ? [-1, 0.6] : [-1, -1]} /></At>
    <At p={[196, 100]} s={0.98}><Man f="L" hat="top" stache c={K.navy} tie={K.red} mood="sly" look={-0.8} blink={blink(t, 1)} a={[-1, -1]} /></At>
    <Dim a={[A[0], A[1] + 26]} b={[B[0], B[1] + 26]} k={w} n={6} />
    <Dim a={[A[0] - 34, A[1]]} b={[A[0] - 34, A[1] - 534]} k={h} n={24} />
    <Tag x={-20} y={232} k={up(t, b + 0.55)} w={500} h={124} size={84} c={K.red} ink="#fff">العرض: 3 أمتار</Tag>
    <Tag x={-280} y={-560} k={up(t, b + 2.1)} w={360} h={164} size={86} c={K.red} ink="#fff" en="About 12 m tall">نحو 12 مترًا</Tag>
  </World>;
};
const Stairs: S = ({t}) => {
  const a = L[10].start, b = L[11].start, fh = 168, lad = prog(t, b - 0.2, b + 0.3, easeOut), cl = prog(t, b + 0.45, S1('stairs') + 0.5, lin), no = hit(t, a + 0.75), lx = P(20, 95), top = fh * 4;
  return <World y={1140}><Board w={520} d={520} c={K.rose} /><Shadow w={330} d={110} />
    {[0, 1, 2, 3].map((i) => <g key={i}><Box x={-160} y={-50} z={i * fh} w={320} d={100} h={12} c={K.wood} /><Box x={-160} y={-50} z={i * fh + 12} w={12} d={100} h={fh - 12} c={K.brick} /><Box x={-148} y={-50} z={i * fh + 12} w={308} d={12} h={fh - 12} c={shade(K.brick, 0.25)} l={<Windows w={308} h={fh - 12} n={3} c={K.blue} />} />
      <At p={[-70 + (i % 2) * 130, 22, i * fh + 12]} s={0.47}>{i < 3 || t < b ? <Man f="L" hat={(['none', 'bun', 'cap', 'none'] as const)[i]} hc={K.red} specs={i === 3} c={[K.teal, K.yellow, K.navy, K.green][i]} mood={t > a + 0.7 ? 'sad' : 'flat'} look={Math.sin(t * 4 + i)} blink={blink(t, i)} a={i % 2 ? [-1, 0.6] : [0.6, -1]} /> : <Man f="L" specs c={K.green} mood="o" a={[0.6, 0.6]} />}</At>
      <At p={[-70 + ((i + 1) % 2) * 130, 0, i * fh + 12]} s={0.56}><Box x={-50} y={-24} w={100} d={48} h={42} c={K.wood} /></At></g>)}
    <Box x={-160} y={-50} z={top} w={320} d={100} h={16} c={K.cream} />
    {lad > 0 && <g transform={`translate(${lerp(500, lx[0] + 40, lad)} ${lx[1] + 50}) rotate(${lerp(30, 7, lad)})`}><path d="M-44 0 V-740 M44 0 V-740" stroke={shade(K.yellow, -0.4)} strokeWidth={22} strokeLinecap="round" /><path d="M-48 0 V-740 M40 0 V-740" stroke={K.yellow} strokeWidth={15} strokeLinecap="round" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M-46 ${-30 - i * 46} H42`} stroke={K.wood} strokeWidth={14} strokeLinecap="round" />)}
      {cl > 0 && <G x={0} y={-cl * 440 + 20 - Math.abs(Math.sin(t * 9)) * 12} s={0.86} r={-7 + Math.sin(t * 9) * 4}><Man f="L" hat="top" c={K.navy} tie={K.red} mood="sad" look={0.4} a={[0.4 + Math.sin(t * 9) * 0.4, 0.4 - Math.sin(t * 9) * 0.4]} walk={t * 9} /></G>}</g>}
    {t < b - 0.1 && <G x={250} y={-360} k={up(t, a + 0.15)}><rect x={-140} y={-140} width={280} height={280} rx={34} fill={shade(K.cream, -0.4)} transform="translate(0 14)" /><rect x={-140} y={-140} width={280} height={280} rx={34} fill={K.cream} /><path d="M-90 90 H-40 V45 H5 V0 H50 V-45 H95 V-90" fill="none" stroke={K.navy} strokeWidth={22} strokeLinejoin="round" /><X k={no} s={92} /></G>}
    <Tag x={-190} y={-680} k={up(t, a + 0.3) * (t < b - 0.1 ? 1 : 0)} w={420} h={164} size={96} c={K.red} ink="#fff" en="No Stairs!">بلا سُلَّم!</Tag>
    <Tag x={-190} y={-680} k={up(t, b + 0.3)} w={420} h={164} size={90} en="A Wooden Ladder">سُلَّمٌ خشبي</Tag>
  </World>;
};
const Inches: S = ({t}) => {
  const a = L[12].start, b = L[13].start, c = L[14].start, z = prog(t, b, b + 0.55), ft = hit(t, b + 3.35), sh = prog(t, b + 3.3, b + 3.9, easeInOut), q = b + 2.3;
  return <g><g transform="translate(590 0)">
    <g transform={`translate(0 ${lerp(-40, 0, up(t, a - 0.2))})`}><rect x={-450} y={370} width={900} height={960} rx={14} fill={shade(K.sky, -0.4)} transform="translate(12 16)" /><rect x={-450} y={370} width={900} height={960} rx={14} fill={K.cream} />
      <path d={Array.from({length: 17}, (_, i) => `M${-425 + i * 53} 390 V1310`).join(' ') + Array.from({length: 18}, (_, i) => `M-430 ${400 + i * 53} H430`).join(' ')} stroke={K.blue} strokeWidth={3} opacity={0.6} />
      <g transform={`translate(-190 1240) scale(${lerp(1, 0.17, sh) * 1.18})`}><g transform="translate(0 -250)"><TowerPlan /></g></g>
      {sh > 0.9 && <path d="M-300 1240 H-70" stroke={K.navy} strokeWidth={6} />}
      <path d={`M10 1240 V${lerp(592, 1134, sh)} M-20 1240 H40 M-20 ${lerp(592, 1134, sh)} H40`} stroke={K.red} strokeWidth={9} />
      <g transform={`translate(${lerp(110, 215, z)} ${lerp(860, 790, z)}) scale(${lerp(0.42, 1, z)})`}><circle r={222} fill={shade(K.wood, -0.35)} transform="translate(8 12)" /><path d="M150 150 L262 262" stroke={shade(K.wood, -0.2)} strokeWidth={56} strokeLinecap="round" /><circle r={222} fill={K.wood} /><circle r={190} fill="#fff" /><T en x={-18} y={62} size={176} c={K.ink}>480</T>
        <G x={158} y={-46} k={t < q ? 0 : up(t, q)} s={1}><path d="M-16 -22 V26 M14 -22 V26" stroke={K.red} strokeWidth={15} strokeLinecap="round" /></G><path d="M-130 -110 Q-90 -160 -30 -168" fill="none" stroke={K.blue} strokeWidth={13} strokeLinecap="round" /></g>
    </g>
    <Tag x={-215} y={440} k={up(t, a + 0.15)} w={450} h={150} size={78} en="The famous story">الحكاية المشهورة</Tag>
    <Tag x={238} y={1064} k={up(t, q + 0.05)} w={380} h={150} size={88} c={K.teal} ink="#fff" en="480 inches">480 بوصة</Tag>
    <g><Tag x={238} y={1240} k={up(t, b + 3.05)} w={380} h={150} size={88} c={K.grey} en="not 480 feet">480 قدمًا</Tag><g transform="translate(238 1240)" opacity={ft}><path d="M-176 40 L176 -40" stroke={K.red} strokeWidth={20} strokeLinecap="round" /></g></g>
    {t > c - 0.3 && [0, 1, 2].map((i) => <G key={i} x={-355 + i * 142} y={lerp(1700, 1350, prog(t, c - 0.3 + i * 0.07, c + 0.2 + i * 0.07, easeOut))} s={0.8}><Man f="L" hat={(['cowboy', 'none', 'cap'] as const)[i]} hc={[K.wood, K.ink, K.red][i]} c={[K.red, K.teal, K.yellow][i]} mood={i === 1 ? 'smile' : 'flat'} shut stache={i === 0} look={0} a={[-1, -1]} /></G>)}
  </g></g>;
};
const Court: S = ({t}) => {
  const a = L[15].start, b = L[16].start, g = b - 0.12, bang = t > g ? Math.exp(-(t - g) * 9) : 0, rise = clamp01((t - g + 0.35) / 0.25) * (t < g ? 1 : 0);
  return <World y={1120}><g transform={`translate(0 ${bang * 14})`}><Board w={540} d={540} c={K.wood} />
    <Box x={-250} y={-250} w={500} d={24} h={500} c={K.navy} l={<>{[70, 330].map((x) => <rect key={x} x={x} y={60} width={100} height={380} rx={8} fill={shade(K.navy, 0.16)} />)}</>} />
    <At p={[0, -110, 84]} s={1.3}><Man f="L" hat="wig" robe c={K.dark} mood={t > b ? 'o' : 'flat'} specs look={Math.sin(t * 2) * 0.6} blink={blink(t)} talk={say(t, 16)} a={[-1, t > g ? 0.1 : 0.25 + rise * 0.7]} /></At>
    <Box x={-170} y={-80} w={340} d={86} h={240} c={shade(K.brick, 0.05)} l={<><rect x={24} y={24} width={292} height={190} rx={8} fill="none" stroke={K.yellow} strokeWidth={6} /><g transform="translate(170 118)" stroke={K.yellow} strokeWidth={8} fill="none" strokeLinecap="round"><path d="M0 -58 V52 M-70 -40 H70 M-34 56 H34" /><path d="M-98 8 L-70 -40 L-42 8 Q-70 30 -98 8Z M42 8 L70 -40 L98 8 Q70 30 42 8Z" fill={K.yellow} /></g></>} />
    <At p={[116, -30, 240]}><Box x={-34} y={-24} w={68} d={48} h={14} c={K.wood} /><g transform={`translate(0 -26) rotate(${t < g ? -20 - rise * 45 : -bang * 14})`}><Box x={-20} y={-16} w={40} d={32} h={34} c={K.wood} /><rect x={20} y={-26} width={92} height={15} rx={7} fill={shade(K.wood, -0.2)} /></g></At>
    {[0, 1, 2].map((i) => <At key={i} p={[-190 + i * 130, 190]} s={0.96}><Man f="L" hat={(['cowboy', 'none', 'cap'] as const)[i]} hc={[K.wood, K.ink, K.red][i]} c={[K.red, K.teal, K.yellow][i]} mood={t > b ? 'o' : 'sad'} look={t > b ? 0 : 0.7} blink={blink(t, i)} a={t > b ? [-1, -1] : i === 1 ? [0.8 + Math.sin(t * 8) * 0.15, -1] : [-1, 0.7 + Math.sin(t * 7 + i) * 0.2]} hop={t > b ? bang * 26 : 0} stache={i === 0} /></At>)}
    <Tag x={-215} y={-690} k={up(t, a + 0.1) * (t < b - 0.1 ? 1 : 0)} w={400} h={156} size={92} c={K.yellow} en="Legend has it">يُقال إنّ…</Tag>
    <Tag x={0} y={-672} k={up(t, b)} w={640} h={170} size={118} c={K.red} ink="#fff" r={-2} en="You signed it!">أنتم مَن وقَّع!</Tag></g>
  </World>;
};
const History: S = ({t}) => {
  const a = L[17].start, b = L[18].start, none = hit(t, b + 1.75), mv = prog(t, b, b + 1.2);
  return <World y={1130}><Board w={540} d={500} c={K.mint} />
    <Box x={-240} y={-200} w={480} d={110} h={560} c={K.wood} l={<>{Array.from({length: 20}, (_, i) => <g key={i} transform={`translate(${12 + (i % 4) * 116} ${12 + Math.floor(i / 4) * 109})`}><rect width={106} height={98} rx={6} fill={shade(K.wood, i % 3 ? 0.22 : 0.12)} /><rect x={30} y={22} width={46} height={24} rx={4} fill={K.cream} /><circle cx={53} cy={68} r={9} fill={K.dark} /></g>)}</>} />
    {[0, 1, 2, 3].map((i) => { const q = i < 2 ? a + 0.4 + i * 0.4 : b + 0.1 + (i - 2) * 0.45, o = prog(t, q, q + 0.25, easeOut), x = -228 + [0, 2, 1, 3][i] * 116, z = 560 - 110 - [1, 0, 2, 1][i] * 109; return o > 0 ? <g key={i}><Box x={x} y={-90} z={z} w={106} d={100 * o} h={90} c={shade(K.wood, 0.2)} t={<><rect x={9} y={0} width={88} height={92 * o} fill={K.dark} /></>} l={<><rect x={30} y={18} width={46} height={24} rx={4} fill={K.cream} /><circle cx={53} cy={62} r={9} fill={K.dark} /></>} />{o >= 1 && <At p={[x + 50, -40, z + 110 + ((t - q) * 60) % 90]}><path d="M0 0 q-14 -12 -24 0 M0 0 q14 -12 24 0" fill="none" stroke={K.ink} strokeWidth={5} opacity={clamp01(1.6 - (t - q))} /></At>}</g> : null; })}
    <At p={[lerp(-150, 60, mv), 120]} s={1.24}><Man f="L" specs hat="none" hair="#C9CBD6" c={K.green} tie={K.yellow} mood={none > 0 ? 'sad' : t > b ? 'flat' : 'smile'} look={Math.sin(t * 3.4)} blink={blink(t)} walk={mv > 0 && mv < 1 ? t * 12 : undefined} a={none > 0 ? [0.05, 0.05] : [-1, 0.55 + Math.sin(t * 5) * 0.2]} /></At>
    {none <= 0 && (() => { const [x, y] = P(lerp(-150, 60, mv) + 72, 130); return <g transform={`translate(${x + 26} ${y - 330 + Math.sin(t * 5) * 22})`}><path d="M0 62 V130" stroke={K.dark} strokeWidth={20} strokeLinecap="round" /><circle r={62} fill={K.dark} /><circle r={47} fill="#DDF3FF" /><path d="M-26 -14 Q-16 -30 2 -32" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>; })()}
    <Tag x={0} y={-660} k={up(t, a + 0.1)} w={640} h={130} size={80}>بحثُ المؤرخين</Tag>
    {none > 0 && <g transform={`translate(0 -300) rotate(-9) scale(${lerp(2.2, 1, none)})`} opacity={clamp01(none * 2)}><rect x={-330} y={-120} width={660} height={240} rx={26} fill={K.cream} stroke={K.red} strokeWidth={16} /><T y={26} size={106} c={K.red}>لا ورقة واحدة</T><T en y={92} size={54} c={K.red}>No Court Record</T></g>}
  </World>;
};
const Today: S = ({t}) => {
  const a = L[19].start, b = L[20].start, fl = [b + 0.5, b + 1.1, b + 1.75].reduce((m, q) => Math.max(m, t > q ? 1 - (t - q) / 0.22 : 0), 0);
  return <World y={1120}><Board w={540} d={540} c={K.green} t={<><rect x={0} y={330} width={540} height={210} fill={K.grey} /><path d="M0 435 H540" stroke="#fff" strokeWidth={7} strokeDasharray="34 26" /></>} />
    <At p={[-190, -180]}><Tree /></At><At p={[-200, 0]}><Tree /></At>
    <At p={[0, -110]}><Shadow w={140} d={220} /><g transform={`scale(1 ${1 + Math.sin(t * 5) * 0.006})`}><Real fh={112} w={134} d={214} /></g></At>
    <At p={[210, -170]}><Tree /></At>
    {[0, 1, 2].map((i) => <At key={i} p={[lerp(-420, -120 + i * 110, prog(t, b - 0.3 + i * 0.08, b + 0.35 + i * 0.08, easeOut)), 110]} s={0.92}><Man f="L" hat={(['cap', 'bun', 'none'] as const)[i]} hc={K.yellow} c={[K.red, K.yellow, K.navy][i]} legs={[K.navy, K.teal, K.dark][i]} mood="grin" blink={blink(t, i)} a={[[-1, 0.9], [0.9, 0.9], [0.8, -1]][i] as [number, number]} hop={Math.abs(Math.sin(t * 6 + i)) * 12 * (t > b ? 1 : 0)} /></At>)}
    {t > b - 0.3 && <At p={[130, 260]} k={up(t, b - 0.2)}>{[-26, 0, 26].map((x) => <path key={x} d={`M0 -120 L${x * 1.6} ${Math.abs(x) * 0.3}`} stroke={K.dark} strokeWidth={10} strokeLinecap="round" />)}<Box x={-30} y={-22} z={112} w={60} d={44} h={48} c={K.dark} /><circle cx={22} cy={-150} r={14} fill={K.blue} /></At>}
    <Tag x={0} y={-690} k={up(t, a + 0.35)} w={600} h={160} size={96} en="Still Standing">ما زال واقفًا!</Tag>
    {fl > 0 && <rect x={-700} y={-1200} width={1400} height={2100} fill="#fff" opacity={fl * 0.75} />}
  </World>;
};
const Ask: S = ({t}) => {
  const a = L[21].start, b = L[22].start, sg = prog(t, a + 0.35, a + 1.35, lin), mv = prog(t, b - 0.15, b + 0.45), end = t > b + 0.4;
  return <g transform="translate(590 0)"><rect x={-400} y={370} width={760} height={900} rx={14} fill={shade(K.lilac, -0.4)} transform="translate(12 16)" /><rect x={-400} y={370} width={760} height={900} rx={14} fill={K.cream} />
    <T x={-20} y={480} size={104}>عـقـد</T><T en x={-20} y={534} size={44} c={K.red}>Contract</T>
    {Array.from({length: 11}, (_, i) => <rect key={i} x={-340 + (i === 10 ? 300 : 0)} y={580 + i * 38} width={i === 10 ? 340 : 640 - rand(i) * 60} height={13} rx={6} fill={K.grey} />)}
    <path d="M-330 1130 H-10" stroke={K.ink} strokeWidth={5} /><T x={-170} y={1186} size={52} c={K.grey}>التوقيع</T><path d="M-310 1116 q40 -110 62 -20 q20 -70 50 0 t44 -6 q30 -90 50 0 t60 -14" fill="none" stroke={K.navy} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={`${sg} 1`} />
    {sg > 0 && sg < 1 && <G x={-310 + sg * 270} y={1100 + Math.sin(t * 30) * 22} r={26}><path d="M0 0 L16 -40 V-250 H-16 V-40Z" fill={K.red} /><path d="M0 0 L16 -40 H-16Z" fill={K.skin} /></G>}
    <text x={250} y={1010} fontFamily="Fredoka" fontSize={20} fontWeight={700} fill={K.ink}>480"</text>
    {mv > 0 && <g transform={`translate(${lerp(700, 180, mv)} ${lerp(500, 960, mv)}) rotate(${Math.sin(t * 2) * 2})`}><path d="M130 130 L250 250" stroke={shade(K.wood, -0.25)} strokeWidth={52} strokeLinecap="round" /><circle r={196} fill={K.wood} /><circle r={166} fill="#fff" /><T en y={50} size={142} c={K.red}>480″</T><path d="M-112 -92 Q-80 -136 -26 -146" fill="none" stroke={K.blue} strokeWidth={12} strokeLinecap="round" /></g>}
    <G x={-345} y={1446} s={0.92}><Man f="L" c={K.teal} mood={end ? 'o' : 'smile'} look={0.9} blink={blink(t)} a={end ? [0.6, 0.6] : [-1, 0.5]} /></G>
    {end && null}
  </g>;
};

const SC: [S, string, string, number, string][] = [
  [Hook, 'أصغر ناطحة سحاب', 'The Littlest Skyscraper', 104, K.sky], [Texas, 'مدينةٌ بلا مكاتب', 'Boomtown', 122, K.blue], [Plan, 'رسمةُ البرج', 'The Tower Plan', 138, K.mint], [Size, 'أهذا هو البرج؟', 'Is That It?', 126, K.sky], [Stairs, 'أين السُّلَّم؟', 'Where Are the Stairs?', 132, K.mint],
  [Inches, 'بوصةٌ لا قدم', 'Inches, Not Feet', 134, K.sky], [Court, 'حكمُ القاضي', 'The Verdict', 134, K.sand], [History, 'أين الدليل؟', 'Where Is the Proof?', 136, K.lilac], [Today, 'ما زال هناك', 'It’s Still There', 136, K.sky], [Ask, 'هل قرأتَه كلَّه؟', 'Did You Read It All?', 122, K.lilac],
];
const LET = ['ب', 'ا', 'ع', 'و', '3', '4', 'ه', '8', 'ل', 'A', 'B', 'C'], COL = [K.red, K.teal, K.yellow, K.navy, K.green, K.rose, K.cream];
/** The change of scene: the page is walled up with alphabet blocks, then the wall drops away. */
const Wall: React.FC<{t: number}> = ({t}) => {
  const i = IN.findIndex((s, j) => j > 0 && t > s - 0.45 && t < s + 0.5); if (i < 0) return null;
  const Q = 216, u = t - IN[i];
  return <g>{Array.from({length: 45}, (_, n) => { const c = n % 5, r = Math.floor(n / 5), a = -0.42 + (8 - r) * 0.026 + rand(n + i * 50) * 0.04, b = 0.03 + (8 - r) * 0.024 + rand(n * 3 + i) * 0.04, down = prog(u, a, a + 0.16, easeIn), out = prog(u, b, b + 0.24, easeIn), y = r * Q - (1 - down) * 2100 + out * 2200, k = COL[Math.floor(rand(n * 7 + i * 13) * COL.length)], light = k === K.yellow || k === K.cream || k === K.rose;
    return y < -Q || y > H ? null : <g key={n} transform={`translate(${c * Q} ${y - 12})`}><rect width={Q} height={Q} rx={10} fill={shade(k, -0.35)} /><rect width={Q} height={Q - 16} rx={10} fill={k} /><rect x={20} y={18} width={Q - 40} height={Q - 54} rx={14} fill="none" stroke={light ? K.ink : '#fff'} strokeOpacity={0.55} strokeWidth={7} /><T x={Q / 2} y={142} size={120} c={light ? K.ink : '#fff'}>{LET[Math.floor(rand(n * 11 + i * 5) * LET.length)]}</T></g>; })}</g>;
};
const Page: React.FC<{n: number; t: number}> = ({n, t}) => {
  const [A, ar, en, size, bg] = SC[n], a = n === 0 ? -2 : IN[n] + 0.18, k = up(t, a);
  return <g><rect width={W} height={H} fill={bg} /><circle cx={CX} cy={960} r={620} fill="#fff" opacity={0.2} />
    <A t={t} />
    <G x={CX} y={208} k={k}><rect x={-440} y={-118} width={880} height={236} rx={34} fill={shade(K.navy, -0.45)} transform="translate(0 16)" /><rect x={-440} y={-118} width={880} height={236} rx={34} fill={K.navy} /><rect x={-426} y={-105} width={852} height={208} rx={26} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={5} /><T y={8} size={size * 0.92} c={K.cream}>{ar}</T><T en y={90} size={46} c={K.yellow}>{en}</T></G>
  </g>;
};
/** The rule down the side: it starts at 480 feet and ends at 480 inches. */
const Rule: React.FC<{p: number}> = ({p}) => { const y = lerp(170, 1640, p), h = lerp(150, 16, p); return <g><rect x={0} y={70} width={84} height={1690} fill={shade(K.wood, -0.4)} transform="translate(8 8)" /><rect x={-10} y={70} width={94} height={1690} fill={K.wood} />{Array.from({length: 57}, (_, i) => <path key={i} d={`M84 ${98 + i * 29} h${i % 5 ? -18 : -36}`} stroke={K.ink} strokeWidth={4} />)}<g transform={`translate(84 ${y})`}><path d="M0 0 L34 -24 H64 V24 H34Z" fill={K.red} stroke="#fff" strokeWidth={5} strokeLinejoin="round" /></g><g transform={`translate(24 ${y + h / 2})`}><rect x={-14} y={-h} width={28} height={h} fill={K.red} />{Array.from({length: Math.floor(h / 16)}, (_, i) => <path key={i} d={`M-8 ${-10 - i * 16} h5 M3 ${-10 - i * 16} h5`} stroke={K.cream} strokeWidth={6} />)}</g></g>; };

export const Skyscraper: React.FC = () => {
  const fr = useCurrentFrame(), t = fr / FPS;
  useSeasonFonts('800 80px "Baloo Bhaijaan 2"');
  const cur = IN.reduce((k, s, i) => (t >= s ? i : k), 0), end = S1('ask') + 0.45, p = clamp01((cur + prog(t, cur ? IN[cur] : 0, IN[cur + 1] ?? end, lin)) / 10);
  return (
    <AbsoluteFill style={{background: K.sky}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}><Page n={cur} t={t} /><Rule p={p} /><Wall t={t} /></svg>
      <Captions t={t} lines={L} y={1500} plate={K.cream} ink={K.ink} hot={K.red} border={`6px solid ${K.ink}`} />
      {t > end && <div style={{position: 'absolute', left: 130, right: 90, top: 1410, padding: '6px 0 26px', textAlign: 'center', background: K.cream, borderRadius: 34, borderBottom: `16px solid ${shade(K.cream, -0.4)}`, fontFamily: 'Rakkas, serif', color: K.red, fontSize: 128, lineHeight: 1.15, opacity: prog(t, end, end + 0.3)}}>باعوا الهوا<div style={{fontFamily: SF.display, fontSize: 54, color: K.ink}}>@mishirytv</div></div>}
      <Ident f={fr} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={fr} opacity={0.12} />
    </AbsoluteFill>
  );
};
