import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile} from 'remotion';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, sp} from '../lib';
import '@fontsource/lalezar/arabic-400.css';
import '@fontsource/lalezar/latin-400.css';
import '@fontsource/el-messiri/arabic-600.css';
import '@fontsource/el-messiri/latin-600.css';

/** Season-wide pieces: the one constant colour, fonts, grain, ident and captions. */
export const RED = '#B3231F';
const GOLD = '#F2A541', CREAM = '#F8ECCF', INK = '#3B2420';
export const SF = {display: 'Lalezar, sans-serif', text: '"El Messiri", sans-serif'};

export type Part = {start: number; end: number; text: string};
/** `parts` are the phrases measured on the recording; drafts without a voice don't have them. */
export type Line = {id: string; start: number; end: number; text: string; parts?: Part[]};

const weight = (text: string) => text.split(' ').reduce((a, w) => a + w.length + 2, 0);

/** Time at fraction k of a line's text. Follows the recorded phrases, so a cue stays on its word. */
export const lineAt = (l: Line, k: number) => {
  if (!l.parts || k <= 0 || k >= 1) return lerp(l.start, l.end, k);
  const total = weight(l.text);
  let left = k * total;
  for (const p of l.parts) {
    const w = weight(p.text);
    if (left <= w) return lerp(p.start, p.end, left / w);
    left -= w;
  }
  return l.end;
};

export const useSeasonFonts = (extra?: string) => {
  const [handle] = useState(() => delayRender('season fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load('400 80px Lalezar', 'زمن'),
      document.fonts.load('400 80px Lalezar', 'Era'),
      document.fonts.load('600 40px "El Messiri"', 'زمن'),
      document.fonts.load('600 40px "El Messiri"', 'Era'),
      ...(extra ? ['زمن 1919', 'Era'].map((x) => document.fonts.load(extra, x)) : []),
    ]).then(() => continueRender(handle));
  }, [handle, extra]);
};

/** Light film grain, on twos, from pre-rendered tiles. */
export const SeasonGrain: React.FC<{frame: number; opacity?: number}> = ({frame, opacity = 0.32}) => (
  <AbsoluteFill style={{opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
    <Img
      src={staticFile(`tarboush/grain${Math.floor(frame / 2) % 4}.png`)}
      style={{width: '100%', height: '100%'}}
    />
  </AbsoluteFill>
);

/** The season's mark. `swing` is the tassel angle in degrees. */
export const Tarboosh: React.FC<{swing?: number; dark: string}> = ({swing = 0, dark}) => (
  <g>
    <path d="M-120 130 L-88 -110 Q0 -140 88 -110 L120 130 Q0 172 -120 130Z" fill={RED} />
    <path d="M30 -124 Q62 -120 88 -110 L120 130 Q92 145 56 152Z" fill={dark} opacity={0.35} />
    <ellipse cx={0} cy={-112} rx={88} ry={21} fill="#C93A2E" />
    <g transform={`translate(0 -114) rotate(${swing})`}>
      <path d="M0 0 Q60 -14 104 34" stroke={dark} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M94 30 L86 128 L104 122 L112 132 L124 122 L134 126 L116 28Z" fill={dark} />
    </g>
  </g>
);

const WORDS_PER_CARD = 5, MAX_CHARS = 36;

/** Spoken line, word by word. Times are spread by word length inside the line. */
export const Captions: React.FC<{t: number; lines: Line[]; y: number; plate: string; ink: string; hot?: string; border?: string}> = ({
  t, lines, y, plate, ink, hot = RED, border,
}) => {
  const line = lines.find((l) => t >= l.start - 0.05 && t < l.end + 0.22);
  if (!line) return null;
  const words = line.text.split(' ');
  const total = weight(line.text);
  let acc = 0;
  const at = words.map((w) => {
    const s = lineAt(line, acc / total);
    acc += w.length + 2;
    return s;
  });
  const now = at.reduce((k, s, i) => (t >= s ? i : k), 0);
  // break at punctuation when there is enough on the card, otherwise at the word limit
  const starts = words.reduce<number[]>((acc, _, i) => {
    const len = i - acc[acc.length - 1];
    const stop = i > 0 && /[.،؟!:]$/.test(words[i - 1]);
    const chars = words.slice(acc[acc.length - 1], i + 1).join(' ').length;
    const orphan = i === words.length - 1 && chars <= MAX_CHARS;
    return i > 0 && !orphan && (len >= WORDS_PER_CARD || chars > MAX_CHARS || (stop && len >= 2)) ? [...acc, i] : acc;
  }, [0]);
  const card = starts.reduce((k, s, i) => (now >= s ? i : k), 0);
  const from = starts[card], until = starts[card + 1] ?? words.length;
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top: y, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          direction: 'rtl', background: plate, border, color: ink, padding: '10px 34px 14px',
          fontFamily: SF.text, fontWeight: 600, whiteSpace: 'nowrap', lineHeight: 1.45,
          fontSize: Math.min(54, 1800 / words.slice(from, until).join(' ').length), textAlign: 'center',
        }}
      >
        {words.slice(from, until).map((w, i) => (
          <span
            key={from + i}
            style={{
              opacity: t >= at[from + i] - 0.02 ? 1 : 0.42,
              color: from + i === now ? hot : ink,
            }}
          >
            {w}{' '}
          </span>
        ))}
      </div>
    </div>
  );
};

/** Fusha title with its English term. */
export const Title: React.FC<{
  t: number; a: number; b: number; ar: string; en: string; y: number;
  color: string; shade: string; enColor: string; size?: number; font?: string; weight?: number; gap?: number;
}> = ({t, a, b, ar, en, y, color, shade, enColor, size = 112, font = SF.display, weight = font === SF.display ? 400 : 700, gap = 20}) => {
  if (t < a || t > b) return null;
  const k = prog(t, a, a + 0.7, easeOut);
  const k2 = prog(t, a + 0.18, a + 0.85, easeOut);
  const out = prog(t, b - 0.35, b, easeIn);
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: y, textAlign: 'center', opacity: 1 - out}}>
      <div
        style={{
          direction: 'rtl', whiteSpace: 'nowrap', fontFamily: font, fontWeight: weight, fontSize: size, lineHeight: 1.16, color,
          textShadow: shade === 'none' ? undefined : `6px 7px 0 ${shade}`, clipPath: `inset(-20% 0 ${(1 - k) * 120 - 20}% 0)`,
          transform: `translateY(${(1 - k) * 50 - out * 40}px)`,
        }}
      >
        {ar}
      </div>
      <div
        style={{
          fontFamily: font, fontWeight: weight, fontSize: 48, letterSpacing: 2, color: enColor, marginTop: gap,
          opacity: clamp01(k2 * 1.4), transform: `translateY(${(1 - k2) * 24 - out * 40}px)`,
        }}
      >
        {en}
      </div>
    </div>
  );
};

/** Season ident, 1.5 s; off when the timeline says card: false (every reel after the first). It irises out of and back into the picture. */
export const Ident: React.FC<{f: number; t: number; fps: number; ident: {start: number; end: number; card?: boolean}}> = ({f, t, fps, ident}) => {
  const {start, end} = ident;
  const k = prog(t, start - 0.35, start + 0.1, easeInOut) - prog(t, end - 0.15, end + 0.3, easeInOut);
  if (k <= 0 || ident.card === false) return null;
  const pop = sp(f, start - 0.05, {damping: 10, stiffness: 190, mass: 0.7}, fps);
  const txt = prog(t, start + 0.15, start + 0.6, easeOut), out = prog(t, end - 0.2, end, easeIn);
  return (
    <AbsoluteFill style={{clipPath: `circle(${k * 1180}px at 540px 880px)`, background: RED}}>
      <svg viewBox={`0 0 1080 1920`}>
        {Array.from({length: 20}, (_, i) => <path key={i} d="M0 0 L-90 -1500 L90 -1500Z" fill="#9C1B19" transform={`translate(540 880) rotate(${i * 18 + t * 10})`} />)}
        <circle cx={540} cy={800} r={300 * pop} fill={GOLD} />
        <g transform={`translate(540 800) rotate(${(1 - pop) * -20}) scale(${1.35 * pop * (1 - out)})`}><Tarboosh swing={Math.sin((t - start) * 7) * 16 * Math.exp(-(t - start) * 1.1)} dark={INK} /></g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1130, textAlign: 'center', fontFamily: SF.display, opacity: 1 - out, transform: `translateY(${(1 - txt) * 60}px)`, clipPath: `inset(-20% 0 ${(1 - txt) * 100 - 20}% 0)`}}>
        <div style={{fontSize: 170, lineHeight: 1.1, color: CREAM, textShadow: `7px 8px 0 ${INK}`}}>زمن الطربوش</div>
        <div style={{fontSize: 60, letterSpacing: 3, color: GOLD}}>The Tarboosh Era</div>
      </div>
    </AbsoluteFill>
  );
};

/** One of three tooth textures as a mask. All three sit in one strip that slides, because swapping
 *  the mask's url leaves the layer blank for a frame whenever the new image isn't decoded yet. */
export const toothMask = (name: 'chalk' | 'lino', i: number): React.CSSProperties => {
  const url = `url(${staticFile(`tarboush/${name}-strip.png`)})`, position = `0px ${-1920 * (i % 3)}px`;
  return {WebkitMaskImage: url, maskImage: url, maskSize: '1080px 5760px', WebkitMaskSize: '1080px 5760px', maskPosition: position, WebkitMaskPosition: position};
};
