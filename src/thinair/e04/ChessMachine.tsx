import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import tl from '../../../thinair/e04.json';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, SeasonGrain, SF, useSeasonFonts} from '../../tarboush/kit';
import {Ident} from '../kit';
import {AR, Board, Bust, Cabinet, Candle, Chess, Defs, Fire, G, Gear, gearD, Glow, K, ln, P2, Piece, Pipe, Plate, Room, sq, T, Train, V, w, wipe, Wood} from './art';
import '@fontsource/amiri/arabic-700.css';
import '@fontsource/amiri/latin-700.css';

export const E04 = tl;
const FPS = tl.fps, W = 1080, H = 1920, L = tl.lines, IDS = [...new Set(L.map((l) => l.scene))];
const S0 = (s: string) => L.find((l) => l.scene === s)!.start;
const S1 = (s: string) => L.filter((l) => l.scene === s).slice(-1)[0].end;
const up = (t: number, a: number) => sp(t * FPS, a, {damping: 11, stiffness: 200, mass: 0.7}, FPS);
const say = (t: number, i: number) => (t > L[i].start && t < L[i].end ? Math.sin(t * 19) * 0.6 + Math.sin(t * 31) * 0.4 : 0);
const blink = (t: number, s = 0) => clamp01(1 - Math.abs(((t + s) % 2.7) - 0.1) / 0.08);
const lin = (x: number) => x;
type S = React.FC<{t: number}>;
const IN = IDS.map((s, i) => (i === 0 ? -9 : i === 1 ? tl.ident.start + 0.7 : (S0(s) + S1(IDS[i - 1])) / 2 - 0.05));
/** A machine moves in steps: hold, snap, hold. */
const tick = (t: number, n = 2) => { const x = t * n, i = Math.floor(x); return i + easeInOut(clamp01((x - i) * 3)); };

type Man = {k: Chess; c: Wood; f: number; r: number};
const MEN: Man[] = [{k: 'rook', c: 'bone', f: 0, r: 0}, {k: 'king', c: 'bone', f: 3, r: 0}, {k: 'bishop', c: 'bone', f: 5, r: 1}, {k: 'pawn', c: 'bone', f: 1, r: 2}, {k: 'knight', c: 'bone', f: 6, r: 2}, {k: 'pawn', c: 'ebony', f: 2, r: 4}, {k: 'queen', c: 'ebony', f: 4, r: 4}, {k: 'pawn', c: 'ebony', f: 6, r: 5}, {k: 'rook', c: 'ebony', f: 1, r: 6}, {k: 'king', c: 'ebony', f: 5, r: 7}];
const Men: React.FC<{W: number; H: number; s: number; skip?: number[]; move?: (i: number, p: P2) => {x: number; y: number; r?: number}}> = ({W: bw, H: bh, s, skip = [], move}) => <g>{MEN.map((m, i) => ({m, i, p: sq(m.f, m.r, bw, bh)})).sort((a, b) => a.p[1] - b.p[1]).map(({m, i, p}) => { if (skip.includes(i)) return null; const q = move?.(i, p) ?? {x: p[0], y: p[1]}; return <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.r ?? 0})`}><Piece k={m.k} c={m.c} s={s * (1 - 0.22 * (m.r / 8))} /></g>; })}</g>;

const Hook: S = ({t}) => {
  const fall = prog(t, L[0].start + 1.05, L[0].start + 1.55, easeIn), m = L[1].start, heart = prog(t, m - 0.05, m + 0.45, easeOut), d = up(t, L[2].start + 0.1), sad = t > L[0].start + 1.3;
  const k = sq(3, 0, 860, 250);
  return (
    <g><Room />
      <G x={270} y={1130} s={1.02}><Bust who="nap" mood={sad ? 'o' : 'mad'} look={sad ? 0.9 : 0.6} blink={blink(t)} l={[-120, 40]} r={sad ? [70, -330] : [120, 20]} tilt={sad ? -3 : 0} /></G>
      <G x={800} y={1120} s={1.02}><g transform={`translate(0 -160)`}>{heart > 0 && <g transform={`translate(128 0) rotate(${t * 220})`}><V d="M-10 -8 H10 V8 H-10Z M10 -34 Q60 -40 60 0 Q60 40 10 34 Q30 0 10 -34Z M-10 -34 Q-60 -40 -60 0 Q-60 40 -10 34 Q-30 0 -10 -34Z" c="brass" /></g>}</g><Bust who="turk" t={t} heart={heart} look={-0.8} mood="flat" l={fall > 0 ? [-150, 40] : [-120, 20 + Math.sin(t * 5) * 6]} r={[120, 30]} blink={0} tilt={Math.sin(tick(t, 1.5) * 1.6) * 1.2} /></G>
      <V d="M-60 1190 H1140 V1460 H-60Z" c="walnut" /><V d="M-60 1172 H1140 V1210 H-60Z" c="honey" />
      <g transform="translate(540 1400)"><Board W={860} H={250} /><Men W={860} H={250} s={0.98} skip={[1]} /><g transform={`translate(${k[0]} ${k[1]}) rotate(${-86 * fall + (fall >= 1 ? Math.sin(t * 24) * 3 * Math.exp(-(t - L[0].start - 1.55) * 5) : 0)} -30 0)`}><Piece k="king" c="bone" s={1.25} /></g></g>
      <Plate x={556} y={470} k={d} w={290} h={150} size={104} ar="1809" />
      <Glow x={540} y={860} r={640} t={t} o={0.35} />
    </g>
  );
};
const Inventor: S = ({t}) => {
  const a = IN[1], n = up(t, L[4].start + 0.05), v = L[5].start, cur = prog(t, v - 0.35, v + 0.45, easeInOut), show = prog(t, v + 0.25, v + 0.95, easeOut), yr = up(t, v + 1.5), wr = Math.sin(t * 7) * 22;
  return (
    <g><Room wall="ebony" />
      <g opacity={0.9}><Gear x={170} y={560} r={150} n={26} a={t * 26} /><Gear x={400} y={470} r={96} n={17} a={-t * 40} c="cherry" spokes={4} /><Gear x={930} y={620} r={130} n={22} a={-t * 30} c="maple" /><Gear x={760} y={470} r={78} n={14} a={t * 48} /></g>
      <G x={420} y={1290} s={1.24}><Bust who="kemp" mood="smile" look={0.8} talk={say(t, 3) || say(t, 4)} blink={blink(t)} l={[-130, -40]} r={[190, -170]} tilt={Math.sin(t * 2) * 1.5} hand={<g transform={`translate(34 0) rotate(${wr - 30})`}><V d="M-8 0 L-10 -130 H10 L8 0Z M-10 -130 Q-44 -150 -34 -196 L-14 -170 H14 L34 -196 Q44 -150 10 -130Z" c="brass" /></g>} /></G>
      <G x={850} y={1130} s={1}><Train t={t} speed={50} /></G>
      <V d="M-60 1290 H1140 V1460 H-60Z" c="honey" up={0} /><path d="M-60 1290 H1140" stroke={K.line} strokeWidth={6} />
      <Plate x={540} y={1365} k={n * (1 - cur)} w={760} h={150} size={66} ar="فولفجانج فون كمبلين" en="Wolfgang von Kempelen" />
      {cur > 0 && <g><g opacity={cur >= 0.98 ? 1 : 0}><Room wall="honeyV" /><g transform={`translate(540 ${lerp(1050, 900, show)}) scale(0.92)`}><G x={0} y={-10} s={0.92}><Bust who="turk" t={t} look={0} l={[-170, -30]} r={[150, -40]} tilt={Math.sin(tick(t, 1.5) * 1.6)} /></G><Cabinet t={t} /></g>
        {Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${60 + i * 160} 1460)`}><V d="M-52 0 V-40 Q-40 -76 0 -78 Q40 -76 52 -40 V0Z" c="ebony" /><V d="M-34 -90 a34 38 0 1 1 68 0 a34 38 0 1 1 -68 0Z" c="ebony" /></g>)}</g>
        {[-1, 1].map((s) => { const x = cur < 1 ? lerp(-620, 0, cur) : 0, o = prog(t, v + 0.25, v + 1.0, easeInOut) * 440; return <g key={s} transform={`translate(${540 + s * (-x + o)} 0) scale(${s} 1)`}><path d="M0 340 H700 V1400 Q640 1430 580 1400 Q520 1430 460 1400 Q400 1430 340 1400 Q280 1430 220 1400 Q160 1430 100 1400 Q50 1430 0 1400Z" fill={w('cherryV')} {...ln} />{[90, 200, 310, 420, 530].map((q) => <path key={q} d={`M${q} 340 Q${q + 14} 900 ${q} 1400`} stroke={K.line} strokeWidth={14} opacity={0.35} fill="none" />)}<path d="M0 340 V1400" stroke="url(#brassH)" strokeWidth={14} /></g>; })}
        <Plate x={540} y={1350} k={yr} w={520} h={170} size={84} ar="فيينا، 1770" en="Vienna, 1770" /></g>}
      <Glow x={540} y={820} r={700} t={t} o={0.3} />
    </g>
  );
};
const Label: React.FC<{x: number; y: number; k: number; to: P2; w?: number; children: string}> = ({x, y, k, to, w: W2 = 250, children}) => k <= 0.01 ? null : <g><path d={`M${x} ${y} L${lerp(x, to[0], clamp01(k))} ${lerp(y, to[1], clamp01(k))}`} stroke="url(#brassH)" strokeWidth={8} strokeLinecap="round" /><circle cx={to[0]} cy={to[1]} r={13 * clamp01(k)} fill="url(#brass)" {...ln} /><Plate x={x} y={y} k={k} w={W2} h={104} size={62} ar={children} /></g>;
const Turk: S = ({t}) => {
  const a = L[6].start, b = L[7].start, c = L[8].start, pick = prog(t, c - 0.25, c + 0.25, easeInOut), mv = prog(t, c + 0.4, c + 0.95, easeInOut), dn = prog(t, c + 0.95, c + 1.15, easeIn), z = lerp(1.16, 1, prog(t, b - 0.3, b + 0.4));
  const p0: P2 = [-110, -60], p1: P2 = [110, -78], hx = lerp(p0[0], p1[0], mv), hy = lerp(p0[1], p1[1], mv) - Math.sin(mv * Math.PI) * 60 - 100 + dn * 0, hold = t > c + 0.1;
  return (
    <g><Room wall="walnutV" /><g transform={`translate(540 880) scale(${z}) translate(-540 ${-880 + (z - 1) * 700})`}>
      <G x={810} y={900} s={1.1}><Pipe /></G>
      <G x={540} y={890} s={1.02}><Bust who="turk" t={t} look={pick > 0 ? lerp(-0.7, 0.7, mv) : Math.sin(t * 1.4) * 0.8} l={[-190, -20]} r={[190, -40]} tilt={Math.sin(tick(t, 1.5) * 1.6)} blink={blink(t)} /></G>
      <G x={540} y={930}><Cabinet t={t} />
        <g transform="translate(0 -30) scale(0.7 0.65)"><Men W={857} H={169} s={0.62} skip={[6]} /></g>
        <g transform={`translate(${hold ? hx : p0[0]} ${hold ? hy + 88 + (1 - pick) * 0 : p0[1]})`}><Piece k="queen" c="ebony" s={0.5} /></g>
        {pick > 0 && <g opacity={clamp01(pick * 6)}><path d={`M150 -300 Q${lerp(230, 260, mv)} -170 ${hx + 40} ${hy + 10}`} fill="none" stroke={K.line} strokeWidth={60} strokeLinecap="round" /><path d={`M150 -300 Q${lerp(230, 260, mv)} -170 ${hx + 40} ${hy + 10}`} fill="none" stroke="#9C3D28" strokeWidth={52} strokeLinecap="round" /><circle cx={hx + 14} cy={hy + 18} r={27} fill={w('honey')} {...ln} /></g>}</G></g>
      <Label x={220} y={520} k={up(t, a + 0.75) * (t < c ? 1 : 0)} to={[450, 440]} w={230}>عِمامة</Label>
      <Label x={860} y={1290} k={up(t, b + 0.6) * (t < c ? 1 : 0)} to={[700, 1130]} w={260}>صندوق</Label>
      <Glow x={540} y={760} r={620} t={t} o={0.35} />
    </g>
  );
};
const Doors: S = ({t}) => {
  const b = L[10].start, c = L[11].start, o = (i: number) => prog(t, b + 0.1 + i * 0.32, b + 0.65 + i * 0.32, easeInOut), z = lerp(1, 1.12, prog(t, c - 0.3, c + 0.8));
  return (
    <g><Room wall="greenV" /><g transform={`translate(540 520) scale(${z}) translate(-540 -520)`}>
      <G x={540} y={860} s={0.94}><Bust who="turk" t={t} look={0} l={[-190, -20]} r={[190, -40]} tilt={Math.sin(tick(t, 1.5) * 1.6)} /></G>
      <G x={540} y={900}><Cabinet t={t} open={[o(0), o(1), o(2)]} /></G></g>
      {[0, 1, 2, 3].map((i) => <G key={i} x={120 + i * 280} y={1560 - 60 * Math.abs(Math.sin(t * 3 + i * 2)) * (t > c ? 1 : 0.2)} s={0.62}><V d="M-116 0 Q-126 -150 -60 -186 H60 Q126 -150 116 0Z" c={(['cherry', 'walnut', 'honey', 'cherry'] as Wood[])[i]} /><V d="M-68 -230 a68 78 0 1 1 136 0 a68 78 0 1 1 -136 0Z" c={(['walnut', 'ebony', 'bone', 'ebony'] as Wood[])[i]} up={6} /></G>)}
      <Plate x={540} y={1370} k={up(t, c + 0.15)} w={560} h={136} size={80} ar="تروسٌ وعجل" />
      <Glow x={540} y={1080} r={560} t={t} o={0.4} />
    </g>
  );
};
const Cheat: S = ({t}) => {
  const a = L[12].start, b = L[13].start, c = L[14].start, mv = prog(t, a + 0.7, a + 1.3, easeInOut), bad = up(t, a + 1.55), back = prog(t, b + 0.35, b + 1.0, easeInOut), sw = prog(t, c + 0.25, c + 0.85, easeInOut), W2 = 960, H2 = 330;
  const p0 = sq(6, 2, W2, H2), p1 = sq(3, 5, W2, H2), k = mv - back, kx = lerp(p0[0], p1[0], k), ky = lerp(p0[1], p1[1], k) - Math.sin(k * Math.PI) * 50;
  const hand: P2 = [lerp(-170, -720, sw), lerp(30, 180, Math.sin(sw * Math.PI))];
  return (
    <g><Room wall="cherryV" />
      <G x={250} y={1080} s={1.0}><Bust who="nap" mood={t > c + 0.3 ? 'o' : back > 0 ? 'mad' : 'sly'} look={t > c ? 0.5 : mv > 0 && mv < 1 ? 0.8 : back > 0 ? 0.9 : 0} blink={blink(t)} l={[-120, 40]} r={mv > 0 && mv < 1 ? [lerp(330, 280, mv), 20] : t > c + 0.3 ? [90, -340] : [150, 30]} tilt={t > c + 0.3 ? -5 : 0} /></G>
      <G x={830} y={1070} s={1.05}><Bust who="turk" t={t} mood={bad > 0 ? 'mad' : 'flat'} look={bad > 0 ? -0.8 : 0} l={sw > 0 ? [-120 - 60 * (1 - sw), 40] : back > 0 && back < 1 ? [lerp(-330, -110, back), 60] : [-120, 40]} r={[130, 30]} tilt={bad > 0 && t < b ? Math.sin(t * 16) * 3 : Math.sin(tick(t, 1.5) * 1.6)} /></G>
      <V d="M-60 1130 H1140 V1460 H-60Z" c="walnut" /><V d="M-60 1112 H1140 V1150 H-60Z" c="honey" />
      <g transform="translate(540 1420)"><Board W={W2} H={H2} />
        <Men W={W2} H={H2} s={1.08} move={(i, p) => { const q: P2 = i === 4 ? [kx, ky] : p, hit = c + 0.3 + (0.5 - q[0] / W2) * 0.42, u = t - hit; return u <= 0 ? {x: q[0], y: q[1]} : {x: q[0] - u * (520 + rand(i) * 500), y: q[1] - u * (900 + rand(i + 9) * 520) + u * u * 1500, r: -u * (300 + rand(i + 3) * 500)}; }} />
        {bad > 0 && back <= 0 && <g transform={`translate(${p1[0]} ${p1[1] - 200}) scale(${bad})`}><path d="M-46 -46 L46 46 M46 -46 L-46 46" stroke={K.red} strokeWidth={24} strokeLinecap="round" /></g>}
        {sw > 0 && sw < 1 && <g><path d={`M168 -440 Q330 -170 ${hand[0] + 330} ${-150 + hand[1] * 0.3}`} fill="none" stroke={K.line} strokeWidth={96} strokeLinecap="round" /><path d={`M168 -440 Q330 -170 ${hand[0] + 330} ${-150 + hand[1] * 0.3}`} fill="none" stroke="#A5402A" strokeWidth={86} strokeLinecap="round" /><circle cx={hand[0] + 300} cy={-150 + hand[1] * 0.3} r={48} fill={w('honey')} {...ln} /></g>}</g>
      <Plate x={540} y={430} k={bad * (t < b + 0.2 ? 1 : 0)} w={320} h={120} size={60} ar="حركةٌ خاطئة!" />
      <Plate x={540} y={430} k={up(t, b + 0.25) * (t < c ? 1 : 0)} w={300} h={120} size={60} ar="يُقال إنّ…" />
      <Glow x={540} y={900} r={620} t={t} o={0.3} />
    </g>
  );
};
const Player: React.FC<{t: number; talk?: number; look?: number; r?: P2; l?: P2; mood?: 'smile' | 'sly' | 'flat' | 'o'; hand?: React.ReactNode; tilt?: number}> = ({t, talk = 0, look = 0, r = [150, -130], l = [-140, -90], mood = 'sly', hand, tilt = 0}) => <Bust who="player" mood={mood} look={look} talk={talk} blink={blink(t)} l={l} r={r} hand={hand} tilt={tilt} />;
const Secret: S = ({t}) => {
  const a = IN[5], g = L[16].start, d = L[17].start, r = L[18].start, z = Math.exp(lerp(0, 1.15, prog(t, a + 0.2, g + 0.6, easeInOut))), part = prog(t, d - 0.25, d + 0.75, easeInOut), tag = up(t, g + 0.3), lit = up(t, d + 0.75), show = prog(t, r - 0.1, r + 0.5), q = up(t, L[15].start);
  // gears are theatre flats: three planes, the nearest leaves fastest
  const flat = (i: number, s: number) => s * part * (520 + i * 330);
  return (
    <g><Room wall="walnutV" />
      {part < 1 && <g transform={`translate(540 1130) scale(${z}) translate(-540 -1130)`} opacity={1 - clamp01(part * 3 - 0.3)}><G x={540} y={860} s={0.94}><Bust who="turk" t={t} look={0} l={[-190, -20]} r={[190, -40]} /></G><G x={540} y={900}><Cabinet t={t} open={[1, 1, 1]} inside={<rect x={-402} y={52} width={804} height={300} fill="#150A05" />} /></G></g>}
      <g opacity={prog(t, g - 0.35, g + 0.35)}><rect x={-60} y={300} width={1200} height={1200} fill="#120805" /><g opacity={0.25 + 0.75 * clamp01(lit)}><rect x={-60} y={340} width={1200} height={1120} fill={w('walnut')} /><path d="M-60 520 H1140 M-60 760 H1140 M-60 1000 H1140 M-60 1240 H1140" stroke={K.line} strokeWidth={6} /></g>
        <g opacity={clamp01(show * 0.9 + clamp01(lit) * 0.35)}><G x={540} y={1330} s={1.42}><Player t={t} talk={0} mood={show > 0.5 ? 'smile' : 'flat'} look={show > 0.5 ? 0 : 0.8} r={show > 0 ? [170, lerp(-100, -250, show)] : [150, -100]} hand={show > 0.4 ? <g transform="translate(34 -6) rotate(76)"><Piece k="knight" c="ebony" s={0.7} /></g> : undefined} /></G></g>
        <V d="M-60 1300 H1140 V1480 H-60Z" c="honey" /><G x={230} y={1300} s={1.5}><Candle t={t} lit={clamp01(lit)} h={90} /></G>{lit > 0 && <Glow x={230} y={1100} r={760 * clamp01(lit)} t={t} o={0.85} />}
        {part > 0.5 && lit <= 0.02 && [-30, 34].map((x) => <g key={x} transform={`translate(${540 + x} 784) scale(1 ${1 - blink(t, 0.35)})`}><ellipse rx={21} ry={16} fill={K.cream} /><circle cx={Math.sin(t * 6) * 8} r={8} fill={K.line} /></g>)}
        {part < 1 && <g>
          <g transform={`translate(${flat(0, -1)} 0)`}><Gear x={250} y={620} r={210} n={30} a={t * 18} c="maple" /><Gear x={130} y={1060} r={190} n={28} a={-t * 20} c="cherry" /></g><g transform={`translate(${flat(0, 1)} 0)`}><Gear x={860} y={600} r={200} n={28} a={-t * 19} c="cherry" /><Gear x={910} y={1080} r={230} n={32} a={t * 16} c="maple" /></g>
          <g transform={`translate(${flat(1, -1)} 0)`}><Gear x={330} y={860} r={230} n={32} a={-t * 24} /><path d="M330 340 L330.5 640" stroke="url(#brassH)" strokeWidth={16} /></g><g transform={`translate(${flat(1, 1)} 0)`}><Gear x={740} y={930} r={210} n={29} a={t * 26} /><path d="M740 340 L740.5 730" stroke="url(#brassH)" strokeWidth={16} /></g>
          <g transform={`translate(${flat(2, -1)} 0)`}><Gear x={90} y={1330} r={250} n={34} a={t * 30} /></g><g transform={`translate(${flat(2, 1)} 0)`}><Gear x={960} y={1360} r={260} n={34} a={-t * 30} /></g>
          <g transform={`translate(${540 + flat(1, 1)} 470) rotate(${Math.sin(t * 3) * 6}) scale(${tag})`}><path d="M0 -140 V0" stroke={K.line} strokeWidth={6} /><V d="M-190 0 L-150 -60 H190 V60 H-150Z" c="bone" up={10} /><circle cx={-146} r={12} fill={K.line} /><T x={24} y={30} size={92} c={K.red}>ديكور!</T></g></g>}
      </g>
      <T x={540} y={1240} size={330 * clamp01(q) * (1 - prog(t, g - 0.4, g))} c={K.brassHi}>؟</T>
      <Plate x={540} y={510} k={up(t, r + 0.55)} w={700} h={170} size={76} ar="لاعبُ شطرنج محترف" en="A Hidden Chess Master" />
    </g>
  );
};
const How: S = ({t}) => {
  const a = L[19].start, b = L[20].start, c = L[21].start, sl = t < b ? Math.sin((t - IN[6]) * 2.6) * 150 : lerp(Math.sin((b - IN[6]) * 2.6) * 150, 0, prog(t, b, b + 0.4)), lit = up(t, b + 0.15), step = Math.floor(clamp01((t - c - 0.2) / 2.1) * 4), sub = (clamp01((t - c - 0.2) / 2.1) * 4) % 1, top = 660;
  const X = (i: number) => 330 + i * 105, at = t < c + 0.2 ? 0 : Math.min(4, step + easeInOut(clamp01(sub * 1.8)));
  return (
    <g><Room wall="greenV" floor={1390} />
      <V d={`M60 ${top} H1020 V1380 H60Z`} c="walnut" up={14} /><rect x={100} y={top + 50} width={880} height={620} fill="#150A05" {...ln} /><g opacity={0.35 + 0.65 * clamp01(lit)}><rect x={102} y={top + 52} width={876} height={616} fill={w('honey')} opacity={0.55} /></g>
      <g transform="translate(540 1290)"><path d="M-400 0 L400 0.5" stroke="url(#brassH)" strokeWidth={20} />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${-400 + i * 50} 12 v22`} stroke={K.brassLo} strokeWidth={7} />)}
        <g transform={`translate(${sl} 0)`}><V d="M-130 -60 H130 V-34 H-130Z" c="cherry" up={6} /><V d="M-100 -34 H-70 V-12 H-100Z M70 -34 H100 V-12 H70Z" c="walnut" />{[-86, 86].map((x) => <g key={x} transform={`translate(${x} -8) rotate(${sl * 2})`}><circle r={17} fill="url(#brass)" {...ln} /><path d="M-10 0 H10 M0 -10 V10" stroke={K.line} strokeWidth={3} /></g>)}
          <G y={-58} s={0.92}><Player t={t} mood={t > c ? 'flat' : 'sly'} look={t > c ? lerp(-0.5, 0.8, at / 4) : sl > 0 ? 0.8 : -0.8} l={[-150, -70]} r={t > c ? [150, -160] : [150, -70]} tilt={-Math.cos((t - IN[6]) * 2.6) * (t < b ? 4 : 0)} /></G></g></g>
      <G x={200} y={1280} s={1.15} k={up(t, b - 0.05)}><Candle t={t} lit={clamp01(lit)} h={100} /></G>{lit > 0 && <Glow x={200} y={1130} r={720 * clamp01(lit)} t={t} o={0.8} />}
      {t < b && [-1, 1].map((s) => <path key={s} d={`M${540 + s * 300} 1225 h${s * 80} m${-s * 34} -30 l${s * 34} 30 l${-s * 34} 30`} fill="none" stroke={K.brassHi} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={0.5 + 0.5 * Math.sin(t * 8 + s)} />)}
      {/* lid cut through: pieces above, iron discs on threads below */}
      <V d={`M40 ${top - 30} H1040 V${top + 24} H40Z`} c="cherry" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M${172 + i * 92} ${top - 30} h92 v20 h-92Z`} fill={w(i % 2 ? 'maple' : 'ebony')} {...ln} strokeWidth={2} />)}
      {[0, 1, 2, 3, 4].map((i) => { const on = Math.max(0, 1 - Math.abs(at - i) * 1.6) * (t > c - 0.1 ? 1 : 0), y = top + lerp(108, 48, on); return <g key={i}><path d={`M${X(i)} ${top + 24} Q${X(i) + 8 * (1 - on)} ${(top + y) / 2 + 12} ${X(i)} ${y}`} stroke={K.brassHi} strokeWidth={4} fill="none" /><circle cx={X(i)} cy={y + 14} r={17} fill="url(#brass)" {...ln} />{on > 0.6 && [26, 40].map((q) => <path key={q} d={`M${X(i) - q} ${y - 4} a${q} ${q * 0.6} 0 0 1 ${q * 2} 0`} fill="none" stroke={K.red} strokeWidth={6} opacity={on} strokeLinecap="round" />)}</g>; })}
      <g transform={`translate(${X(0) + at * 105} ${top - 34 - (sub > 0 && at < 4 && t > c + 0.2 ? Math.sin(clamp01(sub * 1.8) * Math.PI) * 46 : 0)})`}><Piece k="knight" c="bone" s={1.05} /><path d="M-26 4 H26 V14 H-26Z" fill={K.red} {...ln} strokeWidth={2} /></g><G x={850} y={top - 34}><Piece k="king" c="ebony" s={1.05} /></G><G x={215} y={top - 34}><Piece k="pawn" c="bone" s={1.05} /></G>
      <Plate x={540} y={1384} k={up(t, a + 0.25) * (t < b ? 1 : 0)} w={500} h={112} size={72} ar="كرسيٌّ منزلق" /><Plate x={540} y={1384} k={up(t, b + 0.1) * (t < c ? 1 : 0)} w={420} h={112} size={72} ar="ضوءُ شمعة" /><Plate x={540} y={1384} k={up(t, c + 0.1)} w={460} h={112} size={72} ar="مغناطيس" />
    </g>
  );
};
const LAND = ['M-300 -120 Q-220 -220 -120 -180 Q-60 -120 -120 -60 Q-160 0 -120 60 Q-80 160 -140 230 Q-200 120 -220 20 Q-300 -20 -300 -120Z', 'M60 -200 Q200 -260 330 -180 Q380 -80 300 -40 Q240 -60 200 0 Q260 60 220 170 Q160 240 130 120 Q60 40 60 -40 Q20 -120 60 -200Z', 'M430 -190 Q520 -230 620 -160 Q640 -60 540 -30 Q500 60 460 -20 Q400 -90 430 -190Z'];
const Tour: S = ({t}) => {
  const a = IN[7], f = L[23].start + 0.15, y = Math.round(lerp(1770, 1854, prog(t, L[22].start, L[23].start + 0.1, lin))), fire = prog(t, f, f + 1.2, easeOut), burnt = prog(t, f + 0.5, f + 2.2), R = 330, spin = Math.min(t, f + 0.6) - a;
  const cities: [string, number][] = [['فيينا', 0], ['باريس', 1], ['لندن', 2], ['نيويورك', 3]];
  return (
    <g><Room wall="ebony" />
      <g transform={`translate(540 ${1165 + burnt * 20})`}><circle cx={10} cy={18} r={R} fill="#0B0402" opacity={0.5} /><clipPath id="globe"><circle r={R} /></clipPath><circle r={R} fill={w('green')} {...ln} strokeWidth={6} /><g clipPath="url(#globe)">{[0, 1].map((k) => <g key={k} transform={`translate(${((spin * 110) % 1050) - 1050 * (1 - k) + 0} 0)`}>{LAND.map((d) => <path key={d} d={d} fill={w('maple')} {...ln} />)}</g>)}<path d={`M${-R} 0 H${R} M-290 -150 H290 M-290 150 H290`} stroke={K.brass} strokeWidth={4} opacity={0.7} /><ellipse rx={150} ry={R} fill="none" stroke={K.brass} strokeWidth={4} opacity={0.7} /><path d={`M0 ${-R} A${R} ${R} 0 0 1 0 ${R} Q200 0 0 ${-R}Z`} fill="#0B0402" opacity={0.25} /></g><circle r={R} fill="none" stroke="url(#brassH)" strokeWidth={14} />
        <V d={`M-60 ${R} L-120 ${R + 40} H120 L60 ${R}Z`} c="brass" />
        <g transform={`rotate(${Math.sin(t * 7) * (fire > 0 ? 0 : 2.2)}) translate(0 ${-R - 4 - Math.abs(Math.sin(t * 7)) * (fire > 0 ? 0 : 14)})`}>{[-90, 90].map((x) => <g key={x} transform={`translate(${x} -6) rotate(${t < f ? t * 300 : 0})`}><circle r={26} fill="url(#brass)" {...ln} /><path d="M-22 0 H22 M0 -22 V22" stroke={K.line} strokeWidth={5} /></g>)}<g transform="translate(0 -186) scale(0.38)"><G x={0} y={-10} s={0.92}><Bust who="turk" t={t} look={fire > 0 ? 0 : 0.7} mood={fire > 0.1 ? 'o' : 'flat'} l={[-190, -20]} r={[190, -40]} /></G><Cabinet t={t} />{burnt > 0 && <g opacity={burnt * 0.86}><path d="M-452 430 V-30 H-140 V-320 Q-110 -400 -96 -540 Q0 -640 96 -540 Q110 -400 140 -320 V-30 H452 V430Z" fill="#120806" /></g>}</g></g></g>
      {cities.map(([n, i]) => { const s = L[22].start + 0.35 + i * 0.75; return <Plate key={n} x={[190, 890, 190, 880][i]} y={[760, 790, 1330, 1330][i]} k={up(t, s) * (1 - prog(t, f, f + 0.3))} w={230} h={96} size={58} r={i % 2 ? 4 : -4} ar={n} />; })}
      <Fire t={t} k={fire} />{fire > 0 && <Glow x={540} y={1250} r={900 * fire} t={t} o={0.35} />}
      {fire > 0.2 && Array.from({length: 26}, (_, i) => { const u = ((t - f) * (0.35 + rand(i) * 0.5) + rand(i + 7)) % 1; return <circle key={i} cx={rand(i + 20) * 1080 + Math.sin(t * 3 + i) * 24} cy={1400 - u * 980} r={3 + rand(i) * 6} fill={K.glow} opacity={(1 - u) * fire} />; })}
      <Plate x={540} y={1365} w={380} h={140} size={112} ar={String(y)} />
    </g>
  );
};
const Phone: React.FC<{t: number; open?: number; inside?: React.ReactNode; children?: React.ReactNode}> = ({open = 0, inside, children}) => {
  const s = Math.cos(open * 1.95);
  return <g><V d="M-280 -470 Q-280 -510 -240 -510 H240 Q280 -510 280 -470 V470 Q280 510 240 510 H-240 Q-280 510 -280 470Z" c="ebony" up={16} s={6} /><rect x={-246} y={-440} width={492} height={860} rx={16} fill="#120805" {...ln} />{open > 0 && <g><clipPath id="ph"><rect x={-246} y={-440} width={492} height={860} rx={16} /></clipPath><g clipPath="url(#ph)">{inside}</g></g>}
    <g transform={`translate(-246 0) scale(${s} 1)`}><path d="M0 -440 H492 V420 H0Z" fill={open > 0.8 ? w('walnutV') : w('bone')} {...ln} />{s > 0 && <g transform="translate(246 0)">{children}</g>}</g><circle cy={466} r={24} fill="url(#brass)" {...ln} /></g>;
};
const Bub: React.FC<{y: number; k: number; me?: boolean; children: string}> = ({y, k, me, children}) => { const W2 = 400; return <G x={me ? 30 : -30} y={y} k={k}><V d={`M${-W2 / 2} -52 H${W2 / 2} V52 H${me ? W2 / 2 - 20 : -W2 / 2 + 50} L${me ? W2 / 2 + 6 : -W2 / 2 - 6} 82 L${me ? W2 / 2 - 60 : -W2 / 2 + 20} 52 H${-W2 / 2}Z`} c={me ? 'maple' : 'green'} up={6} /><T x={0} y={18} size={50} c={me ? K.ink : K.cream}>{children}</T></G>; };
const Today: S = ({t}) => {
  const a = L[25].start, p = prog(t, IN[8] - 0.2, IN[8] + 0.5, easeOut);
  return (
    <g><Room wall="walnutV" /><Gear x={90} y={560} r={150} n={26} a={t * 20} /><Gear x={1010} y={1220} r={170} n={28} a={-t * 18} c="cherry" />
      <G x={540} y={lerp(1700, 890, p)} r={Math.sin(t * 1.6) * 1.2}><Phone t={t}><Bub y={-330} k={up(t, a + 0.1)} me>صباح الخير!</Bub><Bub y={-170} k={up(t, a + 0.6)}>صباح النور!</Bub><Bub y={-10} k={up(t, a + 1.15)} me>إنت مين؟</Bub>{t > a + 1.7 && <g><Bub y={150} k={up(t, a + 1.7)}>. . .</Bub></g>}</Phone></G>
      <Glow x={540} y={880} r={560} t={t} o={0.25} />
    </g>
  );
};
const Ask: S = ({t}) => {
  const a = S0('ask'), o = prog(t, a + 0.9, a + 1.7, easeInOut), kn = t > a + 0.1 && t < a + 0.8 ? Math.sin(t * 50) * 5 : 0, wv = up(t, a + 1.5);
  return (
    <g><Room wall="walnutV" /><Gear x={90} y={560} r={150} n={26} a={t * 20} /><Gear x={1010} y={1220} r={170} n={28} a={-t * 18} c="cherry" />
      <G x={540 + kn} y={890}><Phone t={t} open={o} inside={<g><rect x={-246} y={-440} width={492} height={860} fill={w('honey')} /><rect x={-246} y={-440} width={492} height={860} fill="#120805" opacity={0.45} /><path d="M-246 -200 H246 M-246 60 H246" stroke={K.line} strokeWidth={5} /><g transform="translate(30 330) scale(0.98)"><Player t={t} mood="smile" look={0} l={[-120, -40]} r={wv > 0 ? [150, -330 + Math.sin(t * 12) * 26] : [130, -50]} /></g><V d="M-246 320 H246 V420 H-246Z" c="cherry" />{Array.from({length: 14}, (_, i) => <rect key={i} x={-120 + (i % 7) * 42} y={334 + Math.floor(i / 7) * 34} width={36} height={26} rx={5} fill={w('bone')} {...ln} strokeWidth={2} transform={`translate(0 ${Math.sin(t * 16 + i * 2) > 0.9 ? 5 : 0})`} />)}<G x={-190} y={318} s={0.8}><Candle t={t} h={100} /></G></g>}>
        <Bub y={-330} k={1} me>صباح الخير!</Bub><Bub y={-170} k={1}>صباح النور!</Bub><Bub y={-10} k={1} me>إنت مين؟</Bub><Bub y={150} k={1}>. . .</Bub></Phone></G>
      {o > 0 && <Glow x={350} y={1080} r={620 * o} t={t} o={0.85} />}
    </g>
  );
};

const SC: [S, string, string, number][] = [
  [Hook, 'آلةٌ تلعب الشطرنج', 'The Mechanical Turk', 92], [Inventor, 'المخترع', 'The Inventor', 108], [Turk, 'التمثالُ واللوحة', 'The Automaton', 100], [Doors, 'افتحوا الصندوق', 'Open the Cabinet', 100], [Cheat, 'نابليون يغشّ', 'Napoleon Cheats', 104],
  [Secret, 'السرّ', 'The Secret', 116], [How, 'داخلَ الصندوق', 'Inside the Box', 104], [Tour, 'أربعةٌ وثمانون عامًا', '84 Years on Tour', 92], [Today, 'آلاتُ اليوم', "Today's Machines", 104], [Ask, 'هل يوجد أحدٌ بالداخل؟', 'Is Anyone in There?', 84],
];

export const ChessMachine: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts('700 80px Amiri');
  // a gear opens like an iris on the next scene; the last pair share one set, so that cut is silent
  const LEAD = 0.3, LEN = 0.8, cur = IN.reduce((k, s, i) => (t >= s - LEAD ? i : k), 0), k = cur < 2 || cur === 9 ? 1 : prog(t, IN[cur] - LEAD, IN[cur] - LEAD + LEN, easeInOut), A = SC[Math.max(0, cur - 1)][0], B = SC[cur][0], R = lerp(20, 1420, k), turn = k * 70;
  const [, ar, en, size] = SC[cur], a = cur === 0 ? -2 : IN[cur] - 0.15, tk = prog(t, a, a + 0.4, easeOut), end = S1('ask') + 0.45, nx = 160 + (cur + (cur > 0 ? prog(t, IN[cur] - LEAD, IN[cur] + 0.3) - 1 : 0)) * (760 / 9);
  return (
    <AbsoluteFill style={{background: '#1A0D07'}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        <Defs /><clipPath id="iris"><path d={gearD(R, 18, 0.13)} transform={`translate(540 890) rotate(${turn})`} /></clipPath>
        {k < 1 && <A t={t} />}<g clipPath={k < 1 ? 'url(#iris)' : undefined}><B t={t} /></g>
        {k < 1 && <g transform={`translate(540 890) rotate(${turn})`}><path d={gearD(R, 18, 0.13)} fill="none" stroke={K.line} strokeWidth={50} strokeLinejoin="round" /><path d={gearD(R, 18, 0.13)} fill="none" stroke="url(#brass)" strokeWidth={40} strokeLinejoin="round" /></g>}
        <rect x={0} y={340} width={W} height={1120} fill="url(#spot)" />
        <V d="M-20 -20 H1100 V348 H-20Z" c="walnut" /><V d="M-20 1448 H1100 V1940 H-20Z" c="walnut" /><path d="M0 348 H1080 M0 1448 H1080" stroke={K.line} strokeWidth={22} /><path d="M0 348 H1080 M0 1448 H1080" stroke="url(#brassH)" strokeWidth={14} />
        <Plate x={540} y={210} w={900} h={212} size={100}><g opacity={tk} transform={`translate(0 ${(1 - tk) * 10})`}><T x={0} y={2} size={size * 0.88} cut>{ar}</T><text y={82} textAnchor="middle" fontFamily={AR} fontWeight={700} fontSize={42} fill="#7A2A18">{en}</text></g></Plate>
        <path d="M150 1812 L930 1812.5" stroke={K.line} strokeWidth={22} strokeLinecap="round" /><path d="M150 1812 L930 1812.5" stroke="url(#brassH)" strokeWidth={12} strokeLinecap="round" />{Array.from({length: 10}, (_, i) => <circle key={i} cx={920 - i * (760 / 9)} cy={1812} r={9} fill={K.line} />)}<g transform={`translate(${1080 - nx} 1808)`}><Piece k="pawn" c="bone" s={1.1} /></g>
      </svg>
      <Captions t={t} lines={L} y={1530} plate={K.cream} ink={K.ink} hot={K.red} border={`5px solid ${K.brass}`} />
      {t > end && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: 'Rakkas, serif', color: K.brassHi, fontSize: 118, lineHeight: 1.15, opacity: prog(t, end, end + 0.4), textShadow: `6px 7px 0 ${K.line}`}}>باعوا الهوا<div style={{fontFamily: SF.display, fontSize: 50, color: K.cream}}>@mishirytv</div></div>}
      <Ident f={f} t={t} ident={tl.ident} fps={FPS} />
      <SeasonGrain frame={f} opacity={0.12} />
    </AbsoluteFill>
  );
};
