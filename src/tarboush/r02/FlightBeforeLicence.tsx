import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import tl from '../../../tarboush/r02.json';
import {band, clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../../lib';
import {Captions, SF, SeasonGrain, Tarboosh, Title, useSeasonFonts} from '../kit';
import {Baron, Biplane, Metro, Monoplane, OldBlock, P, Raymonde, Spectator, Tower} from './art';

export const R02 = tl;
const FPS = tl.fps;
const W = 1080, H = 1920, HOR = 1160;
const L = Object.fromEntries(tl.lines.map((l) => [l.id, l])) as Record<string, (typeof tl.lines)[number]>;
const ORDER = tl.lines.map((l) => l.id);
/** Point inside a line, 0 at its first word and 1 at its last. */
const at = (id: string, k: number) => lerp(L[id].start, L[id].end, k);

/** Camera position in panels. The strip is one long poster read right to left. */
const camAt = (t: number) =>
  ORDER.reduce((acc, id, i) => {
    if (i === 0) return acc;
    if (i === 1) return acc + (t >= tl.ident.start + 0.6 ? 1 : 0);
    return acc + prog(t, L[id].start - 0.5, L[id].start + 0.35, easeInOut);
  }, 0);

const dune = (off: number, base: number, amp: number, len: number, seed: number) => {
  let d = `M0 ${H}`;
  for (let x = 0; x <= W; x += 40) {
    const u = (x - off) / len;
    d += ` L${x} ${(base + Math.sin(u + seed) * amp + Math.sin(u * 2.3 + seed * 3) * amp * 0.35).toFixed(1)}`;
  }
  return `${d} L${W} ${H}Z`;
};

const Spray: React.FC<{light?: boolean; y: number; h: number; o: number; flip?: boolean}> = ({light, y, h, o, flip}) => (
  <image
    href={staticFile(`tarboush/spray-${light ? 'light' : 'dark'}.png`)} x={0} y={0} width={W} height={h}
    preserveAspectRatio="none" opacity={o} transform={flip ? `translate(0 ${y + h}) scale(1 -1)` : `translate(0 ${y})`}
  />
);

const World: React.FC<{cam: number; t: number}> = ({cam, t}) => {
  const px = cam * W;
  return (
    <g>
      <rect width={W} height={H} fill={P.skyMid} />
      <rect width={W} height={560} fill={P.skyTop} />
      <Spray y={300} h={260} o={0.22} />
      <path d={`M0 560 Q540 ${520 + Math.sin(t * 0.3) * 8} 1080 560 V${HOR + 80} H0Z`} fill={P.skyMid} />
      <path d={`M0 860 Q540 812 1080 860 V${HOR + 80} H0Z`} fill={P.skyLow} />
      <Spray light y={600} h={260} o={0.4} />
      {[0, 1, 2, 3].map((i) => {
        const x = ((((i * 520 + px * 0.12 + t * 9) % 1900) + 1900) % 1900) - 380, y = 500 + rand(i + 3) * 210;
        return (
          <path key={i} opacity={0.85} fill={P.cream} transform={`translate(${x} ${y}) scale(${0.7 + rand(i) * 0.5})`}
            d="M0 0 Q30 -44 84 -32 Q118 -82 176 -48 Q232 -62 250 -18 Q292 -20 302 0Z" />
        );
      })}
      <path d={dune(px * 0.3, HOR - 24, 34, 330, 2)} fill={P.sandLo} />
      <path d={dune(px * 0.6, HOR + 8, 20, 260, 5)} fill={P.sandHi} />
      <path d={dune(px, HOR + 44, 12, 300, 1)} fill={P.sand} />
      <Spray y={HOR + 260} h={500} o={0.35} />
    </g>
  );
};

const Sun: React.FC<{x?: number; y?: number; r?: number}> = ({x = 540, y = 900, r = 190}) => (
  <g><circle cx={x} cy={y} r={r + 46} fill={P.sun} opacity={0.35} /><circle cx={x} cy={y} r={r} fill={P.sun} /></g>
);

const Panel: React.FC<{id: string; cam: number; children: React.ReactNode}> = ({id, cam, children}) => {
  const x = (cam - ORDER.indexOf(id)) * W;
  return Math.abs(x) >= W ? null : <g transform={`translate(${x} 0)`}>{children}</g>;
};

const place = (x: number, y: number, s = 1, r = 0) => `translate(${x} ${y}) rotate(${r}) scale(${s})`;

/** Billboard on posts, used for the calendar and the licence. */
const Board: React.FC<{y: number; w: number; h: number; children: React.ReactNode}> = ({y, w, h, children}) => (
  <g>
    {[-0.32, 0.32].map((k) => <rect key={k} x={540 + w * k - 14} y={y} width={28} height={HOR + 90 - y} fill={P.ink} />)}
    <ellipse cx={540} cy={HOR + 92} rx={w * 0.52} ry={20} fill={P.ink} opacity={0.25} />
    <g transform={`translate(540 ${y})`}>
      <rect x={-w / 2 + 16} y={16} width={w} height={h} fill={P.ink} opacity={0.35} />
      <rect x={-w / 2} width={w} height={h} fill={P.cream} />
      <rect x={-w / 2 + 14} y={14} width={w - 28} height={h - 28} fill="none" stroke={P.ink} strokeWidth={5} />
      {children}
    </g>
  </g>
);

const Txt: React.FC<{x?: number; y: number; size: number; fill?: string; children: React.ReactNode}> = ({x = 0, y, size, fill = P.ink, children}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={SF.display} fontSize={size} fill={fill}>{children}</text>
);

const SKYLINE: [number, number, number, boolean][] = [[170, 200, 2, false], [430, 270, 3, true], [700, 210, 2, false], [930, 220, 3, false]];

const Cairo: React.FC<{f: number; t: number}> = ({f, t}) => (
  <g>
    <Sun y={880} />
    {SKYLINE.map(([x, w, fl, dome], i) => {
      const k = sp(f, at('cairo', 0.2) + i * 0.5, {damping: 13}, FPS);
      return (
        <g key={i}>
          <clipPath id={`rise${i}`}><rect x={x - 200} y={400} width={400} height={HOR + 26 - 400} /></clipPath>
          <g clipPath={`url(#rise${i})`}><g transform={place(x, HOR + 26 + (1 - k) * 480)}><OldBlock w={w} floors={fl} dome={dome} tone={i % 2 ? P.cream : P.sandHi} /></g></g>
        </g>
      );
    })}
    <g transform={place(lerp(1120, 330, prog(t, at('cairo', 0), at('cairo', 1.1), (x) => x)), HOR + 110)}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${i * 150} ${Math.abs(Math.sin(f * 0.13 + i)) * -5})`}>
          <path d="M-52 -96 Q-34 -104 -22 -104 Q0 -150 24 -104 Q50 -102 58 -76 Q56 -58 40 -56 H-34 Q-56 -64 -52 -96Z" fill={P.ink} />
          <path d="M-40 -66 Q-78 -58 -82 -104 L-86 -134 Q-112 -128 -116 -138 Q-108 -156 -84 -154 Q-66 -150 -66 -128 L-62 -104 Q-58 -92 -40 -96Z" fill={P.ink} />
          {[-34, -20, 28, 42].map((x, j) => <path key={x} d={`M${x} -64 L${x + Math.sin(f * 0.13 + i + j * 1.7) * 13} 0`} stroke={P.ink} strokeWidth={9} strokeLinecap="round" />)}
          <path d="M-24 -100 Q0 -152 26 -100 L22 -80 H-20Z" fill={P.red} />
        </g>
      ))}
    </g>
  </g>
);

const BaronScene: React.FC<{f: number; t: number}> = ({f, t}) => {
  const open = sp(f, at('baron', 0.34), {damping: 16, stiffness: 120}, FPS);
  const w = 120 + open * 720, fly = prog(t, at('baron', 0.8), at('baron', 1.02), easeIn);
  return (
    <g>
      <Sun y={790} r={250} />
      <g transform={place(540, 760, 1.12)}><Baron arm={0.35 + open * 0.45} brow={sp(f, at('baron', 0.72), {}, FPS)} /></g>
      <g transform={`translate(540 ${1010 + Math.sin(t * 1.6) * 4})`}>
        <rect x={-w / 2} width={w} height={330} fill={P.cream} />
        <clipPath id="ban"><rect x={-w / 2} width={w} height={330} /></clipPath>
        <g clipPath="url(#ban)">
          <rect x={-404} y={16} width={808} height={298} fill={P.teal} />
          <circle cx={190} cy={175} r={92} fill={P.sun} />
          <Txt x={-270} y={150} size={74} fill={P.cream}>1910</Txt>
          <Txt x={-270} y={212} size={42} fill={P.sun}>AVIATION</Txt>
        </g>
        {open > 0.3 && <g transform={place(150 - fly * 1100, 160 - fly * 560, 0.62 + fly * 0.5, -4 + fly * 12)} clipPath={fly > 0 ? undefined : 'url(#banIn)'}><Biplane frame={f} /></g>}
        <clipPath id="banIn"><rect x={(-w / 2 - 150) / 0.62} y={-260} width={w / 0.62} height={540} /></clipPath>
        {[-1, 1].map((s) => <rect key={s} x={(s * w) / 2 - 20} y={-18} width={40} height={366} rx={18} fill={P.red} />)}
      </g>
    </g>
  );
};

const Week: React.FC<{f: number; t: number}> = ({f, t}) => {
  const day = 6 + Math.floor(clamp01((t - at('week', 0.2)) / (at('week', 0.52) - at('week', 0.2))) * 7);
  const roll = (i: number) => (1 - sp(f, at('week', 0.26) + i * 1.1, {damping: 18, stiffness: 70}, FPS)) * 1200;
  return (
    <g>
      <Sun x={800} y={820} r={130} />
      <g transform="translate(250 640)">
        <rect x={-130} y={-20} width={260} height={270} fill={P.cream} />
        <rect x={-130} y={-20} width={260} height={66} fill={P.red} />
        <text x={0} y={30} textAnchor="middle" fontFamily={SF.text} fontWeight={600} fontSize={42} fill={P.cream}>فبراير</text>
        <Txt y={204} size={170}>{day}</Txt>
      </g>
      <g transform={place(720 + roll(0), 985, 0.62)}><Biplane frame={f} pilot={false} /></g>
      <g transform={place(330 + roll(1), 1090, 0.78)}><Monoplane frame={f} body={P.teal} /></g>
      <g transform={place(700 + roll(2), 1262, 0.86)}><Biplane frame={f} /></g>
    </g>
  );
};

const RaymondeScene: React.FC<{f: number; t: number}> = ({f, t}) => {
  const k = sp(f, L.raymonde.start - 0.1, {damping: 17, stiffness: 90}, FPS);
  const crash = sp(f, at('raymonde', 0.62), {damping: 11, stiffness: 190}, FPS);
  const blink = [0.34, 0.9].reduce((a, q) => Math.max(a, 1 - Math.abs(t - at('raymonde', q)) / 0.1), 0);
  return (
    <g>
      {Array.from({length: 18}, (_, i) => (
        <path key={i} d="M0 0 L-70 -900 L70 -900Z" fill={P.sun} opacity={0.42 * band(Math.abs(camAt(t) - 4), 0.5, 0)} transform={`translate(540 960) rotate(${i * 20 + t * 2.2})`} />
      ))}
      <circle cx={540} cy={920} r={350} fill={P.sun} />
      <g transform={place(540 - crash * 90, 905 + (1 - k) * 700, 1.06)}>
        <Raymonde goggles={prog(t, at('raymonde', 0.42), at('raymonde', 0.5), easeInOut) * (1 - prog(t, at('raymonde', 0.86), at('raymonde', 0.93), easeInOut))} blink={clamp01(blink)} scarf={Math.sin(t * 5) * 9} />
      </g>
      <g transform={`translate(860 ${760}) scale(${crash}) rotate(${10 + Math.sin(t * 2) * 1.5})`}>
        <rect x={-138} y={-160} width={276} height={330} fill={P.cream} />
        <rect x={-114} y={-136} width={228} height={200} fill={P.skyMid} />
        <path d="M-114 40 Q0 14 114 40 V64 H-114Z" fill={P.sandLo} />
        <g transform="translate(6 -30) rotate(-52) scale(.3)"><Biplane frame={0} pilot={false} /></g>
        <text x={0} y={132} textAnchor="middle" fontFamily={SF.text} fontWeight={600} fontSize={42} fill={P.red}>يناير 1910</text>
      </g>
    </g>
  );
};

const COATS = [P.ink, P.teal, P.inkSoft, P.sandLo];
const Crowd: React.FC<{f: number; t: number}> = ({f, t}) => {
  const pass = prog(t, at('crowd', 0.38), at('crowd', 1) + 0.4, (x) => x);
  const px = lerp(1500, -520, pass);
  return (
    <g>
      <Sun x={300} y={700} r={150} />
      {pass > 0 && <g transform={place(px, 600 + Math.sin(t * 3) * 10, 1.25, -3)}><Biplane frame={f} /></g>}
      {[0, 1, 2].map((row) => (
        <g key={row}>
          {Array.from({length: 6 - row}, (_, i) => {
            const n = row * 7 + i, s = 0.78 + row * 0.3;
            const x = (i + (row % 2 ? 0.55 : 0.2)) * (1130 / (5.4 - row));
            const look = Math.max(-13, Math.min(13, (px - x) * 0.02)) * prog(t, at('crowd', 0.36), at('crowd', 0.5));
            return (
              <g key={i} transform={place(x, 1080 + row * 105 + Math.sin(t * 1.4 + n) * 3, s)}>
                <Spectator kind={Math.floor(rand(n + 11) * 4)} coat={COATS[Math.floor(rand(n + 40) * 4)]} tilt={look} />
              </g>
            );
          })}
        </g>
      ))}
      <g transform={`translate(${px + 60} 1270) scale(1.5 .5) skewX(-24)`} opacity={pass > 0 ? 0.42 : 0} fill={P.ink}>
        <rect x={-260} y={-70} width={150} height={260} /><rect x={-110} y={30} width={420} height={40} /><rect x={270} y={-30} width={80} height={150} />
      </g>
    </g>
  );
};

const Km: React.FC<{f: number; t: number; layer: 'art' | 'text'}> = ({f, t, layer}) => {
  const k = prog(t, at('km', 0.3), at('km', 0.95), easeInOut);
  const path = (u: number): [number, number] => [930 - u * 790, 1010 - Math.sin(u * Math.PI) * 330 - u * 40];
  const [x, y] = path(k), [x2, y2] = path(Math.min(1, k + 0.02));
  const ang = k < 0.98 ? (Math.atan2(y - y2, x - x2) * 180) / Math.PI : 14;
  const pts = Array.from({length: Math.floor(k * 60) + 1}, (_, i) => path(i / 60).join(',')).join(' ');
  if (layer === 'text') {
    return (
      <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', direction: 'rtl', fontFamily: SF.display, color: P.red, textShadow: `5px 6px 0 ${P.cream}`, transform: `scale(${1 + 0.12 * (1 - Math.abs(clamp01((t - at('km', 0.95)) / 0.3) * 2 - 1))})`}}>
        <span style={{fontSize: 230, lineHeight: 1}}>{Math.round(k * 20)}</span><span style={{fontSize: 96}}> كم</span>
      </div>
    );
  }
  return (
    <g>
      <Sun x={540} y={820} r={210} />
      <polyline points={pts} fill="none" stroke={P.cream} strokeWidth={12} strokeDasharray="30 22" />
      {[0, 0.25, 0.5, 0.75, 1].map((q) => (
        <g key={q} transform={`translate(${path(q)[0]} ${HOR + 50})`}>
          <rect x={-5} y={-74} width={10} height={76} fill={P.ink} />
          <path d="M0 -74 L-58 -56 L0 -38Z" fill={k >= q - 0.01 ? P.red : P.cream} />
        </g>
      ))}
      <g transform={place(x, y - 40, 0.62, ang * 0.6)}><Biplane frame={f} /></g>
    </g>
  );
};

const MONTH = ['فبراير', 'مارس'];
const Days: React.FC<{f: number; t: number}> = ({f, t}) => {
  // 10 February 1910 to 8 March 1910 is 26 days
  const run = prog(t, at('days', 0.42), at('days', 0.86), easeInOut) * 29.5; // past 26 so the last leaves clear the board
  const n = Math.min(26, Math.floor(run));
  const date = (k: number) => (10 + k <= 28 ? [10 + k, 0] : [10 + k - 28, 1]);
  const [d, m] = date(n);
  const leaf = (day: number, mon: number) => (
    <g>
      <rect x={-300} width={600} height={560} fill={P.cream} /><rect x={-300} width={600} height={128} fill={P.red} />
      <text x={0} y={94} textAnchor="middle" fontFamily={SF.text} fontWeight={600} fontSize={84} fill={P.cream} direction="rtl">{MONTH[mon]} 1910</text>
      <Txt y={450} size={380} fill={day === 8 && mon === 1 ? P.red : P.ink}>{day}</Txt>
    </g>
  );
  return (
    <g>
      <Sun x={180} y={760} r={130} />
      <Board y={560} w={690} h={650}>
        <g transform="translate(0 46)">
          {leaf(d, m)}
          {Array.from({length: 26}, (_, i) => {
            const age = (run - i - 1) / 3;
            if (age <= 0 || age >= 1) return null;
            const [dd, mm] = date(i), s = rand(i) > 0.5 ? 1 : -1;
            return (
              <g key={i} transform={`translate(${s * age * (360 + rand(i + 5) * 300)} ${-age * 260 + age * age * 900}) rotate(${s * age * 70}) scale(${1 - age * 0.35})`}>{leaf(dd, mm)}</g>
            );
          })}
        </g>
        {[-180, 180].map((x) => <rect key={x} x={x - 11} y={6} width={22} height={74} rx={11} fill={P.ink} />)}
      </Board>
      <g transform={place(880, 1330 + Math.sin(t * 2) * 2, 0.62)}><Biplane frame={0} /></g>
    </g>
  );
};

const Licence: React.FC<{f: number; t: number}> = ({f, t}) => {
  const hit = at('licence', 0.58);
  const k = prog(t, hit - 0.22, hit, easeIn);
  const shake = t > hit ? Math.sin((t - hit) * 60) * 9 * Math.exp(-(t - hit) * 9) : 0;
  return (
    <g transform={`translate(0 ${shake})`}>
      <Sun x={880} y={720} r={130} />
      <Board y={620} w={860} h={560}>
        <rect x={150} y={60} width={220} height={290} fill={P.skyMid} />
        <clipPath id="ph"><rect x={150} y={60} width={220} height={290} /></clipPath>
        <g clipPath="url(#ph)"><g transform="translate(260 205) scale(.5)"><Raymonde goggles={0} blink={0} scarf={0} /></g></g>
        <text x={-130} y={130} textAnchor="middle" fontFamily={SF.display} fontSize={78} fill={P.ink}>رخصة طيران</text>
        <Txt x={-130} y={186} size={40} fill={P.inkSoft}>PILOT LICENCE</Txt>
        <rect x={-370} y={212} width={480} height={5} fill={P.ink} />
        <text x={-130} y={288} textAnchor="middle" fontFamily={SF.text} fontWeight={600} fontSize={50} fill={P.ink}>ريموند دي لاروش</text>
        <text x={-130} y={352} textAnchor="middle" fontFamily={SF.text} fontWeight={600} fontSize={44} fill={P.inkSoft} direction="rtl">8 مارس 1910</text>
        {k > 0 && (
          <g transform={`translate(-130 452) rotate(-6) scale(${lerp(3, 0.86, k)})`} opacity={k}>
            <rect x={-230} y={-76} width={460} height={152} rx={16} fill="none" stroke={P.red} strokeWidth={13} />
            <text x={0} y={34} textAnchor="middle" fontFamily={SF.display} fontSize={104} fill={P.red}>الأولى</text>
          </g>
        )}
      </Board>
      {t > hit + 0.5 && <g transform={place(lerp(1500, -600, prog(t, hit + 0.5, L.licence.end + 0.4, (x) => x)), 560, 0.5, -3)}><Biplane frame={f} /></g>}
    </g>
  );
};

const TOWERS: [number, number, number][] = [[80, 170, 520], [250, 190, 380], [440, 170, 640], [620, 200, 450], [800, 170, 590], [980, 210, 420]];
const Now: React.FC<{f: number; t: number}> = ({f, t}) => {
  const grow = (i: number) => sp(f, at('now', 0.12) + i * 0.17, {damping: 14}, FPS);
  const ask = sp(f, at('now', 0.6), {damping: 10, stiffness: 200}, FPS);
  const road = prog(t, at('now', 0.1), at('now', 0.3), easeOut);
  return (
    <g>
      <Sun y={800} r={190} />
      {SKYLINE.map(([x, w, fl, dome], i) => <g key={i} transform={place(x, HOR + 26)}><OldBlock w={w} floors={fl} dome={dome} tone={i % 2 ? P.cream : P.sandHi} /></g>)}
      {TOWERS.map(([x, w, h], i) => (
        <g key={i}>
          <clipPath id={`tw${i}`}><rect x={x - 140} y={200} width={280} height={HOR + 60 - 200} /></clipPath>
          <g clipPath={`url(#tw${i})`}><g transform={place(x, HOR + 60 + (1 - grow(i)) * 720)}><Tower w={w} h={h} seed={i} tone={[P.sandLo, P.skyMid, P.cream, P.sandHi][i % 4]} /></g></g>
        </g>
      ))}
      <rect x={0} y={HOR + 56} width={W * road} height={800} fill={P.ink} />
      <rect x={0} y={HOR + 118} width={W * road} height={10} fill={P.sandLo} />
      {t > L.now.start + 0.36 && <g transform={place(lerp(1300, -700, prog(t, at('now', 0.28), at('now', 0.68), easeInOut)), HOR + 104)}><Metro cars={4} /></g>}
      {Array.from({length: 7}, (_, i) => {
        const x = ((i * 230 + t * 130) % 1500) - 200;
        return t > at('now', 0.24) ? (
          <g key={i} transform={place(x, HOR + 196)}>
            <path d="M-70 0 V-26 Q-66 -40 -38 -42 L-18 -70 H30 L52 -42 Q72 -40 72 -22 V0Z" fill={[P.red, P.cream, P.sun, P.teal][i % 4]} />
            <circle cx={-38} r={15} fill={P.sandLo} /><circle cx={40} r={15} fill={P.sandLo} />
          </g>
        ) : null;
      })}
      <g transform={`translate(540 850) scale(${ask}) rotate(${Math.sin(t * 2.4) * 2})`}>
        <path d="M-230 -170 H230 Q270 -170 270 -130 V100 Q270 140 230 140 H60 L-10 226 L-14 140 H-230 Q-270 140 -270 100 V-130 Q-270 -170 -230 -170Z" fill={P.cream} stroke={P.ink} strokeWidth={10} />
        <Txt y={84} size={270} fill={P.red}>؟</Txt>
      </g>
    </g>
  );
};

const Hook: React.FC<{t: number}> = ({t}) => (
  <g>
    <Sun y={860} r={250} />
    <g transform={place(250, HOR + 30, 0.7)}><OldBlock w={260} floors={2} dome /></g>
    <g transform={place(880, HOR + 30, 0.7)}><OldBlock w={220} floors={2} /></g>
  </g>
);

/** The plane that flies out of the printed poster, and the licence it does not have yet. */
const HookFront: React.FC<{f: number; t: number}> = ({f, t}) => {
  const out = prog(t, at('hook', 0.3), at('hook', 0.5), easeIn);
  const card = sp(f, at('hook', 0.52), {damping: 11, stiffness: 120}, FPS);
  const empty = sp(f, at('hook', 0.68), {damping: 10, stiffness: 210}, FPS);
  const push = prog(t, 0, at('hook', 0.3), easeOut);
  return (
    <g>
      <g transform={place(lerp(590, 520, push) - out * 2300, lerp(860, 830, push) + Math.sin(t * 3.4) * 9 - out * 260, lerp(1.2, 1.5, push) + out * 0.9, -5)}><Biplane frame={f} /></g>
      {t > at('hook', 0.5) && (
        <g transform={`translate(540 ${lerp(-500, 850, card)}) rotate(${Math.sin((t - at('hook', 0.5)) * 3) * 5 * Math.exp(-(t - at('hook', 0.5)) * 0.7)})`}>
          <rect x={-316} y={-214} width={660} height={456} fill={P.ink} opacity={0.35} />
          <rect x={-330} y={-230} width={660} height={456} fill={P.cream} />
          <rect x={-312} y={-212} width={624} height={420} fill="none" stroke={P.ink} strokeWidth={6} />
          <text x={-70} y={-116} textAnchor="middle" fontFamily={SF.display} fontSize={86} fill={P.ink}>رخصة طيران</text>
          <rect x={132} y={-180} width={156} height={196} fill="none" stroke={P.inkSoft} strokeWidth={6} strokeDasharray="16 12" />
          {[-60, -10, 40].map((y) => <rect key={y} x={-280} y={y} width={y === 40 ? 260 : 380} height={10} fill={P.sandLo} />)}
          <g transform={`translate(0 130) rotate(-7) scale(${empty})`}>
            <rect x={-230} y={-60} width={460} height={118} rx={14} fill={P.cream} stroke={P.red} strokeWidth={12} />
            <text x={0} y={28} textAnchor="middle" fontFamily={SF.display} fontSize={86} fill={P.red}>لم تصدر بعد</text>
          </g>
        </g>
      )}
    </g>
  );
};

const Ident: React.FC<{f: number; t: number}> = ({f, t}) => {
  const {start, end} = tl.ident;
  const k = prog(t, start - 0.35, start + 0.1, easeInOut) - prog(t, end - 0.15, end + 0.3, easeInOut);
  if (k <= 0) return null;
  const pop = sp(f, start - 0.05, {damping: 10, stiffness: 190, mass: 0.7}, FPS);
  const txt = prog(t, start + 0.15, start + 0.6, easeOut), out = prog(t, end - 0.2, end, easeIn);
  return (
    <AbsoluteFill style={{clipPath: `circle(${k * 1180}px at 540px 880px)`, background: P.red}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        {Array.from({length: 20}, (_, i) => <path key={i} d="M0 0 L-90 -1500 L90 -1500Z" fill="#9C1B19" transform={`translate(540 880) rotate(${i * 18 + t * 10})`} />)}
        <circle cx={540} cy={800} r={300 * pop} fill={P.sun} />
        <g transform={place(540, 800, 1.35 * pop * (1 - out), (1 - pop) * -20)}><Tarboosh swing={Math.sin((t - start) * 7) * 16 * Math.exp(-(t - start) * 1.1)} dark={P.ink} /></g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1130, textAlign: 'center', fontFamily: SF.display, opacity: 1 - out, transform: `translateY(${(1 - txt) * 60}px)`, clipPath: `inset(-20% 0 ${(1 - txt) * 100 - 20}% 0)`}}>
        <div style={{fontSize: 170, lineHeight: 1.1, color: P.cream, textShadow: `7px 8px 0 ${P.ink}`}}>زمن الطربوش</div>
        <div style={{fontSize: 60, letterSpacing: 3, color: P.sun}}>The Tarboosh Era</div>
      </div>
    </AbsoluteFill>
  );
};

type T = [string, string, string, number, number, number?];
const TITLES: T[] = [
  ['hook', 'الطيرانُ قبل الرخصة', 'Before the Licence', -1, 1.02, 118],
  ['cairo', 'القاهرة، فبراير 1910', 'Cairo', 0.02, 1.02],
  ['baron', 'البارون إمبان', 'Baron Empain', 0.12, 1.02, 128],
  ['week', 'أسبوع الطيران الكبير', 'Great Aviation Week', 0.02, 1.02],
  ['raymonde', 'ريموند دي لاروش', 'Raymonde de Laroche', 0.14, 1.02, 124],
  ['km', '20 كيلومترًا', '20 km', 0.3, 1.04, 128],
  ['days', '26 يومًا', '26 Days', 0.3, 1.02, 150],
  ['licence', 'أول رخصة طيران لامرأة', "First Woman's Pilot Licence", 0.36, 1.02, 108],
  ['now', 'أين نحن الآن؟', 'Where Are We?', 0.56, 1.6, 140],
];

export const FlightBeforeLicence: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  useSeasonFonts();
  const cam = camAt(t);
  const inHook = t < tl.ident.start + 0.6;
  // the poster starts with a wide printed margin that the plane breaks through
  const m = inHook ? lerp(92, 78, prog(t, 0, 3, easeOut)) : 34;
  const end = sp(f, L.now.end + 0.25, {damping: 13}, FPS);
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <AbsoluteFill style={{clipPath: `inset(${m}px)`}}>
        <svg viewBox={`0 0 ${W} ${H}`}>
          <World cam={cam} t={t} />
          <Panel id="hook" cam={cam}><Hook t={t} /></Panel>
          <Panel id="cairo" cam={cam}><Cairo f={f} t={t} /></Panel>
          <Panel id="baron" cam={cam}><BaronScene f={f} t={t} /></Panel>
          <Panel id="week" cam={cam}><Week f={f} t={t} /></Panel>
          <Panel id="raymonde" cam={cam}><RaymondeScene f={f} t={t} /></Panel>
          <Panel id="crowd" cam={cam}><Crowd f={f} t={t} /></Panel>
          <Panel id="km" cam={cam}><Km f={f} t={t} layer="art" /></Panel>
          <Panel id="days" cam={cam}><Days f={f} t={t} /></Panel>
          <Panel id="licence" cam={cam}><Licence f={f} t={t} /></Panel>
          <Panel id="now" cam={cam}><Now f={f} t={t} /></Panel>
        </svg>
      </AbsoluteFill>
      <div style={{position: 'absolute', inset: m + 14, border: `5px solid ${P.cream}`}} />
      {t > at('km', 0.25) && t < L.km.end + 0.05 && <Km f={f} t={t} layer="text" />}
      {inHook && <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`}><HookFront f={f} t={t} /></svg></AbsoluteFill>}
      {TITLES.map(([id, ar, en, a, b, size]) => (
        <Title key={id} t={t} a={at(id, a)} b={at(id, b)} ar={ar} en={en} y={170} size={size} color={P.cream} shade={P.ink} enColor={P.sun} />
      ))}
      <Captions t={t} lines={tl.lines} y={1440} plate={P.cream} ink={P.ink} />
      {t > L.now.end + 0.2 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1420, textAlign: 'center', fontFamily: SF.display, transform: `translateY(${(1 - end) * 80}px)`, opacity: clamp01(end)}}>
          <div style={{fontSize: 84, color: P.cream}}>زمن الطربوش</div>
          <div style={{fontSize: 44, color: P.sun}}>@mishirytv</div>
        </div>
      )}
      <Ident f={f} t={t} />
      <SeasonGrain frame={f} />
    </AbsoluteFill>
  );
};
