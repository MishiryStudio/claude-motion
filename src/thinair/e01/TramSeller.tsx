import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import tl from '../../../thinair/e01.json';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, SeasonGrain, SF, useSeasonFonts} from '../../tarboush/kit';
import {Ident} from '../kit';
import {Bubble, Cash, Cig, Coin, G, Guy, Head, Note, P, Punch, RK, st, Stamp, Street, T, Ticket, Tram} from './art';
import '@fontsource/rakkas/arabic-400.css';
import '@fontsource/rakkas/latin-400.css';

export const E01 = tl;
const FPS = tl.fps, W = 1080, H = 1920, PITCH = 1345;
const L = tl.lines, SCENE_IDS = [...new Set(L.map((l) => l.scene))];
const S0 = (s: string) => L.find((l) => l.scene === s)!.start;
const S1 = (s: string) => L.filter((l) => l.scene === s).slice(-1)[0].end;
const up = (t: number, a: number) => sp(t * FPS, a, {damping: 11, stiffness: 200, mass: 0.7}, FPS);
/** Mouth: moves only while the given spoken line is running. */
const say = (t: number, i: number) => (t > L[i].start && t < L[i].end ? Math.sin(t * 19) * 0.6 + Math.sin(t * 31) * 0.4 : 0);
const blink = (t: number, s = 0) => clamp01(1 - Math.abs(((t + s) % 2.7) - 0.1) / 0.08);
type S = React.FC<{t: number}>;
const Ground: React.FC<{y?: number; c?: string}> = ({y = 1130, c = P.buff}) => <g><rect x={90} y={y} width={900} height={300} fill={c} {...st} />{[70, 104].map((d) => <path key={d} d={`M90 ${y + d} H990`} {...st} strokeWidth={5} />)}</g>;
const Rays: React.FC<{x?: number; y: number; c: string; t: number}> = ({x = 540, y, c, t}) => <g opacity={0.75}>{Array.from({length: 16}, (_, i) => <path key={i} d="M0 0 L-120 -1300 L120 -1300Z" fill={c} transform={`translate(${x} ${y}) rotate(${i * 22.5 + t * 4})`} />)}</g>;

const Hook: S = ({t}) => {
  const stop = prog(t, -0.6, 1.7, easeOut), x = lerp(690, 540, stop), k = up(t, L[1].start + 0.1), own = up(t, L[1].start + 1.0);
  return (
    <g><rect x={90} y={410} width={900} height={930} fill={P.must} /><Street x={-stop * 60} c="#D9A94A" /><Ground />
      <G x={x} y={1205} s={0.98}><Tram roll={stop * 420} t={t} /></G>
      {k > 0 ? <G x={lerp(400, 330, clamp01(k))} y={1322 - Math.sin(clamp01(k) * Math.PI) * 70} s={0.8}><Guy kind="hef" mood={own > 0.3 ? 'smile' : 'flat'} l={[-150, -230]} r={own > 0 ? [185, -440] : [130, -200]} look={own > 0 ? 1 : 0} blink={blink(t)} /></G>
        : <G x={x - 395} y={1160} s={0.56}><Guy kind="hef" mood="smile" l={[-120, -200]} r={[95, -480]} tilt={-8 + Math.sin(t * 9) * 2} blink={blink(t)} /></G>}
      <Stamp x={690} y={1010} k={own} w={420} size={150}>مِلكي!</Stamp></g>
  );
};
const Cairo: S = ({t}) => {
  const a = L[3].start, b = L[4].start, c = L[5].start, pass = prog(t, a - 1.5, b + 0.1, (x) => x), wk = prog(t, b - 0.1, c - 0.1, (x) => x), sg = up(t, a + 1.35), stand = up(t, c), run = wk > 0 && wk < 1;
  return (
    <g><rect x={90} y={410} width={900} height={930} fill={P.sky} /><circle cx={820} cy={560} r={70} fill={P.must} {...st} /><Street x={-prog(t, S0('cairo'), S1('cairo'), (x) => x) * 160} c="#93B3B9" /><Ground c="#D8CBA8" />
      <G x={lerp(1560, -520, pass)} y={1200} s={0.9}><Tram roll={pass * 2000} t={t} /></G>
      <G x={800} y={1200} k={sg}><path d="M0 0 V-420" {...st} strokeWidth={18} /><rect x={-200} y={-520} width={360} height={118} rx={8} fill="#28508A" {...st} /><rect x={-188} y={-508} width={336} height={94} rx={4} fill="none" stroke={P.white} strokeWidth={4} /><T x={-20} y={-442} size={48} c={P.white}>شارع القصر العيني</T></G>
      {wk > 0 && <G x={lerp(-60, 420, wk)} y={1322} s={1.02}><Guy kind="hef" mood={stand > 0.2 ? 'smile' : 'flat'} walk={run ? t * 11 : 0} tilt={run ? Math.sin(t * 11) * 3 : 0} look={run ? 1 : 0} l={stand > 0 ? [-150, -290] : [-140, -180]} r={stand > 0 ? [165, -290] : [130, -210]} blink={blink(t)}>
        <G x={stand > 0 ? 165 : 130} y={stand > 0 ? -275 : -170}><path d="M-64 0 Q-84 96 0 100 Q84 96 64 0 Q30 22 0 -14 Q-30 22 -64 0Z" fill={P.red} {...st} /><circle cx={-24} cy={56} r={9} fill={P.white} /><circle cx={28} cy={44} r={9} fill={P.white} /></G></Guy></G>}
      {stand > 0 && Array.from({length: 7}, (_, i) => { const u = clamp01((t - c - i * 0.1) / 1.5); return u > 0 && <g key={i} transform={`translate(${590 + Math.sin(i * 2.4) * 230 * easeOut(u)} ${1010 - 430 * easeOut(u) + rand(i) * 90 + Math.sin(t * 5 + i) * 10}) rotate(${Math.sin(t * 4 + i) * 22}) scale(${0.9 * clamp01(u * 5)})`}><Note c={i % 2 ? P.sage : P.pink} /></g>; })}</g>
  );
};
const Inside: React.FC<{t: number; c: string; sp?: number}> = ({t, c, sp: v = 260}) => (
  <g><rect x={90} y={410} width={900} height={930} fill={c} />{[0, 1, 2].map((i) => <g key={i}><clipPath id={`iw${i}`}><rect x={132 + i * 286} y={560} width={244} height={300} rx={20} /></clipPath><rect x={132 + i * 286} y={560} width={244} height={300} rx={20} fill={P.sky} /><g clipPath={`url(#iw${i})`}><g transform={`translate(${-((t * v) % 420)} -120)`}><Street x={0} c="#93B3B9" /></g></g><rect x={132 + i * 286} y={560} width={244} height={300} rx={20} fill="none" {...st} strokeWidth={10} /></g>)}
    <path d="M90 500 H990" {...st} strokeWidth={14} />{[200, 400, 600, 800].map((x, i) => <g key={x} transform={`translate(${x + 40} 500) rotate(${Math.sin(t * 4 + i * 0.4) * 9})`}><path d="M0 0 V54" {...st} strokeWidth={9} /><path d="M-24 92 L0 54 L24 92Z" fill="none" {...st} strokeWidth={9} /></g>)}</g>
);
const Bench = <g><path d="M120 1010 H960 V1230 H120Z" fill="#A86438" {...st} />{[1064, 1118, 1172].map((y) => <path key={y} d={`M120 ${y} H960`} {...st} strokeWidth={4} />)}</g>;
const Approach: S = ({t}) => {
  const a = S0('approach'), sl = prog(t, a + 0.1, a + 0.9, easeOut), cg = prog(t, L[7].start - 0.05, L[7].start + 0.45, easeOut), ch = L[8].start, bob = Math.sin(t * 8) * 4;
  return (
    <g><Inside t={t} c="#D8B08F" />{Bench}
      <g transform={`translate(0 ${bob})`}><G x={330} y={1480} s={1.12}><Guy kind="hef" mood={cg > 0.6 ? 'smile' : 'flat'} look={sl > 0.5 ? 1 : 0} l={[-120, -170]} r={cg > 0.7 ? [150, -300] : [90, -170]} blink={blink(t)} /></G>
        <G x={lerp(1220, 740, sl)} y={1480} s={1.12}><Guy kind="ram" mood="sly" look={-1} r={[120, -170]} l={[lerp(-90, -170, cg), lerp(-190, -330, cg)]} tilt={-4 * sl} talk={say(t, 8)} blink={blink(t, 1.1)}>{cg > 0 && <G x={-215} y={-350} k={clamp01(cg * 2)} r={8}><Cig t={t} /></G>}</Guy></G></g>
      {['…', '!', '؟'].map((s, i) => <Bubble key={s} x={600 - i * 150} y={i === 1 ? 470 : 500} w={130} h={104} k={up(t, ch + i * 0.32)} tail={[60 - i * 10, 90]} size={76}>{s}</Bubble>)}</g>
  );
};
const CROWD = Array.from({length: 13}, (_, i) => ({x: 130 + (i % 5) * 205 + (rand(i) - 0.5) * 60 + (i > 4 && i < 10 ? 90 : 0), y: 690 + Math.floor(i / 5) * 210, k: (['ram', 'kom', 'hef'] as const)[Math.floor(rand(i + 9) * 3)]}));
const Pitch: S = ({t}) => {
  const c = L[10].start, r = L[11].start - 0.12, z = L[12].start;
  if (t < r) {
    const sq = prog(t, c - 0.4, c + 0.7, easeOut);
    return <g><Inside t={t} c="#E0B7A4" />{CROWD.map((m, i) => { const dx = Math.sign(m.x - 540) * (1 - sq) * 420; return <G key={i} x={m.x + dx + Math.sin(t * 9 + i) * 7} y={m.y + Math.cos(t * 7 + i * 2) * 6} s={1.02} r={Math.sin(i * 5) * 8}><Head kind={m.k} mood={i % 3 ? 'flat' : 'mad'} blink={blink(t, i)} look={Math.sin(i * 3)} /></G>; })}
      <G x={540 + Math.sin(t * 9) * 10 * sq} y={1150} s={lerp(1.85, 1.65, sq)}><Head kind="hef" mood={t > c ? 'o' : 'flat'} talk={say(t, 9) || say(t, 10)} sweat={((t * 0.9) % 1) * sq} blink={blink(t)} /></G>
      <Bubble x={650} y={530} w={600} h={170} k={up(t, c)} tail={[-60, 330]} size={96}>زحمة أوي!</Bubble></g>;
  }
  const pz = up(t, z), pre = prog(t, r, z, easeInOut);
  return <g><rect x={90} y={410} width={900} height={930} fill={P.must} /><Rays y={960} c="#F6DC93" t={t} />
    <G x={lerp(500, 540, pre)} y={lerp(1090, 1110, pz)} s={lerp(lerp(1.7, 1.95, pre), 2.7, pz)} r={lerp(-3, 4, pz)}><Head kind="ram" mood="sly" look={pz > 0 ? 0 : Math.sin(t * 9)} talk={say(t, 11) || say(t, 12)} /></G>
    <Bubble x={540} y={545} w={640} h={190} k={pz} tail={[50, 175]} size={118} c={P.white}>ما تشتريه!</Bubble></g>;
};
const Price: S = ({t}) => {
  const a = up(t, L[13].start + 0.35), n = up(t, L[14].start), b = up(t, L[15].start), c = up(t, L[16].start), s = up(t, L[16].start + 0.95), dock = prog(t, L[14].start - 0.35, L[14].start + 0.1, easeInOut);
  return (
    <g><rect x={90} y={410} width={900} height={930} fill="#C98F6B" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M90 ${500 + i * 104} H990`} stroke={P.ink} strokeWidth={3} opacity={0.25} />)}
      <g transform={`translate(${lerp(540, 540, dock)} ${lerp(860, 540, dock)}) scale(${lerp(1.5, 0.82, dock) * a}) rotate(${lerp(-5, -2, dock)})`}><path d="M-300 -130 H240 L320 0 L240 130 H-300Z" fill={P.white} {...st} /><circle cx={252} cy={0} r={17} fill="#C98F6B" {...st} /><T x={-34} y={46} size={136} c={P.red}>200 جنيه</T></g>
      <G x={300} y={850} k={n}><g transform="translate(-10 0) scale(1.15)"><Cash n={8} /></g><T x={0} y={92} size={86}>80 كاش</T></G>
      <G x={735} y={810} k={b} r={3}><rect x={-205} y={-125} width={410} height={250} fill={P.pink} {...st} /><rect x={-190} y={-110} width={380} height={220} fill="none" stroke={P.ink} strokeWidth={3} /><T x={0} y={-44} size={54}>كمبيالة</T><T x={0} y={62} size={104} c={P.red}>120</T></G>
      <G x={540} y={1160} k={c} r={-3}><rect x={-330} y={-150} width={660} height={300} fill={P.white} {...st} /><T x={0} y={-76} size={62}>عقدُ بيعِ ترام</T>{[-26, 22, 70].map((y, i) => <path key={y} d={`M${i === 2 ? -10 : -270} ${y} H270`} stroke={P.ink} strokeWidth={5} opacity={0.5} strokeDasharray="60 14 110 12 34 16" />)}
        {s > 0 && <G x={-175} y={82} k={clamp01(s)} r={-14}><ellipse rx={42} ry={56} fill="#5C6FA0" opacity={0.25} />{[10, 20, 30, 40].map((r) => <ellipse key={r} rx={r} ry={r * 1.35} fill="none" stroke="#3E4F86" strokeWidth={5} strokeDasharray={`${r * 3} 9`} />)}</G>}</G></g>
  );
};
const Ataba: S = ({t}) => {
  const g = prog(t, L[18].start + 0.7, L[18].start + 1.5, easeInOut), w = L[20].start, b = up(t, w + 0.1), go = prog(t, w + 1.55, L[20].end + 0.35, easeIn);
  return (
    <g><rect x={90} y={410} width={900} height={930} fill={P.lilac} /><Street x={-90} c="#B3A3BC" /><Ground c="#DCCFB4" /><G x={250} y={560} k={up(t, L[17].start)}><rect x={-140} y={-58} width={280} height={116} rx={10} fill="#28508A" {...st} /><T x={0} y={24} size={66} c={P.white}>العتبة</T></G>
      <G x={lerp(660, 1500, go)} y={1190} s={0.86}><Tram roll={go * 1000} crowd={0} t={t} /><clipPath id="hw"><rect x={-120} y={-404} width={104} height={154} rx={12} /></clipPath><g clipPath="url(#hw)"><G x={-68} y={-300} s={0.58}><Head kind="hef" mood="smile" look={-0.6} blink={blink(t)} /></G></g><rect x={-120} y={-404} width={104} height={154} rx={12} fill="none" {...st} /></G>
      <G x={lerp(780, 1620, go)} y={1325} s={0.94}><Guy kind="kom" mood={b > 0.3 ? 'smile' : 'flat'} look={-1} l={[-150, -330]} r={[120, -200]} blink={blink(t, 0.6)} /></G>
      <G x={330} y={1325} s={0.94}><Guy kind="ram" mood="sly" look={go > 0.25 ? 0 : 1} l={[-120, -190]} r={go > 0.02 ? [130, -500 + Math.sin(t * 16) * 26] : [lerp(110, 185, g), lerp(-190, -340, g)]} talk={say(t, 19) || say(t, 20)} blink={blink(t)} /></G>
      {go < 0.02 && <g transform={`translate(${lerp(330 + 0.94 * 110, 640, g)} ${lerp(1130, 985, g) - Math.sin(g * Math.PI) * 80}) rotate(${g * 360})`}><Coin s={0.8 + 0.25 * Math.sin(g * Math.PI)} /></g>}
      <Bubble x={650} y={535} w={330} h={0.1 + 160} k={b} tail={[-215, 170]} size={76}>بلديّاتي!</Bubble></g>
  );
};
const Terminus: S = ({t}) => {
  const h = prog(t, L[22].start + 0.5, L[22].start + 1.2, easeOut), q = L[23].start, k = up(t, q), sh = k > 0 ? up(t, q + 0.55) : 0;
  return (
    <g><rect x={90} y={410} width={900} height={930} fill={P.sage} />{k > 0 && <Rays y={960} c="#DCE6C6" t={t} />}<Ground c="#D6CBA2" /><G x={850} y={1200} k={up(t, L[21].start - 0.05)}><path d="M0 0 V-560" {...st} strokeWidth={18} /><path d="M0 -540 V-640" {...st} strokeWidth={18} /><rect x={-130} y={-760} width={230} height={150} rx={12} fill={P.red} {...st} /><T x={-15} y={-694} size={54} c={P.white}>آخر</T><T x={-15} y={-638} size={54} c={P.white}>الخط</T></G>
      <G x={700} y={1330} s={1.12}><Guy kind="kom" mood={sh > 0 ? 'o' : 'flat'} look={-1} l={sh > 0 ? [-150, -420] : [-120, -190]} r={sh > 0 ? [160, -420] : [120, -190]} tilt={sh * 5} blink={blink(t, 0.6)} /></G>
      <G x={300} y={1330} s={1.12}><Guy kind="hef" mood={k > 0 ? 'mad' : 'smile'} look={1} l={[-110, -230]} r={[lerp(110, 215, h), lerp(-190, -290, h) + (k > 0 ? Math.sin(t * 14) * 10 : 0)]} talk={say(t, 23)} tilt={k > 0 ? 4 : 0} blink={blink(t)} /></G>
      <Bubble x={350} y={530} w={460} h={170} k={k} tail={[-50, 150]} size={92}>فين الإيراد؟</Bubble>
      {sh > 0 && <T x={668} y={596 - Math.sin(t * 6) * 8} size={120 * clamp01(sh)} c={P.red} r={Math.sin(t * 5) * 8}>؟!</T>}</g>
  );
};
const Fight: S = ({t}) => {
  const a = S0('jail'), j = L[25].start - 0.15, y = L[26].start;
  if (t < j) {
    const k = up(t, a - 0.1), s = up(t, a + 0.95), puff = Array.from({length: 11}, (_, i) => ({a: (i / 11) * 6.283 + t * 1.6, r: 235 + Math.sin(t * 12 + i * 2) * 26}));
    return <g><rect x={90} y={410} width={900} height={930} fill={P.pink} /><Rays y={860} c="#F6D3C5" t={t * 3} /><G x={540 + Math.sin(t * 23) * 9} y={850} k={k}>
      {[0, 1, 2, 3].map((i) => { const an = t * 3 + i * 1.57; return <g key={i} transform={`rotate(${an * 57.3})`}><path d="M150 0 H350" stroke={P.ink} strokeWidth={64} strokeLinecap="round" /><path d="M150 0 H350" stroke={i % 2 ? P.khaki : '#7FA0A6'} strokeWidth={50} strokeLinecap="round" /><circle cx={362} r={34} fill={P.skin} {...st} /></g>; })}
      {puff.map((p, i) => <circle key={i} cx={Math.cos(p.a) * p.r} cy={Math.sin(p.a) * p.r * 0.8} r={105} fill={P.white} {...st} />)}<ellipse rx={262} ry={215} fill={P.white} />{puff.slice(0, 5).map((p, i) => <path key={i} d="M-40 10 Q-10 -40 34 -4" transform={`translate(${Math.cos(p.a) * 130} ${Math.sin(p.a) * 100})`} fill="none" {...st} />)}
      <G x={-95} y={-10 + Math.sin(t * 17) * 24} s={0.95} r={-16}><Head kind="hef" mood="mad" /></G><G x={105} y={20 - Math.sin(t * 17) * 24} s={0.95} r={14}><Head kind="kom" mood="mad" /></G></G>
      <Stamp x={540} y={1210} k={s} w={600} size={120} r={-4} c="#28508A">قسم الشرطة</Stamp></g>;
  }
  const b = prog(t, j + 0.15, j + 0.65, easeIn), n = Math.floor(clamp01((t - y) / 0.95) * 30 + 0.001), hit = Math.max(0, 1 - Math.abs(t - j - 0.68) / 0.12) * 10;
  return <g><rect x={90} y={410} width={900} height={930} fill="#9BA6A6" />{Array.from({length: 30}, (_, i) => <rect key={i} x={90 + (i % 5) * 190 - (Math.floor(i / 5) % 2) * 80} y={410 + Math.floor(i / 5) * 156} width={184} height={150} fill="none" stroke={P.ink} strokeWidth={4} opacity={0.25} />)}
    <G x={540} y={1400 + hit} s={1.1}><Guy kind="ram" mood={t > y ? 'flat' : 'sly'} look={Math.sin(t * 2)} l={[-120, -330]} r={[120, -330]} blink={blink(t)} /></G>
    <g transform={`translate(0 ${lerp(-960, 0, b) + hit})`}>{[150, 280, 410, 670, 800, 930].map((x) => <g key={x}><path d={`M${x} 400 V1350`} stroke={P.ink} strokeWidth={40} /><path d={`M${x - 6} 400 V1350`} stroke="#6D7776" strokeWidth={20} /></g>)}<path d="M80 1290 H1000" stroke={P.ink} strokeWidth={44} /></g>
    {n > 0 && <g><rect x={150} y={452} width={780} height={150} rx={10} fill={P.white} {...st} />{Array.from({length: n}, (_, i) => { const g = Math.floor(i / 5), m = i % 5, x = 190 + g * 122; return <path key={i} d={m < 4 ? `M${x + m * 20} 480 v92` : `M${x - 14} 562 L${x + 76} 490`} stroke={P.red} strokeWidth={8} strokeLinecap="round" />; })}</g>}</g>;
};
const Film: S = ({t}) => {
  const a = S0('film'), b = L[28].start, k = up(t, b), n = up(t, b + 1.35), beam = 0.75 + Math.sin(t * 31) * 0.06;
  return (
    <g><rect x={90} y={410} width={900} height={930} fill="#33292A" />
      <path d="M540 1400 L170 560 H910Z" fill={P.must} opacity={0.22 * beam * clamp01((t - a) * 3)} />
      <rect x={160} y={500} width={760} height={500} rx={14} fill={P.red} {...st} strokeWidth={12} /><rect x={200} y={540} width={680} height={420} rx={6} fill={P.cream} {...st} />
      {Array.from({length: 38}, (_, i) => { const p = i * 60, [x, y] = p < 720 ? [180 + p, 520] : p < 1140 ? [900, 520 + p - 720] : p < 1860 ? [900 - (p - 1140), 980] : [180, 980 - (p - 1860)]; return <circle key={i} cx={x} cy={y} r={11} fill={(i + Math.floor(t * 8)) % 3 ? '#8A2219' : '#FFE9A6'} stroke={P.ink} strokeWidth={3} />; })}
      {k <= 0 ? <G x={540} y={760}><circle r={150} fill="none" {...st} /><path d="M-300 0 H300 M0 -190 V190" {...st} strokeWidth={4} /><path d={`M0 0 L0 -150 A150 150 0 ${((t - a) % 1) > 0.5 ? 1 : 0} 1 ${Math.sin(((t - a) % 1) * 6.283) * 150} ${-Math.cos(((t - a) % 1) * 6.283) * 150}Z`} fill={P.ink} opacity={0.25} /><T x={0} y={60} size={180}>{t - a < 0.8 ? '2' : '1'}</T></G>
        : <g><T x={540} y={740} size={136 * k} c={P.green}>العتبة</T><T x={540} y={880} size={150 * k} c={P.red}>الخضرا</T></g>}
      <G x={540} y={1068} k={n}><rect x={-300} y={-52} width={600} height={108} rx={10} fill={P.must} {...st} /><T x={0} y={26} size={72}>إسماعيل ياسين</T></G>
      {Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${150 + i * 130} ${1290 + Math.sin(t * 9 + i * 1.9) * (n > 0 ? 9 : 2)})`}><circle cy={-40} r={50} fill="#120D0D" /><path d="M-72 90 Q-66 0 0 0 Q66 0 72 90Z" fill="#120D0D" />{i % 2 === 1 && <path d="M-40 -66 L-30 -134 H30 L40 -66Z" fill="#120D0D" />}</g>)}</g>
  );
};
const Ask: S = ({t}) => {
  const a = S0('ask'), k = up(t, a - 0.1), o = prog(t, L[30].start - 0.2, L[30].start + 0.35, easeOut);
  return (
    <g><rect x={90} y={410} width={900} height={930} fill={P.must} /><Rays y={900} c="#F6DC93" t={t} />
      <G x={540} y={1250} s={0.9}><Tram roll={0} t={t} /></G>
      <G x={420} y={1480} s={1.36 * clamp01(k + 0.0001)}><Guy kind="ram" mood="sly" look={0} l={[-125, -200]} r={[lerp(120, 195, o), lerp(-200, -330, o)]} talk={say(t, 29) || say(t, 30)} tilt={Math.sin(t * 2) * 1.5} blink={blink(t)} /></G>
      <g transform={`translate(${lerp(640, 760, o)} ${lerp(1190, 930, o)}) rotate(${lerp(-30, 8, o) + Math.sin(t * 2.4) * 2.5}) scale(${lerp(0.3, 1, o)})`} opacity={clamp01(o * 4)}><path d="M-190 -120 H190 V120 H-190Z" fill={P.white} {...st} /><path d="M-174 -104 H174 V104 H-174Z" fill="none" stroke={P.red} strokeWidth={5} /><T x={0} y={-30} size={66}>ترام 30</T><T x={0} y={50} size={88} c={P.red}>للبيع</T></g></g>
  );
};

const SC: [S, string, string, string, number][] = [
  [Hook, P.cream, 'بائعُ الترام', 'The Tram Seller', 100], [Cairo, P.buff, 'القاهرة، الأربعينيات', 'Cairo, 1940s', 92], [Approach, P.pink, 'سيجارةٌ وحديث', 'The Approach', 104],
  [Pitch, P.cream, 'العَرض', 'The Pitch', 118], [Price, P.sage, 'ثمنُ الترام', 'The Price', 112], [Ataba, P.cream, 'ميدانُ العتبة', 'Ataba Square', 108],
  [Terminus, P.buff, 'نهايةُ الخط', 'End of the Line', 108], [Fight, P.sky, 'حسبَ الرواية: سنتان ونصف', 'As the Story Goes', 78], [Film, P.pink, 'من الترام إلى السينما', 'The Film, 1959', 88], [Ask, P.cream, 'هل كنتَ ستصدّق؟', 'Would You Believe It?', 104],
];
const IN = SCENE_IDS.map((s, i) => (i === 0 ? -9 : i === 1 ? tl.ident.start + 0.7 : (S0(s) + S1(SCENE_IDS[i - 1])) / 2 - 0.05));

export const TramSeller: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts('400 80px Rakkas');
  const cur = IN.reduce((k, s, i) => (t >= s - 0.16 ? i : k), 0), k = cur < 2 ? 1 : prog(t, IN[cur] - 0.16, IN[cur] + 0.32, easeInOut);
  const card = (i: number) => { const [Sc, paper, ar, en, size] = SC[i], next = IN[i + 1] ?? 99, a = i === 0 ? -1 : IN[i]; return (
    <g key={i}><Ticket id={String(i)} paper={paper} no={i} hole={t > next - 0.3 ? 1 : 0}><Sc t={t} /></Ticket>
      <g opacity={1}><T x={540} y={312} size={size * prog(t, a, a + 0.35, easeOut)}>{ar}</T><text x={540} y={394} textAnchor="middle" fontFamily={RK} fontSize={46} fill={P.red} letterSpacing={2}>{en}</text></g></g>); };
  const nx = IN[cur + 1] ?? 99, pk = cur === 0 ? 0 : prog(t, nx - 0.62, nx - 0.34, easeOut) , bite = clamp01(1 - Math.abs(t - nx + 0.3) / 0.09), chad = t - nx + 0.3;
  return (
    <AbsoluteFill style={{background: P.wood}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        {Array.from({length: 9}, (_, i) => <g key={i}><rect x={i * 120} width={120} height={H} fill={i % 2 ? P.wood : P.wood2} /><circle cx={i * 120 + 60} cy={1880} r={7} fill={P.gold} opacity={0.6} /></g>)}
        {k < 1 && <g transform={`translate(0 ${-k * PITCH})`}>{card(cur - 1)}</g>}
        <g transform={`translate(0 ${(1 - k) * PITCH})`}>{card(cur)}</g>
        <Punch k={pk} bite={bite} />{chad > 0 && chad < 0.6 && cur > 0 && <circle cx={936 - chad * 120} cy={216 + chad * chad * 2600} r={32} fill={SC[cur][1]} />}
      </svg>
      <Captions t={t} lines={L} y={1490} plate={P.cream} ink={P.ink} hot={P.red} border={`5px solid ${P.ink}`} />
      {t > S1('ask') + 0.3 && <div style={{position: 'absolute', left: 0, right: 0, top: 1478, textAlign: 'center', fontFamily: RK, color: P.cream, fontSize: 104, lineHeight: 1.15, opacity: prog(t, S1('ask') + 0.3, S1('ask') + 0.7)}}>باعوا الهوا<div style={{fontFamily: SF.display, fontSize: 46, color: P.gold}}>@mishirytv</div></div>}
      <Img src={staticFile('tarboush/paper.jpg')} style={{position: 'absolute', width: W, height: H, mixBlendMode: 'multiply'}} />
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={f} opacity={0.14} />
    </AbsoluteFill>
  );
};
