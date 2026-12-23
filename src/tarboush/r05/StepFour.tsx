import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import tl from '../../../tarboush/r05.json';
import {band, clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, Ident, SeasonGrain, SF, Title, useSeasonFonts} from '../kit';
import {Ban, Boots, Cap, Check, Face, K, MiniHead, Razor, Tache, Tag, TECH, Trooper, Tunic, Txt} from './art';
import '@fontsource/alexandria/arabic-800.css';
import '@fontsource/alexandria/latin-800.css';

export const R05 = tl;
const FPS = tl.fps, W = 1080, H = 1920;
const L = Object.fromEntries(tl.lines.map((l) => [l.id, l])) as Record<string, (typeof tl.lines)[number]>;
const at = (id: string, k: number) => lerp(L[id].start, L[id].end, k);
const S = {stroke: K.line, strokeWidth: 7, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
/** Part clicking home: quick, with a little overshoot. */
const snap = (t: number, a: number) => sp(t * FPS, a, {damping: 13, stiffness: 260, mass: 0.6}, FPS);
type P = React.FC<{t: number}>;

const Hook: P = ({t}) => {
  const go = lerp(0.35, 1, prog(t, 0, at('hook', 0.42), easeInOut)), ban = snap(t, at('hook', 0.46)), back = prog(t, at('hook', 0.5), at('hook', 0.8), easeOut);
  return (
    <g>
      <g transform="translate(540 860) scale(1.75)"><Face tache={1.12} brow={band(t, 0.6, 1.2)} look={-0.9} lookY={0.8} /></g>
      <g transform={`translate(${lerp(-180, 330, go) - back * 110} ${1130 + Math.sin(t * 16) * 3 * (1 - back)}) rotate(${back * 16}) scale(-1 1)`}><Razor open={112} /></g>
      {ban > 0 && <g transform={`translate(540 1000) scale(${lerp(1.8, 1, ban)})`} opacity={clamp01(ban * 3)}><Ban r={310} /></g>}
    </g>
  );
};

const Regs: P = ({t}) => {
  const date = snap(t, at('regs', 0.2)), fall = prog(t, at('regs', 0.6), at('regs', 0.74), easeIn), lip = snap(t, at('regs', 0.8));
  return (
    <g>
      <g transform="translate(540 850) scale(1.5)">
        <Face tache={1} beard={fall < 1 ? 1 - fall : 0} />
        <rect x={-172} y={26} width={344} height={104} rx={14} fill="none" stroke={K.red} strokeWidth={10} strokeDasharray="26 16" strokeDashoffset={-t * 40} opacity={lip} />
      </g>
      <Tag n="1" from={[600, 700]} to={[900, 560]} k={prog(t, at('regs', 0.3), at('regs', 0.38))} />
      <Tag n="2" from={[400, 1100]} to={[150, 1240]} k={prog(t, at('regs', 0.52), at('regs', 0.6))} />
      <Tag n="3" from={[690, 970]} to={[930, 1080]} k={prog(t, at('regs', 0.76), at('regs', 0.82))} c={K.red} />
      <g transform="translate(150 1350)"><Check k={prog(t, at('regs', 0.72), at('regs', 0.77))} /></g>
      <g transform={`translate(930 1200) scale(${lip})`}><Ban r={52} /></g>
      <g transform={`translate(190 540) scale(${date})`}><rect x={-130} y={-66} width={260} height={122} rx={16} fill={K.line} /><Txt x={0} y={30} size={92} c={K.sheet}>1860</Txt></g>
    </g>
  );
};

const Kit: P = ({t}) => {
  const a = [0.4, 0.54, 0.68, 0.86].map((k) => snap(t, at('kit', k)));
  const parts: [React.ReactNode, [number, number], number, string][] = [
    [<Boots key="b" />, [850, 1080], 0.8, '1'], [<Tunic key="t" />, [230, 790], 0.8, '2'], [<g key="c" transform="translate(0 -236) scale(0.5)"><Cap /></g>, [850, 900], 1, '3'],
  ];
  const spin = band(t, at('kit', 0.1), at('kit', 0.2));
  return (
    <g>
      <path d="M540 470 V1390" stroke={K.blue} strokeWidth={5} strokeDasharray="22 14 5 14" />
      <ellipse cx={540} cy={1352} rx={250} ry={34} fill={K.steel} {...S} />
      <g transform="translate(540 938) scale(1.06)">
        {a[0] > 0.98 || a[0] > 0 ? <g transform={`translate(${(1 - a[0]) * 290} ${(1 - a[0]) * 120})`}><Boots /></g> : null}
        <g opacity={spin}><g transform={`translate(0 ${Math.sin(t * 2.4) * 6 * (1 - clamp01(a[1]))})`}><MiniHead cap={false} look={t > at('kit', 0.8) ? 1 : -0.6} /></g></g>
        {a[1] > 0 && <g transform={`translate(${-(1 - a[1]) * 290} ${-(1 - a[1]) * 120})`}><Tunic /></g>}
        {a[2] > 0 && <g transform={`translate(0 ${-(1 - a[2]) * 190})`}><g transform="translate(0 -236) scale(0.5)"><Cap /></g></g>}
        {a[3] > 0 && <g transform={`translate(${(1 - a[3]) * 300} -197) scale(${lerp(1.5, 0.5, a[3])})`}><Tache /></g>}
      </g>
      {parts.map(([el, [x, y], s, n], i) => a[i] <= 0 && (
        <g key={n} opacity={band(t, at('kit', 0.04 + i * 0.06), at('kit', 0.1 + i * 0.06))}>
          <rect x={x - 150} y={y - (i === 1 ? 190 : 130)} width={300} height={i === 1 ? 420 : 250} rx={18} fill={K.page} {...S} strokeWidth={5} />
          <g transform={`translate(${x} ${y + (i === 0 ? -258 * s : i === 2 ? 330 : 0)}) scale(${s})`}>{el}</g>
          <circle cx={x - 128} cy={y - (i === 1 ? 170 : 110)} r={36} fill={K.line} /><Txt x={x - 128} y={y - (i === 1 ? 155 : 95)} size={44} c={K.sheet}>{n}</Txt>
        </g>
      ))}
      {a[3] <= 0 && <g opacity={band(t, at('kit', 0.24), at('kit', 0.3))} transform={`translate(850 610) scale(${1 + 0.05 * Math.sin(t * 9) * band(t, at('kit', 0.7), at('kit', 0.75))})`}><rect x={-150} y={-90} width={300} height={170} rx={18} fill={K.sheet} stroke={K.red} strokeWidth={8} /><g transform="translate(0 6) scale(0.78)"><Tache /></g><circle cx={-128} cy={-74} r={36} fill={K.red} /><Txt x={-128} y={-59} size={44} c={K.sheet}>4</Txt></g>}
      {a[3] > 0.6 && Array.from({length: 10}, (_, i) => { const q = prog(t, at('kit', 0.88), at('kit', 0.98), easeOut), g = (i / 10) * Math.PI * 2; return <path key={i} d={`M${540 + Math.cos(g) * (110 + 60 * q)} ${729 + Math.sin(g) * (80 + 60 * q)}L${540 + Math.cos(g) * (130 + 90 * q)} ${729 + Math.sin(g) * (100 + 90 * q)}`} stroke={K.red} strokeWidth={9} strokeLinecap="round" opacity={1 - band(t, at('kit', 0.96), at('kit', 1))} />; })}
    </g>
  );
};

const Stop: P = ({t}) => {
  const wake = band(t, at('stop', 0.12), at('stop', 0.2)), raz = prog(t, at('stop', 0.4), at('stop', 0.6), easeOut), line = prog(t, at('stop', 0.72), at('stop', 0.9), easeInOut);
  const sw = t > at('stop', 0.72) ? Math.sin(t * 34) * 3 : 0, blinkNow = wake < 0.5 || (t > at('stop', 0.3) && t < at('stop', 0.3) + 0.14);
  return (
    <g>
      <rect x={170} y={440} width={740} height={900} rx={370} fill={K.steel} {...S} strokeWidth={10} /><rect x={206} y={476} width={668} height={828} rx={334} fill={K.page} {...S} />
      <clipPath id="mir"><rect x={206} y={476} width={668} height={828} rx={334} /></clipPath>
      <g clipPath="url(#mir)">
        <path d="M200 780 L520 420 M240 900 L640 440" stroke="#fff" strokeWidth={26} opacity={0.8} />
        <g transform={`translate(540 ${880 + (1 - wake) * 70}) scale(1.42)`}><Face tache={1} foam={band(t, at('stop', 0.24), at('stop', 0.34))} blink={blinkNow} brow={band(t, at('stop', 0.6), at('stop', 0.7))} look={-raz} lookY={raz} /></g>
      </g>
      <g transform={`translate(${lerp(-300, 262, raz) + sw} 1160) rotate(-14) scale(-0.86 0.86)`}><Razor open={104} /></g>
      <path d={`M${890 - 700 * line} 1046 H890`} stroke={K.red} strokeWidth={11} strokeDasharray="30 18" opacity={line > 0 ? 1 : 0} />
      {line > 0 && <g transform={`translate(${890 - 700 * line} 1046) rotate(${Math.sin(t * 24) * 6 * (1 - line)})`}><circle r={40} fill={K.sheet} stroke={K.red} strokeWidth={8} /><path d="M-16 -12 L20 10 M-16 12 L20 -10" stroke={K.red} strokeWidth={8} strokeLinecap="round" /></g>}
      <g transform={`translate(760 1290) scale(${snap(t, at('stop', 0.88))}) rotate(-5)`}><rect x={-160} y={-62} width={320} height={116} rx={16} fill={K.red} /><Txt x={0} y={22} size={66} c={K.sheet}>قف هنا</Txt></g>
    </g>
  );
};

const COATS = ['#A9423A', '#A9423A', '#47618A', '#A9423A', K.khaki, K.khaki];
const Years: P = ({t}) => {
  const k = prog(t, L.years.start + 0.1, at('years', 0.72), easeInOut), year = Math.round(lerp(1860, 1916, k)), n = 6, pos = k * (n - 1), i = Math.min(n - 1, Math.floor(pos + 0.001)), fl = pos - i;
  const page = (j: number) => (
    <g>
      <rect x={210} y={600} width={660} height={780} rx={12} fill={K.sheet} {...S} /><rect x={236} y={626} width={608} height={728} fill="none" stroke={K.blue} strokeWidth={4} />
      <g transform="translate(540 1010) scale(0.86)"><Trooper tache coat={COATS[j]} look={j % 2 ? 0.7 : -0.7} /></g>
      <Txt x={790} y={700} size={48} c={K.blue}>{String(j + 1)}</Txt>
    </g>
  );
  return (
    <g>
      {[3, 2, 1].map((s) => <rect key={s} x={210 - s * 7} y={600 + s * 8} width={660} height={780} rx={12} fill={K.steel} {...S} strokeWidth={4} />)}
      {i < n - 1 && page(i + 1)}
      <g transform={`translate(870 0) scale(${Math.max(0.001, 1 - easeIn(clamp01(fl * 1.15)))} 1) skewY(${fl * -7}) translate(-870 0)`}>{page(i)}</g>
      {Array.from({length: 9}, (_, j) => <path key={j} d={`M${864} ${650 + j * 84} h34`} {...S} strokeWidth={12} />)}
      <g transform={`translate(540 520) scale(${1 + 0.06 * band(t, at('years', 0.72), at('years', 0.76)) * (1 - band(t, at('years', 0.8), at('years', 0.9)))})`}><rect x={-190} y={-78} width={380} height={140} rx={18} fill={k >= 1 ? K.red : K.line} /><text y={38} textAnchor="middle" fontFamily={TECH} fontWeight={800} fontSize={112} fill={K.sheet}>{year}</text></g>
      <path d={`M130 1392 H${lerp(130, 950, k)}`} stroke={K.red} strokeWidth={14} strokeLinecap="round" />
    </g>
  );
};

const Abolished: P = ({t}) => {
  const off = at('abolished', 0.56), u = Math.max(0, t - off), wob = band(t, off - 0.6, off) * (u > 0 ? 0 : 1), sw = snap(t, at('abolished', 0.8));
  const land = 0.62, y = u < land ? 1250 * u * u : 480 - Math.abs(Math.sin((u - land) * 7)) * 90 * Math.exp(-(u - land) * 4), d = snap(t, at('abolished', 0.05));
  return (
    <g>
      <g transform="translate(540 790) scale(1.35)"><Face brow={0.4} lookY={u > 0 ? 1 : 0.6} mouth={band(t, off + 0.6, off + 0.9)} /></g>
      <g transform={`translate(${540 - Math.min(u, 0.8) * 190} ${895 + y}) rotate(${wob * Math.sin(t * 40) * 6 + Math.min(u, 1.6) * -11}) scale(1.35)`}><Tache /></g>
      {u > 0 && u < 0.5 && [-1, 1].map((s) => <path key={s} d={`M${540 + s * 170} 860 l${s * 50} -34 M${540 + s * 190} 900 h${s * 60}`} stroke={K.red} strokeWidth={10} strokeLinecap="round" />)}
      <g transform={`translate(250 520) scale(${d}) rotate(-4)`}><rect x={-160} y={-84} width={320} height={190} rx={14} fill={K.sheet} {...S} /><path d="M-160 -84 H160 V-30 H-160Z" fill={K.red} {...S} /><Txt x={0} y={-42} size={42} c={K.sheet}>أكتوبر 1916</Txt><Txt x={0} y={80} size={112}>8</Txt></g>
      <g transform="translate(810 1230)">
        <rect x={-92} y={-48} width={184} height={96} rx={48} fill={sw > 0.5 ? K.blue : K.red} {...S} /><circle cx={lerp(44, -44, sw)} r={36} fill={K.sheet} {...S} /><Txt x={0} y={122} size={60} c={sw > 0.5 ? K.line : K.red}>{sw > 0.5 ? 'اختياري' : 'إلزامي'}</Txt>
      </g>
    </g>
  );
};

const Macready: P = ({t}) => {
  const m = at('macready', 0.62), s = prog(t, at('macready', 0.06), at('macready', 0.24), easeInOut);
  if (t < m) {
    const no = snap(t, at('macready', 0.5));
    return (
      <g>
        <g transform="translate(540 760) scale(1.12)"><Face cap tache={1} hair="#7B6A5C" brow={no * 0.8} lookY={no} look={0} /><path d="M-62 236 L-230 300 V420 H230 V300 L62 236 L0 290Z" fill={K.khaki} {...S} />{[-1, 1].map((q) => <path key={q} d={`M${q * 60} 250 L${q * 120} 292 L${q * 96} 372 L${q * 44} 300Z`} fill={K.red} {...S} />)}</g>
        <g transform="rotate(-3 540 1240)"><rect x={180} y={1110} width={720} height={290} rx={10} fill={K.sheet} {...S} />{[0, 1].map((i) => <path key={i} d={`M250 ${1170 + i * 44} H${830 - i * 90}`} stroke={K.blue} strokeWidth={12} strokeLinecap="round" />)}
          <path d="M300 1340 q40 -90 70 -20 q20 40 60 -30 q30 -40 40 20 q30 40 70 -20 q60 -40 120 10" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - s} fill="none" {...S} strokeWidth={9} /></g>
        {s < 1 && <g transform={`translate(${lerp(300, 660, s)} ${1318 + Math.sin(s * 20) * 24}) rotate(28)`}><path d="M0 0 L-14 -40 V-240 H14 V-40Z" fill={K.red} {...S} /></g>}
        {no > 0 && <g transform={`translate(810 610) scale(${no})`}><path d="M-150 -110 H150 V70 H-30 L-90 130 L-80 70 H-150Z" fill={K.sheet} {...S} /><g transform="translate(0 -18) scale(0.72)"><Tache c="#7B6A5C" /></g><g transform="translate(0 -20)"><Ban r={78} /></g></g>}
      </g>
    );
  }
  const cut = at('macready', 0.86), u = Math.max(0, t - cut), rise = prog(t, m, m + 0.5, easeOut);
  return (
    <g>
      <path d="M60 420 H1020 V1420 H60Z" fill={K.line} /><circle cx={230} cy={570} r={66} fill="#F2E3A8" /><circle cx={262} cy={552} r={58} fill={K.line} />
      {Array.from({length: 16}, (_, i) => <circle key={i} cx={90 + rand(i) * 900} cy={450 + rand(i + 30) * 250} r={4 + rand(i + 9) * 4} fill={K.page} />)}
      <path d="M60 1300 H1020 V1420 H60Z" fill={K.steel} {...S} />
      <g transform={`translate(540 ${(1 - rise) * 260})`} stroke={K.sheet}>
        <path d="M-150 1350 H150 V1310 H-150Z M-32 1310 V1200 H32 V1310Z" fill={K.steel} {...S} stroke={K.sheet} /><path d="M-220 1200 H220 V1130 H-220Z" fill={K.red} {...S} stroke={K.sheet} /><path d="M-170 1130 V730 Q-170 690 -120 690 H120 Q170 690 170 730 V1130Z" fill={K.red} {...S} stroke={K.sheet} />
        {[-1, 1].map((q) => <path key={q} d={`M${q * 170} 1020 H${q * 250} V1060 H${q * 214} V1130 H${q * 170}Z`} fill={K.steel} {...S} stroke={K.sheet} />)}
        <g transform="translate(0 800) scale(0.92)"><Face hair="#7B6A5C" tache={0} mouth={u > 0 ? 1 : 0} blink={u > 0.4} foam={0} /><path d="M-70 224 L-260 420 H260 L70 224 Q0 262 -70 224Z" fill={K.sheet} {...S} /></g>
        <g transform={`translate(0 ${872 + 1100 * u * u}) rotate(${u * 60}) scale(0.92)`}><Tache c="#7B6A5C" /></g>
      </g>
      <g transform={`translate(${lerp(40, 330, prog(t, cut - 0.5, cut, easeInOut)) - Math.min(1, u * 2) * 200} 930) rotate(-10) scale(-0.7 0.7)`}><Razor open={104} /></g>
      <g transform="translate(880 700)">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-40 ${-130 + i * 60 + ((t * 60) % 60) - 60} l80 -44 v30 l-80 44Z`} fill={i % 2 ? K.red : K.blue} clipPath="url(#pole)" />)}<clipPath id="pole"><rect x={-40} y={-140} width={80} height={250} /></clipPath><rect x={-40} y={-140} width={80} height={250} fill="none" stroke={K.sheet} strokeWidth={8} /><path d="M-54 -140 H54 M-54 110 H54" stroke={K.sheet} strokeWidth={22} strokeLinecap="round" /></g>
    </g>
  );
};

const Mp: React.FC<{i: number; up: number; dir: number}> = ({i, up, dir}) => (
  <g transform={`translate(0 ${-up * 26})`}>
    <path d="M-44 80 Q-44 6 0 0 Q44 6 44 80Z" fill={i % 3 ? K.line : '#52607A'} {...S} strokeWidth={5} /><path d="M-12 4 L0 40 L12 4Z" fill={K.sheet} /><path d="M-4 8 L0 38 L4 8Z" fill={K.red} />
    <circle cy={-32} r={30} fill={K.skin} {...S} strokeWidth={5} /><path d="M-31 -36 Q-28 -68 0 -66 Q28 -68 31 -36 Q0 -54 -31 -36Z" fill={['#5A3A25', '#9A9A96', '#33302E'][i % 3]} {...S} strokeWidth={4} />
    <circle cx={dir * 10 - 8} cy={-30} r={4} fill={K.line} /><circle cx={dir * 10 + 8} cy={-30} r={4} fill={K.line} />{up > 0.4 ? <ellipse cx={dir * 8} cy={-14} rx={8} ry={7} fill={K.line} /> : <path d={`M${dir * 8 - 7} -14 h14`} stroke={K.line} strokeWidth={4} />}
    {up > 0.4 && <path d={`M${dir * 34} 30 L${dir * 74} -14`} {...S} strokeWidth={12} />}
  </g>
);
const Parliament: P = ({t}) => {
  const no = snap(t, at('parliament', 0.02)), big = snap(t, at('parliament', 0.8)), talk = band(t, at('parliament', 0.34), at('parliament', 0.4)), d = snap(t, at('parliament', 0.2));
  return (
    <g>
      {[0, 1, 2, 3].map((r) => [-1, 1].map((s) => (
        <g key={`${r}${s}`}>
          {Array.from({length: 4 - (r > 1 ? 1 : 0)}, (_, i) => { const n = r * 7 + i * 3 + (s > 0 ? 40 : 0), x = 540 + s * (460 - i * 108 + (r > 1 ? -10 : 0)) , y = 730 + r * 176; return <g key={i} transform={`translate(${x} ${y + (1 - snap(t, L.parliament.start + r * 0.1 + i * 0.05)) * 200}) scale(0.92)`}><Mp i={n} dir={-s} up={talk * clamp01(Math.sin(t * 5 + n * 1.9) * 2 - 0.9)} /></g>; })}
          <path d={`M${540 + s * 500} ${800 + r * 176} H${540 + s * (r > 1 ? 170 : 90)} v44 H${540 + s * 500}Z`} fill="#3F6B4F" {...S} strokeWidth={5} />
        </g>
      )))}
      <g transform={`translate(540 ${1020 - big * 120}) scale(${lerp(0.4, 2.1, big)}) rotate(${Math.sin(t * 5) * 3 * big})`} opacity={clamp01(big * 3)}><path d={'M0 0'} /><g stroke={K.sheet}><Tache /></g></g>
      {big < 0.5 && <g transform="translate(540 1080)"><path d="M-70 300 V60 H70 V300Z" fill={K.hair} {...S} /><path d="M-90 60 H90 V24 H-90Z" fill={K.dark} {...S} /></g>}
      {no > 0 && big < 0.3 && <g transform={`translate(540 540) scale(${d * (1 - big)})`}><rect x={-150} y={-70} width={300} height={130} rx={16} fill={K.line} /><Txt x={0} y={30} size={92} c={K.sheet}>1936</Txt></g>}
    </g>
  );
};

const Free: P = ({t}) => {
  const m = at('free', 0.52);
  if (t < m) {
    const p = Math.sin(t * 9) * 9, no = snap(t, at('free', 0.2)), x = prog(t, at('free', 0.36), at('free', 0.42));
    return (
      <g>
        <path d="M60 1190 H1020" {...S} />
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${((i * 230 + (t - L.free.start) * 130) % 920) + 80} ${640 + Math.abs(p) * (i % 2 ? 1 : 0.6)}) scale(0.44)`}><Trooper tache={i % 2 === 0} look={0.9} /></g>)}
        <path d="M60 812 H1020" stroke={K.blue} strokeWidth={6} strokeDasharray="30 18" />
        <g transform="translate(540 1080) scale(0.74)"><Trooper tache look={0} /></g>
        {no > 0 && <g transform={`translate(800 960) scale(${no})`}><path d="M-110 -76 H130 V60 H-60 L-120 110 L-106 40Z" fill={K.sheet} {...S} /><Txt x={10} y={26} size={96} c={K.red}>لا</Txt></g>}
        <g transform={`translate(230 1130)`} opacity={clamp01(x * 3)}><rect x={-150} y={-150} width={300} height={270} rx={16} fill={K.sheet} {...S} /><g transform="translate(0 -70) scale(0.72)"><Tache /></g><Txt x={0} y={40} size={46}>ليس السبب</Txt><g transform="translate(0 -66)"><path d={`M-120 0 H${lerp(-120, 120, x)}`} stroke={K.red} strokeWidth={14} strokeLinecap="round" /></g><g transform="translate(0 86)"><Txt x={0} y={14} size={36} c={K.red}>Not the reason</Txt></g></g>
      </g>
    );
  }
  const a = snap(t, at('free', 0.72)), b = snap(t, at('free', 0.79));
  return (
    <g>
      <path d="M540 470 V1360" stroke={K.blue} strokeWidth={6} strokeDasharray="26 16" />
      {([[300, a, 0, 'يحلق'], [780, b, 1, 'يربّي']] as const).map(([x, k, m1, w]) => (
        <g key={w}><g transform={`translate(${x} ${840 - k * 14}) scale(1.05)`}><Face tache={m1 * k} mouth={k} look={x < 540 ? 0.8 : -0.8} foam={!m1 && k < 0.4 ? 1 : 0} /></g><g transform={`translate(${x} 1210) scale(${k})`}><rect x={-170} y={-64} width={340} height={124} rx={18} fill={K.line} /><Txt x={36} y={24} size={70} c={K.sheet}>{w}</Txt><g transform="translate(-112 0)"><Check k={k} c="#E8C75A" s={0.8} /></g></g></g>
      ))}
    </g>
  );
};

const Ask: P = ({t}) => {
  const ya = snap(t, at('ask', 0.5)), no = snap(t, at('ask', 0.6)), f = Math.sin(t * 2.2);
  return (
    <g>
      <g transform="translate(540 800) scale(1.42)"><Face look={f} lookY={0.7} /></g>
      <g transform="translate(540 911) scale(1.42)" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 4))}><path d="M0 -10 Q-30 -40 -74 -22 Q-118 -2 -150 -34 Q-158 24 -104 36 Q-40 46 0 16 Q40 46 104 36 Q158 24 150 -34 Q118 -2 74 -22 Q30 -40 0 -10Z" fill="none" stroke={K.red} strokeWidth={7} strokeDasharray="18 12" /></g>
      <g transform={`translate(${908 + f * 14} ${640 + Math.cos(t * 2.2) * 40}) rotate(${f * 12}) scale(0.62)`}><Tache /></g>
      {([[760, ya, 'ملتزم'], [320, no, 'هحلق']] as const).map(([x, k, w]) => <g key={w} transform={`translate(${x} 1300) scale(${k})`}><rect x={-190} y={-70} width={380} height={140} rx={20} fill={K.sheet} {...S} /><Txt x={-36} y={26} size={76}>{w}</Txt><rect x={92} y={-34} width={68} height={68} rx={10} fill={K.page} {...S} /></g>)}
    </g>
  );
};

type T = [string, string, string, number, number, number?];
const TITLES: T[] = [
  ['hook', 'الشارب الإلزامي', 'The Compulsory Moustache', -1, 1.04, 116],
  ['regs', 'لوائح الجيش', 'Army Regulations', 0.03, 1, 126],
  ['kit', 'الخطوة 4: الشارب', 'Step 4', 0.03, 1, 104],
  ['stop', 'قف هنا', 'Stop Here', 0.03, 1, 140],
  ['years', '56 عامًا', '56 Years', 0.05, 1, 140],
  ['abolished', 'أُلغي عام 1916', 'Abolished', 0.04, 1, 120],
  ['macready', 'الجنرال ماكريدي', 'General Macready', 0.03, 1, 112],
  ['parliament', 'البرلمان، مارس 1936', 'Parliament', 0.04, 1, 96],
  ['free', 'الجندي حر', 'His Choice', 0.03, 1, 132],
  ['ask', 'هل ستلتزم؟', 'Would You Obey?', 0.05, 3, 132],
];
const SCENES: [string, P][] = [['hook', Hook], ['regs', Regs], ['kit', Kit], ['stop', Stop], ['years', Years], ['abolished', Abolished], ['macready', Macready], ['parliament', Parliament], ['free', Free], ['ask', Ask]];

export const StepFour: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts('800 80px Alexandria');
  const starts = SCENES.map(([id], i) => (i === 0 ? -1 : i === 1 ? tl.ident.start + 0.6 : L[id].start - 0.16));
  const cur = starts.reduce((k, s, i) => (t >= s ? i : k), 0);
  return (
    <AbsoluteFill style={{background: K.page}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        <defs><pattern id="grid" width={48} height={48} patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke={K.blue} strokeWidth={2} opacity={0.32} /></pattern><clipPath id="sheet"><rect x={40} y={412} width={1000} height={1010} rx={22} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#grid)" />
        <rect x={52} y={426} width={1000} height={1010} rx={22} fill={K.line} opacity={0.16} />
        <g clipPath="url(#sheet)">
          {SCENES.map(([id, Sc], i) => {
            // pages push rightwards, the way an Arabic catalogue turns
            const inn = i < 2 ? 1 : prog(t, starts[i], starts[i] + 0.34, easeOut), out = i < SCENES.length - 1 && i > 0 ? prog(t, starts[i + 1], starts[i + 1] + 0.34, easeOut) : 0;
            if (i > cur || i < cur - 1 || out >= 1 || (i === 0 && cur > 0)) return null;
            return <g key={id} transform={`translate(${(inn - 1) * 1010 + out * 1010} 0)`}><rect x={40} y={412} width={1000} height={1010} fill={K.sheet} /><Sc t={t} /><path d="M40 412 V1422" stroke={K.line} strokeWidth={6} /></g>;
          })}
        </g>
        <rect x={40} y={412} width={1000} height={1010} rx={22} fill="none" stroke={K.line} strokeWidth={8} />
      </svg>
      {TITLES.map(([id, ar, en, a, b, size]) => <Title key={id} t={t} a={at(id, a)} b={at(id, b)} ar={ar} en={en} y={112} size={size} color={K.line} shade="none" enColor={K.red} font={TECH} weight={800} gap={46} />)}
      <Captions t={t} lines={tl.lines} y={1470} plate={K.line} ink={K.sheet} hot="#F5CF5B" />
      {t > L.ask.end + 0.3 && <div style={{position: 'absolute', left: 0, right: 0, top: 1462, textAlign: 'center', fontFamily: TECH, fontWeight: 800, color: K.line, fontSize: 80, lineHeight: 1.3, opacity: prog(t, L.ask.end + 0.3, L.ask.end + 0.7)}}>زمن الطربوش<div style={{fontFamily: SF.display, fontWeight: 400, fontSize: 46, color: K.red}}>@mishirytv</div></div>}
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={f} opacity={0.1} />
    </AbsoluteFill>
  );
};
