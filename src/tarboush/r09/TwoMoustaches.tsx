import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import tl from '../../../tarboush/r09.json';
import {band, clamp01, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, Ident, SeasonGrain, SF, Title, useSeasonFonts} from '../kit';
import '@fontsource/baloo-bhaijaan-2/arabic-800.css';
import '@fontsource/baloo-bhaijaan-2/latin-800.css';

// Two-ink double exposure: teal is always Chaplin, orange is always the dictator, and what they share prints dark.
// The dictator's cap and uniform carry no insignia, and he is never shown as a portrait.
export const R09 = tl;
const FPS = tl.fps, W = 1080, H = 1920, FONT = '"Baloo Bhaijaan 2", sans-serif';
const L = Object.fromEntries(tl.lines.map((l) => [l.id, l])) as Record<string, (typeof tl.lines)[number]>;
const at = (id: string, k: number) => lerp(L[id].start, L[id].end, k);
const K = {paper: '#F0EADE', a: '#1596A6', b: '#F0683C', dark: '#2A2340'};
const pop = (t: number, a: number) => sp(t * FPS, a, {damping: 11, stiffness: 210, mass: 0.7}, FPS);
/** Each scene hands back three plates: teal, orange, and the dark key plate. */
type Plates = {a?: React.ReactNode; b?: React.ReactNode; k?: React.ReactNode};
type P = (t: number) => Plates;
const Tx: React.FC<{x: number; y: number; size: number; c?: string; o?: number; children: React.ReactNode}> = ({x, y, size, c = K.dark, o, children}) => <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT} fontWeight={800} fontSize={size} fill={c} opacity={o}>{children}</text>;
const Pill: React.FC<{x: number; y: number; w: number; k: number; c: string; size?: number; children: React.ReactNode}> = ({x, y, w, k, c, size = 66, children}) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-w / 2} y={-58} width={w} height={116} rx={58} fill={c} /><Tx x={0} y={size * 0.34} size={size} c={K.paper}>{children}</Tx></g>;

const Tache: React.FC<{c: string}> = ({c}) => <path d="M-50 -20 Q0 -34 50 -20 L56 26 Q0 34 -56 26Z" fill={c} />;
/** Head and shoulders, about 520 wide. */
const Bust: React.FC<{who: 'chap' | 'dic'; hat?: number; brow?: number; smile?: number; tache?: boolean; noHat?: boolean; closed?: boolean}> = ({who, hat = 0, brow = 0, smile = 0, tache = true, noHat, closed}) => {
  const c = who === 'chap' ? K.a : K.b, chap = who === 'chap';
  return (
    <g>
      <path d="M-300 560 Q-292 330 -96 292 L-70 220 H70 L96 292 Q292 330 300 560Z" fill={c} />
      {chap ? <g><path d="M-96 292 L0 420 L96 292 L70 250 H-70Z" fill={K.paper} /><path d="M0 330 L-78 292 V372Z M0 330 L78 292 V372Z" fill={c} /><circle cy={331} r={17} fill={c} /></g>
        : <g><path d="M-96 292 L0 372 L96 292 L64 250 H-64Z" fill={K.paper} /><path d="M-20 350 H20 L34 560 H-34Z" fill={K.paper} /><path d="M-14 356 H14 L26 560 H-26Z" fill={c} /><path d="M-200 430 h110 M90 430 h110" stroke={K.paper} strokeWidth={8} /></g>}
      <path d="M-134 -60 Q-140 110 -84 190 Q-40 240 0 240 Q40 240 84 190 Q140 110 134 -60Z" fill={K.paper} /><path d="M-134 -60 Q-140 110 -84 190 Q-40 240 0 240 Q40 240 84 190 Q140 110 134 -60Z" fill={c} opacity={0.2} /><path d="M134 -60 Q140 110 84 190 Q40 240 0 240 Q70 190 88 70 L96 -60Z" fill={c} opacity={0.3} />
      {chap ? <g fill={c}>{[-1, 1].map((s) => [[132, -40, 40], [152, 14, 38], [138, 62, 30]].map(([x, y, r]) => <circle key={`${s}${y}`} cx={s * x} cy={y} r={r} />))}{noHat && <path d="M-150 -40 Q-190 -200 -60 -206 Q0 -260 70 -210 Q190 -200 150 -40 Q120 -110 60 -104 Q0 -130 -60 -100 Q-120 -110 -150 -40Z" />}</g>
        : <path d="M-138 -70 L-136 40 L-114 10 L-110 -70Z M138 -70 L136 40 L114 10 L110 -70Z" fill={c} />}
      {[-1, 1].map((s) => <g key={s}>
        {closed ? <path d={`M${s * 56 - 26} 14 Q${s * 56} 30 ${s * 56 + 26} 14`} stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" /> : <><ellipse cx={s * 56} cy={12} rx={chap ? 27 : 23} ry={chap ? 20 : 12} fill={K.paper} stroke={c} strokeWidth={8} /><circle cx={s * 56} cy={12} r={10} fill={c} /></>}
        <path d={chap ? `M${s * 26} ${-28 - brow * 12} Q${s * 62} ${-58 - brow * 14} ${s * 98} ${-22 - brow * 6}` : `M${s * 20} ${-2 + brow * 6} L${s * 98} ${-32 - brow * 8}`} stroke={c} strokeWidth={17} strokeLinecap="round" fill="none" /></g>)}
      <path d="M-6 20 Q-16 64 -24 76 Q0 92 24 76" fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" />
      {tache && <g transform="translate(0 116)"><Tache c={c} /></g>}
      <path d={chap ? `M-44 ${170 - smile * 6} Q0 ${174 + smile * 34} 44 ${170 - smile * 6}` : 'M-40 176 Q0 164 40 176'} fill="none" stroke={c} strokeWidth={10} strokeLinecap="round" />
      {!noHat && <g transform={`translate(0 ${-hat})`}>{chap ? <Bowler c={c} /> : <PeakCap c={c} />}</g>}
    </g>
  );
};
const Bowler: React.FC<{c: string}> = ({c}) => <g fill={c}><path d="M-142 -78 Q-156 -270 0 -274 Q156 -270 142 -78Z" /><path d="M-214 -92 Q-200 -54 0 -54 Q200 -54 214 -92 Q190 -72 0 -74 Q-190 -72 -214 -92Z" stroke={c} strokeWidth={14} strokeLinejoin="round" /><path d="M-143 -112 Q0 -92 143 -112" stroke={K.paper} strokeWidth={8} fill="none" /></g>;
const PeakCap: React.FC<{c: string}> = ({c}) => <g fill={c}><path d="M-140 -118 Q-230 -190 -170 -228 Q0 -286 170 -228 Q230 -190 140 -118Z" /><path d="M-142 -118 H142 L138 -70 H-138Z" /><path d="M-140 -118 H140" stroke={K.paper} strokeWidth={8} /><path d="M-140 -70 Q0 -96 140 -70 Q112 -30 0 -32 Q-112 -30 -140 -70Z" /><path d="M-128 -72 Q0 -96 128 -72" stroke={K.paper} strokeWidth={6} fill="none" /></g>;
/** The tramp outfit, full length: feet at 0,0, about 560 tall. */
const Tramp: React.FC<{sway?: number; arm?: number; c?: string}> = ({sway = 0, arm = 0, c = K.a}) => (
  <g transform={`rotate(${sway})`}>
    <path d="M-14 -20 Q-90 -34 -118 -4 V6 H-8Z M14 -20 Q90 -34 118 -4 V6 H8Z" fill={c} /><path d="M-60 -250 Q-84 -120 -76 -18 H-10 L0 -170 L10 -18 H76 Q84 -120 60 -250Z" fill={c} /><path d="M-58 -400 Q-74 -320 -62 -236 H62 Q74 -320 58 -400 Q0 -424 -58 -400Z" fill={c} /><path d="M-16 -404 L0 -340 L16 -404Z" fill={K.paper} />
    <path d="M-54 -390 Q-104 -330 -78 -262" stroke={c} strokeWidth={30} fill="none" strokeLinecap="round" /><g transform={`translate(54 -390) rotate(${-arm})`}><path d="M0 0 Q46 56 32 128" stroke={c} strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M32 128 q34 -44 48 -8 L106 360" stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" /></g>
    <g transform="translate(0 -480) scale(0.42)"><path d="M-134 -60 Q-140 110 -84 190 Q-40 240 0 240 Q40 240 84 190 Q140 110 134 -60Z" fill={K.paper} stroke={c} strokeWidth={14} />{[-1, 1].map((s) => <g key={s}><circle cx={s * 140} cy={10} r={48} fill={c} /><circle cx={s * 52} cy={14} r={15} fill={c} /></g>)}<g transform="translate(0 110)"><Tache c={c} /></g><path d="M-40 168 Q0 200 40 168" stroke={c} strokeWidth={14} fill="none" /><Bowler c={c} /></g>
  </g>
);
const Ha: React.FC<{x: number; y: number; s: number; k: number; r: number; c?: string}> = ({x, y, s, k, r, c = K.a}) => k <= 0 || k >= 1 ? null : <g transform={`translate(${x} ${y - easeOut(k) * 160}) rotate(${r}) scale(${Math.min(1, k * 5) * s})`} opacity={1 - band(k, 0.7, 1)}><Tx x={0} y={0} size={120} c={c}>ها</Tx></g>;

const week: P = (t) => {
  const m = prog(t, 0, at('week', 0.4), easeInOut), d = lerp(210, 0, m), s2 = band(t, at('week', 0.6), at('week', 0.66)), s3 = pop(t, at('week', 0.82)), ring = prog(t, at('week', 0.36), at('week', 0.5), easeOut);
  return {
    a: <g transform={`translate(${540 + d} ${900 - Math.abs(Math.sin(s3 * Math.PI)) * 34}) scale(1.36)`}><Bust who="chap" smile={s3} brow={s3} hat={Math.abs(Math.sin(s3 * Math.PI)) * 60} /></g>,
    b: <g transform={`translate(${540 - d} 900) scale(${1.36 + 0.07 * s2 * (1 - clamp01(s3))})`}><Bust who="dic" brow={s2} /></g>,
    k: <g><g transform="translate(540 1058) scale(1.36)" opacity={m >= 1 ? 1 : 0}><Tache c={K.dark} /></g>{ring > 0 && ring < 1 && <circle cx={540} cy={1058} r={90 + ring * 260} fill="none" stroke={K.dark} strokeWidth={14 * (1 - ring)} />}</g>,
  };
};
const cities: P = (t) => {
  const s = L.cities.start, r = prog(t, s - 0.1, s + 0.8, easeOut), o = prog(t, at('cities', 0.6), at('cities', 0.72), easeInOut), y = 1400 + (1 - r) * 500;
  return {
    a: <g transform={`translate(0 ${y})`}><path d="M620 0 V-600 H600 V-640 H640 L690 -800 L740 -640 H780 V-600 H760 V0Z" fill={K.a} /><circle cx={690} cy={-540} r={48} fill={K.paper} /><path d="M690 -540 V-576 M690 -540 H714" stroke={K.a} strokeWidth={9} strokeLinecap="round" />{[-420, -300, -180].map((yy) => [650, 690, 730].map((x) => <rect key={`${x}${yy}`} x={x - 9} y={yy} width={18} height={70} fill={K.paper} />))}
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M${i * 118 + 10} 0 V-250 L${i * 118 + 64} -310 L${i * 118 + 118} -250 V0Z`} fill={K.a} /><rect x={i * 118 + 84} y={-330} width={22} height={60} fill={K.a} /><rect x={i * 118 + 40} y={-210} width={46} height={62} fill={K.paper} /><rect x={i * 118 + 40} y={-110} width={46} height={62} fill={K.paper} /></g>)}<path d="M770 0 V-210 H1080 V0Z" fill={K.a} />{[0, 1, 2].map((i) => <path key={i} d={`M${800 + i * 96} -20 V-120 Q${832 + i * 96} -170 ${864 + i * 96} -120 V-20Z`} fill={K.paper} />)}</g>,
    b: <g opacity={band(o, 0, 0.3)} transform={`translate(0 ${1400 + (1 - o) * 420})`}><path d="M0 0 V-330 L170 -620 L300 -430 L470 -760 L690 -380 L850 -560 L1080 -290 V0Z" fill={K.b} opacity={0.72} /><path d="M470 -760 L400 -624 L452 -650 L490 -610 L548 -626Z M170 -620 L118 -530 L170 -552 L222 -536Z" fill={K.paper} /><path d="M250 0 V-420 H236 V-450 Q240 -520 290 -540 L300 -640 L310 -540 Q360 -520 364 -450 V-420 H350 V0Z" fill={K.b} /><path d="M276 -300 h48 v90 h-48Z" fill={K.paper} />{[0, 1, 2].map((i) => <path key={i} d={`M${380 + i * 150} 0 V-160 L${450 + i * 150} -240 L${520 + i * 150} -160 V0Z`} fill={K.b} />)}</g>,
    k: <g><Pill x={790} y={480} w={420} k={pop(t, at('cities', 0.42))} c={K.a}>لندن، 16 أبريل</Pill><Pill x={300} y={620} w={440} k={pop(t, at('cities', 0.88))} c={K.b}>النمسا، 20 أبريل</Pill></g>,
  };
};
const banned: P = (t) => {
  const s = L.banned.start, dk = prog(t, at('banned', 0.56), at('banned', 0.76), easeInOut), st = pop(t, at('banned', 0.8)), roll = t < at('banned', 0.78) ? (t - s) * 120 : (at('banned', 0.78) - s) * 120;
  return {
    a: <g transform="rotate(-7 540 920)"><rect x={-200} y={640} width={1500} height={560} fill={K.a} />{Array.from({length: 24}, (_, i) => { const x = -200 + ((i * 66 + roll) % 1584); return [664, 1140].map((y) => <rect key={`${i}${y}`} x={x} y={y} width={36} height={36} rx={7} fill={K.paper} />); })}
      {Array.from({length: 5}, (_, i) => { const x = -300 + ((i * 400 + roll) % 2000); return <g key={i}><rect x={x} y={724} width={370} height={392} rx={12} fill={K.paper} /><g transform={`translate(${x + 185} 1096) scale(0.6)`}><Tramp sway={Math.sin(i * 1.6 + t * 7) * 7} arm={i % 3 * 14} /></g></g>; })}</g>,
    b: <g><path d={`M${1100 - 1240 * dk} 380 q60 260 -20 520 t40 560 H1140 V380Z`} fill={K.b} /></g>,
    k: st > 0 ? <g transform={`translate(540 920) rotate(-12) scale(${lerp(1.7, 1, st)})`} opacity={clamp01(st * 3)}><rect x={-330} y={-130} width={660} height={260} rx={24} fill={K.paper} stroke={K.dark} strokeWidth={18} /><Tx x={0} y={66} size={210}>ممنوع</Tx></g> : null,
  };
};
const satire: P = (t) => {
  const s = L.satire.start, u = prog(t, s, at('satire', 0.62), (x) => x), hit = at('satire', 0.62), q = Math.max(0, t - hit), x = lerp(1250, 540, easeOut(u)), y = lerp(700, 930, u) - Math.sin(u * Math.PI) * 200 + (q > 0 ? -Math.abs(Math.sin(q * 7)) * 60 * Math.exp(-q * 3) : 0);
  return {
    a: <g><g transform={`translate(${x} ${y + 130}) rotate(${(1 - u) * 540}) scale(1.6)`}><g transform="translate(0 120)"><Bowler c={K.a} /></g></g>{[0, 1, 2, 3].map((i) => <Ha key={i} x={[190, 890, 330, 760][i]} y={[860, 820, 700, 680][i]} s={1 + i * 0.12} r={[-16, 14, 10, -10][i]} k={clamp01((t - hit - i * 0.2) / 1.1)} />)}</g>,
    b: <g transform={`translate(540 1430) scale(${1.6 + Math.max(0, 0.16 * Math.sin(q * 18) * Math.exp(-q * 5))} ${1.6 * (1 - 0.42 * prog(t, hit, hit + 0.12))}) `}><PeakCap c={K.b} /></g>,
    k: <path d="M120 1380 H960" stroke={K.dark} strokeWidth={10} strokeLinecap="round" />,
  };
};
const dictator: P = (t) => {
  const talk = at('dictator', 0.62), n = pop(t, at('dictator', 0.36)), wave = Math.max(0, t - talk);
  return {
    a: <g transform={`translate(${lerp(1100, 785, prog(t, L.dictator.start, L.dictator.start + 0.7, easeOut))} 980) scale(0.92)`}><Bust who="chap" smile={wave > 0 ? 0.5 + 0.5 * Math.sin(t * 16) : 0} brow={wave > 0 ? 1 : 0} />{wave > 0 && [0, 1, 2].map((i) => { const k = (wave * 0.9 + i / 3) % 1; return <path key={i} d={`M${-90 - k * 200} ${120 - k * 120} Q${-140 - k * 260} 170 ${-90 - k * 200} ${220 + k * 120}`} stroke={K.a} strokeWidth={16 * (1 - k)} fill="none" strokeLinecap="round" />; })}</g>,
    b: <g transform={`translate(${lerp(-20, 295, prog(t, L.dictator.start, L.dictator.start + 0.7, easeOut))} 980) scale(0.92)`}><Bust who="dic" /></g>,
    k: <g><g transform={`translate(540 ${(1 - prog(t, L.dictator.start, L.dictator.start + 0.6, easeOut)) * 700})`}><rect x={-62} y={820} width={124} height={210} rx={62} fill={K.dark} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-44 ${866 + i * 28} H44`} stroke={K.paper} strokeWidth={8} />)}<path d="M-92 930 V990 Q-92 1070 0 1072 Q92 1070 92 990 V930" stroke={K.dark} strokeWidth={14} fill="none" /><path d="M0 1072 V1390 M-120 1396 H120" stroke={K.dark} strokeWidth={20} strokeLinecap="round" /></g>
      <Pill x={540} y={500} w={620} k={t < talk ? n : 0} c={K.dark}>15 أكتوبر 1940</Pill><Pill x={540} y={500} w={620} k={pop(t, at('dictator', 0.82))} c={K.a}>أول فيلم ناطق له</Pill></g>,
  };
};
const dual: P = (t) => {
  const o = prog(t, at('dual', 0.24), at('dual', 0.4), easeInOut) * 46, a = pop(t, at('dual', 0.36)), b = pop(t, at('dual', 0.6)), y = 890;
  return {
    a: <g><clipPath id="hr"><rect x={540} y={300} width={600} height={1200} /></clipPath><g transform={`translate(${o} 0)`}><g clipPath="url(#hr)"><g transform={`translate(540 ${y}) scale(1.36)`}><Bust who="chap" noHat smile={b * 0.7} brow={b} />{b > 0 && <path d={`M60 ${250 + (1 - b) * 300} Q200 ${270 + (1 - b) * 300} 310 ${400 + (1 - b) * 300} V620 H60Z`} fill={K.paper} stroke={K.a} strokeWidth={10} />}</g></g>
      {b > 0 && <g transform={`translate(925 ${700 + (1 - b) * 300}) rotate(24)`}><path d="M-20 -120 H20 V140 H-20Z" fill={K.a} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M20 ${-112 + i * 22} h40`} stroke={K.a} strokeWidth={9} />)}</g>}</g></g>,
    b: <g transform={`translate(${-o} 0)`}><clipPath id="hl"><rect x={-60} y={300} width={600} height={1200} /></clipPath><g clipPath="url(#hl)"><g transform={`translate(540 ${y}) scale(1.36)`}><Bust who="dic" brow={a} /></g></g></g>,
    k: <g><path d="M540 440 V1400" stroke={K.dark} strokeWidth={8} strokeDasharray="6 22" strokeLinecap="round" /><Pill x={250} y={1330} w={400} k={a} c={K.b}>الديكتاتور</Pill><Pill x={830} y={1330} w={400} k={b} c={K.a}>الحلاق</Pill></g>,
  };
};
const laugh: P = (t) => {
  const hits = [0.4, 0.5, 0.6, 0.7, 0.8].map((k) => at('laugh', k)), n = hits.reduce((a, h) => a + prog(t, h, h + 0.35, easeOut), 0) / hits.length, s = lerp(1.18, 0.3, n), sh = hits.some((h) => t > h && t < h + 0.2) ? Math.sin(t * 70) * 8 : 0;
  return {
    a: <g><g transform={`translate(850 1392) scale(${lerp(0.6, 1.05, n)})`}><Tramp sway={Math.sin(t * 9) * 4 * (t > hits[0] ? 1 : 0)} arm={40 + Math.sin(t * 8) * 20} /></g>{hits.map((h, i) => <Ha key={h} x={760 - i * 100} y={900 - (i % 2) * 90} s={1 + i * 0.14} r={-14 + i * 7} k={clamp01((t - h) / 1)} />)}</g>,
    b: <g transform={`translate(${lerp(440, 300, n) + sh} ${1400 - 540 * s}) scale(${s})`}><Bust who="dic" brow={1 - n} /></g>,
    k: <path d="M60 1398 H1020" stroke={K.dark} strokeWidth={10} strokeLinecap="round" />,
  };
};
const regret: P = (t) => {
  const o = prog(t, L.regret.start + 0.1, at('regret', 0.45), easeInOut), d = prog(t, at('regret', 0.5), at('regret', 0.68), easeInOut);
  return {
    a: <g><g transform={`translate(540 ${890 + d * 22}) scale(1.36)`}><Bust who="chap" noHat={d > 0} closed={d > 0.85} brow={-0.6 * d} /></g>{d > 0 && <g transform={`translate(${lerp(540, 800, d)} ${lerp(890, 1420, d)}) rotate(${d * 14}) scale(${lerp(1.36, 1, d)})`}><path d="M-214 -92 Q0 -40 214 -92 L200 -40 H-200Z" fill={K.paper} /><Bowler c={K.a} /></g>}</g>,
    b: <g transform={`translate(${540 - o * 1000} 890) scale(1.36)`} opacity={1 - o * 0.6}><Bust who="dic" /></g>,
  };
};
const limits: P = (t) => {
  const f = 0.34 - 0.2 * prog(t, L.limits.start, at('limits', 0.6)), q = pop(t, at('limits', 0.44));
  return {
    a: <g opacity={f} transform="translate(600 900) scale(1.3)"><Bust who="chap" tache={false} /></g>, b: <g opacity={f} transform="translate(480 900) scale(1.3)"><Bust who="dic" tache={false} /></g>,
    k: <g><g transform={`translate(540 ${960 + Math.sin(t * 2) * 8}) scale(${q}) rotate(${Math.sin(t * 1.6) * 3})`}><Tx x={0} y={210} size={720}>؟</Tx></g></g>,
  };
};

type T = [string, string, string, number, number, number];
const TITLES: T[] = [
  ['week', 'أسبوعٌ واحد', 'One Week', -1, 1.02, 180], ['cities', 'أبريل 1889', 'April 1889', 0.02, 1, 170], ['banned', 'ممنوعٌ من العرض', 'Banned', 0.5, 1, 120], ['satire', 'السخرية سلاحًا', 'Satire', 0.1, 1, 136],
  ['dictator', 'الديكتاتور العظيم', 'The Great Dictator', 0.3, 1, 116], ['dual', 'دوران وممثل واحد', 'Dual Role', 0.03, 1, 108], ['laugh', 'الضحك ضد الخوف', 'Laughter vs Fear', 0.03, 1, 112], ['regret', 'ندم شابلن', "Chaplin's Regret", 0.03, 1, 170], ['limits', 'هل للضحك حدود؟', 'Does Laughter Have Limits?', 0.42, 3, 106],
];
const SCENES: [string, P][] = [['week', week], ['cities', cities], ['banned', banned], ['satire', satire], ['dictator', dictator], ['dual', dual], ['laugh', laugh], ['regret', regret], ['limits', limits]];

export const TwoMoustaches: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts('800 80px "Baloo Bhaijaan 2"');
  const starts = SCENES.map(([id], i) => (i === 0 ? -1 : i === 1 ? tl.ident.start + 0.6 : L[id].start - 0.12)), cur = starts.reduce((k, s, i) => (t >= s ? i : k), 0), pl = SCENES[cur][1](t);
  // plates drift out of register for a moment when a new exposure starts
  const since = cur > 1 ? t - starts[cur] : 9, slip = Math.exp(-since * 7) * 46, j = Math.floor(f / 6);
  const plate = (n: 'a' | 'b', dx: number) => {
    const m = `url(${staticFile(`tarboush/riso-${n}.png`)})`;
    return <AbsoluteFill style={{mixBlendMode: 'multiply', isolation: 'isolate', WebkitMaskImage: m, maskImage: m, maskSize: '1080px 1920px', transform: `translate(${dx + (rand(j + dx) - 0.5) * 2}px, ${(rand(j * 2 + dx) - 0.5) * 2}px)`}}><svg viewBox={`0 0 ${W} ${H}`}><defs><clipPath id={`gate${n}`}><rect x={-60} y={410} width={1200} height={1000} /></clipPath></defs><g clipPath={`url(#gate${n})`}>{pl[n]}</g></svg></AbsoluteFill>;
  };
  return (
    <AbsoluteFill style={{background: K.paper, isolation: 'isolate'}}>
      <Img src={staticFile('tarboush/riso.png')} style={{position: 'absolute', width: W, height: H}} />
      {plate('b', 3 - slip)}{plate('a', -3 + slip)}
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>{pl.k}<path d="M0 1408 H1080" stroke={K.dark} strokeWidth={6} />{[[40, 60], [1040, 60], [40, 1860], [1040, 1860]].map(([x, y]) => <g key={`${x}${y}`} stroke={K.dark} strokeWidth={3} fill="none" opacity={0.5}><circle cx={x} cy={y} r={14} /><path d={`M${x - 24} ${y}h48M${x} ${y - 24}v48`} /></g>)}</svg>
      {TITLES.map(([id, ar, en, a, b, size]) => <Title key={id} t={t} a={at(id, a)} b={at(id, b)} ar={ar} en={en} y={110} size={size} color={K.dark} shade="none" enColor={K.b} font={FONT} weight={800} gap={14} />)}
      <Captions t={t} lines={tl.lines} y={1466} plate={K.dark} ink={K.paper} hot="#FFB08F" />
      {t > L.limits.end + 0.3 && <div style={{position: 'absolute', left: 0, right: 0, top: 1452, textAlign: 'center', fontFamily: FONT, fontWeight: 800, color: K.dark, fontSize: 92, lineHeight: 1.25, opacity: prog(t, L.limits.end + 0.3, L.limits.end + 0.7)}}>زمن الطربوش<div style={{fontFamily: SF.display, fontWeight: 400, fontSize: 46, color: K.a}}>@mishirytv</div></div>}
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={f} opacity={0.14} />
    </AbsoluteFill>
  );
};
