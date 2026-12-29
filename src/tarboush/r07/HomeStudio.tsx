import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import tl from '../../../tarboush/r07.json';
import {band, clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, Ident, SeasonGrain, SF, Title, useSeasonFonts, lineAt} from '../kit';
import {CineCam, Clapper, Curtain, Holes, K, KUFI, Mega, Minaret, Palm, Pose, Puppet, Rod, Stars, Word} from './art';
import '@fontsource/reem-kufi/arabic-700.css';
import '@fontsource/reem-kufi/latin-700.css';

export const R07 = tl;
const FPS = tl.fps, W = 1080, H = 1920, GROUND = 1392;
const L = Object.fromEntries(tl.lines.map((l) => [l.id, l])) as Record<string, (typeof tl.lines)[number]>;
const at = (id: string, k: number) => lineAt(L[id], k);
const pop = (t: number, a: number) => sp(t * FPS, a, {damping: 12, stiffness: 190, mass: 0.7}, FPS);
/** Hand-held wobble: nothing on a rod is ever quite still. */
const wob = (t: number, s: number, a = 1) => Math.sin(t * 2.1 + s * 2) * a + Math.sin(t * 3.7 + s) * a * 0.4;
/** Poses held, then flicked to the next one. */
const pose = (t: number, keys: [number, Pose][]): Pose => {
  let out = keys[0][1];
  for (const [a, p] of keys) { const k = prog(t, a, a + 0.28, easeInOut); out = out.map((v, i) => lerp(v, p[i], k)) as Pose; }
  return out.map((v, i) => v + wob(t, i, 2.4)) as Pose;
};
type P = React.FC<{t: number}>;
/** Puppets come to the cloth out of the lamp's depth: large and soft first, then sharp. */
const Enter: React.FC<{t: number; a: number; from?: [number, number]; x: number; y: number; s?: number; flip?: boolean; r?: number; children: React.ReactNode}> = ({t, a, from = [0, 700], x, y, s = 1, flip, r = 0, children}) => {
  const k = prog(t, a, a + 0.6, easeOut), blur = (1 - k) * 16;
  if (t < a) return null;
  return <g transform={`translate(${x + from[0] * (1 - k)} ${y + from[1] * (1 - k)}) rotate(${r + (1 - k) * 8}) scale(${s * (1 + (1 - k) * 0.25) * (flip ? -1 : 1)} ${s * (1 + (1 - k) * 0.25)})`} style={blur > 0.4 ? {filter: `blur(${blur}px)`} : undefined} opacity={lerp(0.5, 1, k)}>{children}</g>;
};
const Ground: React.FC<{c?: string}> = ({c = K.leather}) => <g><path d={`M0 ${GROUND} H1080 V1430 H0Z`} fill={c} /><Holes a={[30, GROUND + 19]} b={[1050, GROUND + 19]} n={26} r={8} c={K.gold} /></g>;

const Villa: React.FC<{lit?: boolean}> = ({lit = true}) => {
  const w = lit ? K.light : K.dim;
  return (
    <g><path d="M0 0 V-560 H-20 V-600 H-330 V-560 H-350 V0Z" fill={K.leather} /><path d="M-330 -600 L-330 -640 H-20 V-600Z M-250 -640 V-700 H-180 V-640Z" fill={K.leather} />
      {[-480, -240].map((y) => [-270, -140].map((x) => <g key={`${x}${y}`}><path d={`M${x - 36} ${y + 130} V${y} Q${x - 36} ${y - 40} ${x} ${y - 46} Q${x + 36} ${y - 40} ${x + 36} ${y} V${y + 130}Z`} fill={w} /><path d={`M${x} ${y - 46} V${y + 130} M${x - 36} ${y + 40} H${x + 36}`} stroke={K.leather} strokeWidth={7} /></g>))}
      <Holes a={[-320, -575]} b={[-50, -575]} n={9} r={10} c={K.gold} /><Holes a={[-320, -60]} b={[-60, -60]} n={9} r={12} c={K.teal} /></g>
  );
};
const Home: P = ({t}) => {
  const o = prog(t, at('home', 0.18), at('home', 0.4), easeInOut), c = prog(t, at('home', 0.26), at('home', 0.46), easeOut), beam = prog(t, at('home', 0.52), at('home', 0.62), easeOut);
  return (
    <g>
      <Palm x={90} y={GROUND} s={1.5} sway={wob(t, 1, 1.2)} /><Palm x={1000} y={GROUND} s={1.2} sway={wob(t, 3, 1.2)} />
      <g transform={`translate(540 ${GROUND - 420 + (1 - c) * 560})`} opacity={clamp01(c * 3)}>
        {beam > 0 && <path d={`M-150 -8 L${-150 - 620 * beam} ${-8 - 330 * beam} V${-8 + 330 * beam}Z`} fill="#FFF3C8" opacity={(0.6 + Math.sin(t * 40) * 0.08) * (t > at('home', 0.9) ? Math.max(0, Math.sin(t * 34)) * (1 - prog(t, at('home', 0.9), L.home.end)) : 1)} />}
        <CineCam t={t} />
      </g>
      {[-1, 1].map((s) => <g key={s} transform={`translate(${540 + s * o * 215} ${GROUND + wob(t, s, 3)}) rotate(${s * o * 7}) scale(${s * -1} 1)`}><Villa /></g>)}
      <Ground />
    </g>
  );
};

const Fame: P = ({t}) => {
  const turn = at('fame', 0.62), k = prog(t, turn, turn + 0.9, easeInOut), sx = Math.cos(k * Math.PI * 2), b = k > 0.5, card = pop(t, at('fame', 0.08));
  const waves = (y: number, d: number, c: string, i: number) => <path key={i} d={`M-100 1600 V${y} ${Array.from({length: 13}, (_, j) => `q50 ${-46} 100 0`).join(' ')} V1600Z`} transform={`translate(${Math.sin(t * 1.3 + i) * 34 * d} ${Math.sin(t * 2 + i) * 6})`} fill={c} />;
  return (
    <g>
      <g transform="translate(820 1180) scale(0.72)" opacity={0.85}><path d="M-250 100 V-60 H-200 V-110 H-90 V-260 H90 V-110 H200 V-60 H250 V100Z" fill={K.dim} />{[-60, -20, 20, 60].map((x) => <path key={x} d={`M${x - 11} -260 V-284 H${x + 11} V-260Z`} fill={K.dim} />)}<Holes a={[-210, -20]} b={[210, -20]} n={8} r={14} /><Holes a={[-50, -190]} b={[50, -190]} n={3} r={16} /></g>
      {waves(1210, 1, K.teal, 0)}{waves(1290, -1, K.leather, 1)}
      <Enter t={t} a={L.fame.start} x={330} y={650} s={1.28} r={wob(t, 2, 0.8)}><g transform={`scale(${Math.abs(sx) < 0.06 ? 0.06 : sx} 1)`}><Puppet lady tint={b ? K.ruby : K.dim} pose={pose(t, [[0, [30, 40, -20, -20]], [at('fame', 0.3), [60, 60, -14, -30]], [turn, [140, 20, -140, -20]], [turn + 1.2, [120, 36, -40, -60]]])} /></g></Enter>
      <g transform={`translate(790 690) scale(${card}) rotate(${wob(t, 4, 1.4)})`}><Rod x={0} y={100} /><g transform={`scale(${Math.max(0.05, Math.abs(Math.cos(k * Math.PI)))} 1)`}><rect x={-230} y={-120} width={460} height={240} rx={26} fill={b ? K.ruby : K.leather} /><rect x={-212} y={-102} width={424} height={204} rx={18} fill="none" stroke={K.light} strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" />
        {b ? <Word x={0} y={30} size={104} c={K.light}>عزيزة أمير</Word> : <><Word x={0} y={-8} size={76} c={K.light}>مفيدة</Word><Word x={0} y={76} size={64} c={K.light}>محمد غنيم</Word></>}</g></g>
      {b && <Stars n={16} y={470} h={600} />}
      <Ground />
    </g>
  );
};

const Producer: P = ({t}) => {
  const b = at('producer', 0.76), a = at('producer', 0.5), spot = prog(t, b, b + 0.4, easeOut);
  return (
    <g>
      <g opacity={0.5} transform={`translate(540 ${GROUND}) scale(0.98 1.08)`}><g transform="scale(-1 1)"><Villa /></g><Villa /></g>
      {spot > 0 && <path d={`M800 420 L${800 - 250 * spot} ${GROUND} H${800 + 250 * spot}Z`} fill="#FFF3C8" opacity={0.72} />}
      <Enter t={t} a={L.producer.start + 0.1} from={[-500, 60]} x={lerp(540, 262, prog(t, a, a + 0.6))} y={790} s={1.08} flip r={wob(t, 1, 0.8)}><Puppet lady tint={K.teal} pose={pose(t, [[0, [40, 60, -20, -20]], [a, [78, 44, -30, -40]]])} prop={t > a ? <g transform="rotate(-110) scale(0.62)"><rect x={-70} y={-30} width={140} height={190} rx={10} fill={K.gold} /><path d="M-40 20 H40 M-40 60 H40 M-40 100 H10" stroke={K.leather} strokeWidth={10} /></g> : undefined} /></Enter>
      <Enter t={t} a={b - 0.25} from={[500, 60]} x={800} y={790} s={1.08} r={wob(t, 5, 0.8)}><Puppet lady pose={pose(t, [[0, [60, 50, -60, -40]], [b, [138, 24, -138, -24]]])} /></Enter>
      {[[262, a + 0.2, 'المنتجة', K.teal], [800, b + 0.15, 'البطلة', K.ruby]].map(([x, s, w, c]) => { const k = pop(t, s as number); return <g key={w as string} transform={`translate(${x} 560) scale(${k})`}><rect x={-165} y={-68} width={330} height={124} rx={62} fill={c as string} /><Word x={0} y={26} size={78} c={K.light}>{w}</Word></g>; })}
      <Ground />
    </g>
  );
};

const HEART = 'M0 60 C-100 -10 -64 -84 0 -34 C64 -84 100 -10 0 60Z';
const Silent: P = ({t}) => {
  const s = L.silent.start, beats: [number, Pose, number][] = [[s, [20, 20, -20, -20], 0], [at('silent', 0.3), [60, 96, -50, -96], 0], [at('silent', 0.46), [150, 10, -150, -10], -10], [at('silent', 0.62), [100, -70, -30, -120], 8], [at('silent', 0.78), [52, 60, -160, -40], -6]];
  const cur = beats.filter(([a]) => t >= a).length - 1, nod = beats.reduce((n, [a, , q]) => lerp(n, q, prog(t, a, a + 0.28)), 0);
  const sign = [null, <path key="h" d={HEART} fill={K.ruby} transform="scale(1.9)" />, <Word key="e" x={0} y={92} size={270} c={K.leather}>!</Word>, <g key="b" transform="scale(1.9)"><path d={HEART} fill={K.leather} /><path d="M0 -40 L-14 -8 L12 8 L-6 36 L0 60" stroke={K.light} strokeWidth={8} fill="none" /></g>, <Word key="q" x={0} y={92} size={250} c={K.teal}>؟</Word>][Math.max(0, cur)];
  return (
    <g>
      <Enter t={t} a={s} x={440} y={700} s={1.5} r={wob(t, 2, 0.7)}><Puppet lady nod={nod + wob(t, 1, 1)} pose={pose(t, beats.map(([a, p]) => [a, p]))} /></Enter>
      {cur > 0 && <g transform={`translate(845 700) scale(${pop(t, beats[cur][0])}) rotate(${wob(t, cur, 2)})`}>{sign}</g>}
      <Ground />
    </g>
  );
};

const Retry: P = ({t}) => {
  const bad = at('retry', 0.02), shut = prog(t, at('retry', 0.28), at('retry', 0.42), easeInOut), open = prog(t, at('retry', 0.54), at('retry', 0.66), easeInOut), second = t > at('retry', 0.48);
  const clap = at('retry', 0.76), op = t < clap ? lerp(0, 34, prog(t, clap - 0.7, clap - 0.12)) : 34 * (1 - prog(t, clap, clap + 0.07));
  return (
    <g>
      {!second ? (
        <g>
          <rect x={470} y={560} width={440} height={330} fill="#FFF3C8" /><path d="M450 540 H930 V910 H450Z M474 564 V886 H906 V564Z" fillRule="evenodd" fill={K.leather} />
          {t > bad ? <g transform={`translate(690 725) scale(${pop(t, bad)})`}><path d="M-100 -90 L100 90 M100 -90 L-100 90" stroke={K.ruby} strokeWidth={34} strokeLinecap="round" /></g> : <Word x={690} y={775} size={150}>1</Word>}
          <Enter t={t} a={L.retry.start} x={250} y={830} s={1} flip r={wob(t, 1, 0.6)}><Puppet lady nod={t > bad ? -16 * band(t, bad, bad + 0.4) : 0} pose={pose(t, [[0, [96, 20, -20, -20]], [bad, [18, 10, -14, -8]]])} /></Enter>
          {t > bad && <g transform={`translate(${620 + (t - bad) * 260} 1330) rotate(${(t - bad) * 230})`}><circle r={62} fill={K.leather} />{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.257) * 36} cy={Math.sin(j * 1.257) * 36} r={13} fill={K.light} />)}</g>}
        </g>
      ) : (
        <g>
          <Enter t={t} a={at('retry', 0.48)} from={[0, 0]} x={330} y={740} s={1.24} flip r={wob(t, 1, 0.7)}><Puppet lady pose={pose(t, [[0, [120, 30, -40, -40]], [clap, [92, 10, -130, -30]]])} /></Enter>
          <g transform={`translate(775 ${800 + wob(t, 3, 5)}) scale(1.36)`}><Clapper n="2" open={op} /></g>
          {t > clap && [0, 1, 2, 3, 4, 5].map((i) => { const q = prog(t, clap, clap + 0.45, easeOut), g = -2.6 + i * 0.42; return <path key={i} d={`M${775 + Math.cos(g) * (240 + 60 * q)} ${700 + Math.sin(g) * (170 + 60 * q)}L${775 + Math.cos(g) * (270 + 130 * q)} ${700 + Math.sin(g) * (200 + 130 * q)}`} stroke={K.ruby} strokeWidth={12} strokeLinecap="round" opacity={1 - q * 0.9} />; })}
        </g>
      )}
      <Ground />
      {shut > 0 && open < 1 && <Curtain k={shut - open} t={t} />}
    </g>
  );
};

const Directors: P = ({t}) => {
  const tags = [0.05, 0.18, 0.3], pass = at('directors', 0.84), k = prog(t, pass - 0.2, pass + 0.3, easeInOut), a = at('directors', 0.55);
  const names: [number, number, string, string][] = [[790, at('directors', 0.7), 'وداد عرفي', K.ruby], [290, at('directors', 0.86), 'ستيفان روستي', K.teal]];
  return (
    <g>
      {t < a && tags.map((q, i) => { const p = pop(t, at('directors', q)), gone = prog(t, a - 0.3, a, easeIn); return <g key={q} transform={`translate(540 ${640 + i * 250 - gone * 900}) scale(${p}) rotate(${wob(t, i, 1.6)})`}><Rod x={0} y={60} /><rect x={-330} y={-92} width={660} height={184} rx={24} fill={[K.leather, K.teal, K.ruby][i]} /><Holes a={[-300, -70]} b={[300, -70]} n={16} r={6} /><Holes a={[-300, 70]} b={[300, 70]} n={16} r={6} /><Word x={0} y={34} size={104} c={K.light}>{['نهاية جديدة', 'مخرج جديد', 'اسم جديد'][i]}</Word></g>; })}
      {t >= a - 0.1 && <g>
        <Enter t={t} a={a} from={[600, 0]} x={790} y={800} s={1.06} r={wob(t, 2, 0.7)}><Puppet hat="tarboosh" tint={K.gold} pose={pose(t, [[0, [98, 0, -20, -20]], [pass, [84, 6, -20, -20]], [pass + 0.6, [30, 40, -30, -30]]])} prop={k < 0.5 ? <g transform="rotate(-100) scale(0.9)"><Mega /></g> : undefined} /></Enter>
        <Enter t={t} a={a + 0.15} from={[-600, 0]} x={290} y={800} s={1.06} flip r={wob(t, 4, 0.7)}><Puppet hat="cap" tint={K.teal} pose={pose(t, [[0, [30, 30, -20, -20]], [pass - 0.4, [84, 6, -20, -20]], [pass + 0.7, [104, 14, -30, -30]]])} prop={k >= 0.5 ? <g transform="rotate(-104) scale(0.9)"><Mega /></g> : undefined} /></Enter>
        {names.map(([x, s, w, c]) => <g key={w} transform={`translate(${x} 520) scale(${pop(t, s)})`}><rect x={-222} y={-62} width={444} height={116} rx={58} fill={c} /><Word x={0} y={22} size={68} c={K.light}>{w}</Word></g>)}
      </g>}
      <Ground />
    </g>
  );
};

const Premiere: P = ({t}) => {
  const m = at('premiere', 0.6), off = prog(t, at('premiere', 0.64), at('premiere', 0.74)), on = prog(t, at('premiere', 0.78), at('premiere', 0.84), easeOut);
  if (t < m) {
    const n = Math.floor(t * 7);
    return (
      <g>
        <g transform={`translate(540 ${GROUND + (1 - prog(t, L.premiere.start, L.premiere.start + 0.6, easeOut)) * 200})`}>
          <path d="M-400 0 V-700 H-320 V-780 H-160 V-850 H160 V-780 H320 V-700 H400 V0Z" fill={K.leather} /><rect x={-350} y={-560} width={700} height={190} rx={14} fill={K.ruby} /><Word x={0} y={-424} size={122} c={K.light}>سينما متروبول</Word>
          {Array.from({length: 34}, (_, i) => { const p = i < 14 ? [-340 + i * 52.3, -584] : i < 28 ? [-340 + (i - 14) * 52.3, -346] : [i % 2 ? 372 : -372, -540 + ((i - 28) >> 1) * 76]; return <circle key={i} cx={p[0]} cy={p[1]} r={12} fill={(i + n) % 3 ? K.gold : K.light} />; })}
          {[-250, 0, 250].map((x) => <path key={x} d={`M${x - 84} 0 V-230 Q${x} -310 ${x + 84} -230 V0Z`} fill={x ? K.teal : K.light} />)}<Holes a={[-120, -800]} b={[120, -800]} n={5} r={18} />
        </g>
        {[-1, 0, 1].map((i) => <g key={i} transform={`translate(${540 + i * 330 + (1 - band(t, L.premiere.start, at('premiere', 0.5))) * i * 300} ${1070 + Math.abs(wob(t, i, 6))}) scale(0.58 0.58)`}><Puppet lady={i === 0} hat={i ? 'tarboosh' : undefined} pose={pose(t, [[0, [20 + Math.sin(t * 6) * 20, 20, -20 - Math.sin(t * 6) * 20, -20]]])} /></g>)}
        <g transform={`translate(860 520) scale(${pop(t, L.premiere.start + 0.3)}) rotate(4)`}><rect x={-150} y={-74} width={300} height={136} rx={16} fill={K.leather} /><Word x={0} y={26} size={76} c={K.light}>16 نوفمبر</Word></g>
        <Ground />
      </g>
    );
  }
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="#140805" opacity={off * 0.86} />
      {on > 0 && <path d={`M540 1500 L150 520 H930Z`} fill="#FFF3C8" opacity={0.13 + Math.sin(t * 46) * 0.03} />}
      <rect x={150} y={500} width={780} height={560} fill="#FFF6D8" opacity={on * (0.94 + Math.sin(t * 46) * 0.05)} />
      {on > 0 && <g opacity={on}><rect x={180} y={530} width={720} height={500} fill="none" stroke={K.leather} strokeWidth={8} /><Word x={540} y={860} size={270}>«ليلى»</Word>{[-1, 1].map((s) => <path key={s} d={`M${540 + s * 300} 590 q${-s * 60} 10 ${-s * 70} -40 M${540 + s * 300} 970 q${-s * 60} -10 ${-s * 70} 40`} stroke={K.leather} strokeWidth={9} fill="none" />)}</g>}
      {[[1185, 1.1, 5, 0], [1335, 1.45, 4, 90]].map(([y, s, n, o], r) => Array.from({length: n + 1}, (_, i) => { const x = o + i * (1080 / n), hat = (i + r * 2) % 4; return <g key={`${r}${i}`} transform={`translate(${x} ${y + wob(t, i + r * 5, 3)}) scale(${s})`} fill={r ? '#100503' : '#24100A'} stroke="#4A2614" strokeWidth={r ? 3 : 0}><path d="M-84 260 Q-84 60 -30 50 H30 Q84 60 84 260Z" /><ellipse cy={6} rx={40} ry={50} />{hat === 0 ? <path d="M-40 -14 L-31 -78 H31 L40 -14Z" fill={K.ruby} opacity={0.75} /> : hat === 1 ? <path d="M-50 40 Q-62 -60 0 -62 Q62 -60 50 40Z" /> : null}</g>; }))}
    </g>
  );
};

const Days: P = ({t}) => {
  const n = Math.round(41 * prog(t, L.days.start + 0.2, at('days', 0.34), easeInOut)), ny = prog(t, at('days', 0.4), at('days', 0.58), easeOut), blocks = [[610, 420, 90], [700, 620, 110], [815, 520, 84], [900, 740, 100], [1000, 460, 100]];
  return (
    <g>
      <g transform={`translate(0 ${(1 - prog(t, L.days.start, L.days.start + 0.5, easeOut)) * 500})`}><Minaret x={110} y={GROUND} s={1.02} /><Minaret x={420} y={GROUND} s={0.86} /><path d={`M160 ${GROUND} V1200 Q160 1090 265 1050 Q370 1090 370 1200 V${GROUND}Z`} fill={K.dim} /><Holes a={[190, 1250]} b={[340, 1250]} n={5} r={14} /></g>
      <g transform={`translate(0 ${(1 - ny) * 900})`}>{blocks.map(([x, h, w], i) => <g key={x}><path d={`M${x} ${GROUND} V${GROUND - h} H${x + w * 0.2} V${GROUND - h - 40} H${x + w * 0.8} V${GROUND - h} H${x + w} V${GROUND}Z`} fill={i % 2 ? K.leather : K.teal} />{i % 2 === 1 && <path d={`M${x + w / 2 - 5} ${GROUND - h - 40} L${x + w / 2} ${GROUND - h - 130} L${x + w / 2 + 5} ${GROUND - h - 40}Z`} fill={K.leather} />}{Array.from({length: Math.floor(h / 62)}, (_, j) => [0.3, 0.7].map((q) => rand(i * 9 + j * 2 + q) > 0.3 && <rect key={`${j}${q}`} x={x + w * q - 9} y={GROUND - h + 26 + j * 62} width={18} height={28} fill={K.light} />))}</g>)}</g>
      <path d={`M540 470 V${GROUND}`} stroke={K.leather} strokeWidth={8} strokeDasharray="4 20" strokeLinecap="round" />
      {([[815, at('days', 0.62), 'نيويورك', '6 أكتوبر 1927', K.teal], [270, L.days.start + 0.3, 'القاهرة', '16 نوفمبر 1927', K.ruby]] as const).map(([x, s, w, d, c]) => <g key={w} transform={`translate(${x} ${x > 540 ? 560 : 660}) scale(${pop(t, s)})`}><rect x={-215} y={-92} width={430} height={190} rx={24} fill={c} /><Word x={0} y={-6} size={76} c={K.light}>{w}</Word><Word x={0} y={68} size={52} c={K.light}>{d}</Word></g>)}
      <g transform={`translate(540 960) scale(${1 + 0.08 * band(t, at('days', 0.32), at('days', 0.36)) * (1 - band(t, at('days', 0.4), at('days', 0.5)))})`}><circle r={150} fill={K.leather} /><circle r={132} fill="none" stroke={K.gold} strokeWidth={8} strokeDasharray="2 18" strokeLinecap="round" /><Word x={0} y={36} size={150} c={K.light}>{String(n)}</Word><Word x={0} y={98} size={50} c={K.gold}>يومًا</Word></g>
      <Ground />
    </g>
  );
};

const Strip: React.FC<{x: number; y: number; c: string; year: string; kind: string; t: number; art: React.ReactNode}> = ({x, y, c, year, kind, t, art}) => (
  <g transform={`translate(${x} ${y}) rotate(${wob(t, x, 0.8)})`}><rect x={-215} y={-560} width={430} height={1300} fill={K.leather} />
    {Array.from({length: 17}, (_, i) => { const yy = -550 + ((i * 78 + t * 46) % 1300); return [-1, 1].map((s) => <rect key={`${i}${s}`} x={s * 190 - 13} y={yy} width={26} height={36} rx={6} fill={K.light} />); })}
    <rect x={-160} y={-110} width={320} height={380} fill={c} />{art}<rect x={-160} y={-330} width={320} height={190} fill={K.light} /><Word x={0} y={-192} size={132}>{year}</Word><rect x={-160} y={300} width={320} height={130} fill={K.light} /><Word x={0} y={388} size={78}>{kind}</Word></g>
);
const Early: P = ({t}) => {
  const a = prog(t, L.early.start, L.early.start + 0.7, easeOut), b = prog(t, at('early', 0.5), at('early', 0.5) + 0.7, easeOut), doc = pop(t, at('early', 0.84));
  return (
    <g>
      <Strip t={t} x={lerp(1500, lerp(540, 790, b), a)} y={960} c={K.ruby} year="1927" kind="روائي" art={<g transform="translate(6 20) scale(0.62)"><Puppet lady pose={[118, 30, -118, -30]} /></g>} />
      {b > 0 && <Strip t={t} x={lerp(-400, 290, b)} y={960} c={K.teal} year="1923" kind={doc > 0.1 ? 'وثائقي' : 'طويل'} art={<g><circle cx={90} cy={-40} r={36} fill={K.light} /><path d="M-160 270 L-60 40 L40 270Z M20 270 L90 120 L160 270Z" fill={K.leather} /></g>} />}
    </g>
  );
};

const Ask: P = ({t}) => {
  const q = pop(t, at('ask', 0.7));
  return (
    <g>
      <path d={`M1080 470 L250 ${GROUND} H830 Z`} fill="#FFF3C8" opacity={0.4 + Math.sin(t * 40) * 0.05} />
      <g transform={`translate(540 ${GROUND}) scale(1.25)`}>
        <path d="M-150 -170 V-420 Q-150 -490 0 -494 Q150 -490 150 -420 V-170Z" fill={K.ruby} /><path d="M-122 -190 V-410 Q-122 -462 0 -466 Q122 -462 122 -410 V-190Z" fill="none" stroke={K.light} strokeWidth={6} strokeDasharray="3 15" strokeLinecap="round" />
        <path d="M-170 -180 H170 V-116 H-170Z" fill="#7E1814" /><path d="M-206 -250 H-150 V0 H-190 V-220 H-206Z M206 -250 H150 V0 H190 V-220 H206Z M-150 -116 H150 V-96 H-150Z" fill={K.leather} />
      </g>
      <g transform={`translate(${800 + wob(t, 2, 6)} 640) scale(${q}) rotate(${wob(t, 1, 4)})`}><Rod x={0} y={110} /><Word x={0} y={110} size={360} c={K.teal}>؟</Word></g>
      <Ground />
    </g>
  );
};

type T = [string, string, string, number, number, number?];
const TITLES: T[] = [
  ['home', 'بيتٌ صار استوديو', 'Home Studio', -1, 1.02, 124], ['fame', 'عزيزة أمير', 'Aziza Amir', 0.66, 1, 150], ['producer', 'المنتجة والبطلة', 'Producer and Star', 0.03, 1, 128],
  ['silent', 'السينما الصامتة', 'Silent Film', 0.03, 1, 128], ['retry', 'المحاولة الثانية', 'Take Two', 0.54, 1, 132], ['directors', 'مخرجان لفيلم واحد', 'Orfi and Rosti', 0.56, 1, 108],
  ['premiere', '«ليلى»، القاهرة 1927', 'Laila', 0.03, 0.62, 104], ['days', '41 يومًا فقط', '41 Days', 0.03, 1, 136], ['early', 'من أوائل الأفلام الروائية المصرية', 'Early Egyptian Feature Film', 0.03, 1, 70], ['ask', 'فيلمك الأول؟', 'Your First Film?', 0.05, 3, 136],
];
const SCENES: [string, P][] = [['home', Home], ['fame', Fame], ['producer', Producer], ['silent', Silent], ['retry', Retry], ['directors', Directors], ['premiere', Premiere], ['days', Days], ['early', Early], ['ask', Ask]];

export const HomeStudio: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts('700 80px "Reem Kufi"');
  const starts = SCENES.map(([id], i) => (i === 0 ? -1 : i === 1 ? tl.ident.start + 0.6 : L[id].start - 0.1)), cur = starts.reduce((k, s, i) => (t >= s ? i : k), 0), Sc = SCENES[cur][1];
  // the lamp dips for a moment while the puppeteer changes figures
  const dip = Math.max(...starts.slice(1).map((s) => 1 - Math.min(1, Math.abs(t - s) / 0.2)), 0), flick = 0.035 * (rand(Math.floor(f / 2)) - 0.5) + 0.02 * Math.sin(t * 9);
  return (
    <AbsoluteFill style={{background: '#1C0C07'}}>
      <Img src={staticFile('tarboush/cloth.png')} style={{position: 'absolute', width: W, height: H, transform: `scale(${1.02 + 0.004 * Math.sin(t * 1.4)})`}} />
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        <g transform={`translate(${Math.sin(t * 9) * 0.8} 0)`}><Sc t={t} /></g>
        <path d="M0 1428 H1080 V1920 H0Z" fill={K.leather} /><path d="M0 1428 H1080" stroke={K.gold} strokeWidth={7} />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 120} 1700 q60 90 120 0 V1920 h-120Z`} fill={i % 2 ? '#7E1814' : '#5C100E'} />)}<path d={`M0 1700 ${'q60 90 120 0 '.repeat(9)}`} fill="none" stroke={K.gold} strokeWidth={8} />
      </svg>
      <AbsoluteFill style={{background: '#1C0C07', opacity: clamp01(dip * 0.8 + 0.05 + flick)}} />
      {TITLES.map(([id, ar, en, a, b, size]) => <Title key={id} t={t} a={at(id, a)} b={at(id, b)} ar={ar} en={en} y={130} size={size} color={K.leather} shade="none" enColor={K.ruby} font={KUFI} weight={700} gap={26} />)}
      <Captions t={t} lines={tl.lines} y={1476} plate="#FFDF98" ink={K.leather} hot={K.ruby} />
      {t > L.ask.end + 0.3 && <div style={{position: 'absolute', left: 0, right: 0, top: 1450, textAlign: 'center', fontFamily: KUFI, fontWeight: 700, color: K.light, fontSize: 96, lineHeight: 1.35, opacity: prog(t, L.ask.end + 0.3, L.ask.end + 0.7)}}>زمن الطربوش<div style={{fontFamily: SF.display, fontWeight: 400, fontSize: 46, color: K.gold}}>@mishirytv</div></div>}
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={f} opacity={0.22} />
    </AbsoluteFill>
  );
};
