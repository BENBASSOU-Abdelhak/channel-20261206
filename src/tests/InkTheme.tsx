import React, { createContext, useContext } from "react";
import { random } from "remotion";
import { FONTS } from "./fonts";
import { H, PersonProps, DogProps, Theme, W, ip, pop, useTime, Variant } from "./common";

// Style 2: ink & pencil sketchbook. Black hand-drawn lines on off-white paper,
// a single red accent, lines that "boil" (redrawn every 3 frames), and every
// scene draws itself in like a pen on paper.
const fontFamily = FONTS.ink;
const INK = "#1C1B1A";
const RED = "#D7263D";
const PAPER = "#F6F1E6";
const FADE = "#B9B3A8";

// Draw-on progress for the current scene (0..1), shared through context.
const DrawCtx = createContext(1);
const useDraw = () => useContext(DrawCtx);

// Stroke props that reveal a path as if drawn. pathLength=1 normalises length.
const drawn = (d: number, delay = 0) => {
  const p = Math.max(0, Math.min(1, (d - delay) / Math.max(0.0001, 1 - delay)));
  return { pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p } as const;
};

const Line: React.FC<React.SVGProps<SVGPathElement> & { delay?: number; w?: number; col?: string }> = ({ delay = 0, w = 6, col = INK, ...rest }) => {
  const d = useDraw();
  return <path fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...drawn(d, delay)} {...rest} />;
};

const Boil: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { step } = useTime();
  return <g filter={`url(#boil${Math.floor(step / 3) % 3})`}>{children}</g>;
};

const hairPath: Record<Variant, string> = {
  you: "M-50,-282 Q-46,-330 0,-330 Q46,-330 52,-284 M-50,-282 L-38,-300 L-26,-288 L-12,-306 L2,-290 L16,-308 L30,-292 L52,-284",
  mom: "M-52,-266 Q-58,-328 0,-328 Q58,-328 52,-266 M-22,-326 Q0,-372 22,-326",
  p1: "M-54,-200 Q-64,-330 0,-332 Q64,-330 54,-200",
  p2: "M-48,-290 Q0,-312 48,-290",
  p3: "M-56,-300 q10,-30 28,-18 q8,-30 30,-12 q16,-26 30,-4 q22,-14 24,18",
  p4: "M-54,-286 Q-50,-334 0,-334 Q50,-334 54,-286 Z M20,-290 L84,-286",
};

const Person: React.FC<PersonProps> = ({ x, y, s, variant: v, mood = "neutral", grey = 0, look = 0, phone, walk, faceHidden = 0, opacity = 1 }) => {
  const col = grey > 0.5 ? FADE : INK;
  const dash = grey > 0.5 ? "10 14" : undefined;
  const legSwing = walk !== undefined ? Math.sin(walk * Math.PI * 2) * 18 : 0;
  const ex = look * 7;
  const props = { col, strokeDasharray: dash } as const;
  const { s: t } = useTime();
  const dr = useDraw();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity * (1 - grey * 0.4)}>
      <Boil>
        {/* legs */}
        <g transform={`rotate(${legSwing} -16 -92)`}>
          <Line d="M-16,-92 L-18,-4 L-44,-2" {...props} delay={0.3} />
        </g>
        <g transform={`rotate(${-legSwing} 16 -92)`}>
          <Line d="M16,-92 L18,-4 L44,-2" {...props} delay={0.3} />
        </g>
        {/* body: a soft sack shape, white-filled so it hides what is behind */}
        <path d="M-56,-206 Q0,-232 56,-206 Q72,-150 62,-88 Q0,-74 -62,-88 Q-72,-150 -56,-206 Z" fill={PAPER} opacity={dr} />
        <Line d="M-56,-206 Q0,-232 56,-206 Q72,-150 62,-88 Q0,-74 -62,-88 Q-72,-150 -56,-206 Z" {...props} delay={0.15} />
        {/* hatching under the arm for a sketchbook feel */}
        <Line d="M-40,-120 l20,-20 M-40,-104 l30,-30 M-34,-92 l30,-30" w={3} {...props} delay={0.6} />
        {/* arms */}
        <Line d="M-56,-196 Q-82,-150 -74,-104" {...props} delay={0.4} />
        {phone ? (
          <>
            <Line d="M56,-196 Q92,-230 62,-262" {...props} delay={0.4} />
            <rect x={40} y={-304} width={32} height={58} rx={8} fill={PAPER} stroke={col} strokeWidth={6} opacity={dr} />
          </>
        ) : (
          <Line d="M56,-196 Q82,-150 74,-104" {...props} delay={0.4} />
        )}
        {/* head */}
        <circle cx={0} cy={-268} r={54} fill={PAPER} opacity={dr} />
        <Line d="M0,-322 A54,54 0 1 1 -0.1,-322" {...props} />
        <Line d={hairPath[v]} {...props} delay={0.2} />
        {/* face */}
        <g>
          {mood === "shock" ? (
            <>
              <circle cx={-18 + ex} cy={-272} r={10} fill="none" stroke={col} strokeWidth={5} />
              <circle cx={18 + ex} cy={-272} r={10} fill="none" stroke={col} strokeWidth={5} />
              <ellipse cx={0} cy={-236} rx={9} ry={13} fill="none" stroke={col} strokeWidth={5} />
            </>
          ) : (
            <>
              <circle cx={-18 + ex} cy={-272} r={6} fill={col} />
              <circle cx={18 + ex} cy={-272} r={6} fill={col} />
              {mood === "happy" && <Line d="M-18,-246 Q0,-228 18,-246" w={5} {...props} delay={0.5} />}
              {mood === "neutral" && <Line d="M-12,-240 L12,-240" w={5} {...props} delay={0.5} />}
              {mood === "confused" && <Line d="M-16,-238 q8,-8 16,0 q8,8 16,0 M-30,-292 L-8,-286 M8,-290 L30,-298" w={5} {...props} />}
            </>
          )}
        </g>
        {/* scribble that crosses the face out */}
        {faceHidden > 0 && (
          <path
            d="M-44,-300 L40,-290 L-46,-276 L44,-266 L-42,-252 L46,-242 L-40,-230 L38,-222 L-30,-214"
            fill="none"
            stroke={INK}
            strokeWidth={9}
            strokeLinejoin="round"
            {...drawn(faceHidden)}
          />
        )}
      </Boil>
      {faceHidden > 0.6 && (
        <text x={110} y={-300} fontFamily={fontFamily} fontWeight={700} fontSize={110} fill={RED} opacity={ip(t, [12.75, 12.95], [0, 1])}>
          ?
        </text>
      )}
    </g>
  );
};

const Dog: React.FC<DogProps> = ({ x, y, s, flip, sniff, tilt = 0 }) => {
  const { s: t } = useTime();
  const wag = Math.sin(t * 22) * 20;
  const bob = sniff ? Math.sin(t * 30) * 5 : 0;
  const dr = useDraw();
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Boil>
        <Line d="M-56,-56 L-58,-2 M-30,-56 L-28,-2 M28,-56 L30,-2 M52,-56 L50,-2" delay={0.3} />
        <g transform={`rotate(${wag - 20} -80 -84)`}>
          <Line d="M-80,-84 Q-110,-110 -128,-96" delay={0.5} />
        </g>
        <path d="M-82,-80 Q-80,-122 -6,-120 Q72,-120 74,-80 Q72,-44 -6,-46 Q-80,-44 -82,-80 Z" fill={PAPER} opacity={dr} />
        <Line d="M-82,-80 Q-80,-122 -6,-120 Q72,-120 74,-80 Q72,-44 -6,-46 Q-80,-44 -82,-80 Z" />
        <Line d="M-50,-100 l14,-14 M-34,-98 l14,-14 M-18,-96 l14,-14" w={3} delay={0.6} />
        <g transform={`translate(80 ${-124 + bob}) rotate(${tilt})`}>
          <circle cx={0} cy={0} r={40} fill={PAPER} opacity={dr} />
          <Line d="M0,-40 A40,40 0 1 1 -0.1,-40" />
          <Line d="M-26,-30 Q-56,-6 -40,34" delay={0.3} />
          <Line d="M24,6 Q60,4 62,20 Q58,34 26,32" delay={0.35} />
          <circle cx={62} cy={14} r={sniff ? 9 + Math.abs(bob) : 8} fill={INK} />
          <circle cx={8} cy={-8} r={6} fill={INK} />
        </g>
        {/* the single red accent: the collar */}
        <Line d="M46,-112 Q60,-90 54,-66" w={12} col={RED} delay={0.5} />
      </Boil>
    </g>
  );
};

const Defs: React.FC = () => (
  <defs>
    {[0, 1, 2].map((i) => (
      <filter key={i} id={`boil${i}`} x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={i * 7 + 3} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={4.5} />
      </filter>
    ))}
    <filter id="inkgrain">
      <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={3} seed={11} />
      <feColorMatrix type="saturate" values="0" />
    </filter>
  </defs>
);

const Background: React.FC<{ scene: string }> = ({ scene }) => {
  const street = scene === "title" || scene === "seen" || scene === "dog" || scene === "smell";
  const room = scene === "call" || scene === "answer" || scene === "leave";
  return (
    <g>
      <rect width={W} height={H} fill={PAPER} />
      {/* faint sketchbook ruling */}
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={i} x1={0} x2={W} y1={80 + i * 74} y2={80 + i * 74} stroke="#C9D6E3" strokeWidth={2} opacity={0.5} />
      ))}
      <Boil>
        <Line d="M-20,935 Q480,925 960,938 T1940,930" w={5} delay={0} />
        {room && (
          <>
            <Line d="M180,190 h300 v250 h-300 Z M330,190 v250 M180,315 h300" w={5} delay={0.2} />
            <Line d="M1400,230 h180 v130 h-180 Z" w={5} delay={0.3} />
            {scene === "answer" && <Line d="M960,40 L966,300 L954,560 L962,900" w={4} delay={0.1} strokeDasharray="14 18" />}
          </>
        )}
        {street && (
          <>
            <Line d="M60,935 V420 H300 V935 M360,935 V340 H560 V935 M1340,935 V380 H1560 V935 M1620,935 V300 H1860 V935" w={5} delay={0.1} />
            <Line d="M100,480 h40 v50 h-40 Z M200,480 h40 v50 h-40 Z M400,400 h40 v50 h-40 Z M1380,440 h40 v50 h-40 Z M1680,360 h40 v50 h-40 Z M1760,360 h40 v50 h-40 Z" w={4} delay={0.4} />
            <Line d="M1560,170 q30,-40 60,0 q30,-40 60,0" w={4} delay={0.5} />
          </>
        )}
      </Boil>
    </g>
  );
};

const SceneWrap: React.FC<{ enter: number; children: React.ReactNode }> = ({ enter, children }) => (
  // No slide or cut effect: the scene draws itself in. Draw takes ~0.5 s.
  <DrawCtx.Provider value={Math.min(1, enter * 1.6)}>{children}</DrawCtx.Provider>
);

const Door: React.FC<{ x: number; y: number; s: number; open: number }> = ({ x, y, s, open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Boil>
      <rect x={-90} y={-330} width={180} height={330} fill="#E4DED2" />
      <Line d="M-90,0 V-330 H90 V0" />
      <g transform={`translate(-90 0) scale(${0.1 + 0.9 * (1 - open)} 1)`}>
        <rect x={0} y={-330} width={180} height={330} fill={PAPER} stroke={INK} strokeWidth={6} />
        <circle cx={150} cy={-160} r={9} fill={INK} />
      </g>
    </Boil>
  </g>
);

const Bubble: React.FC<{ x: number; y: number; s: number; torn: number }> = ({ x, y, s, torn }) => (
  // Erased: an eraser sweeps across the bubble, leaving a grey smudge.
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Boil>
      <path d="M-140,0 q-20,-90 70,-100 q40,-60 120,-20 q90,-20 100,60 q60,60 -20,110 q-30,60 -120,30 q-80,30 -120,-20 q-70,-10 -30,-60 Z" fill={PAPER} />
      <Line d="M-140,0 q-20,-90 70,-100 q40,-60 120,-20 q90,-20 100,60 q60,60 -20,110 q-30,60 -120,30 q-80,30 -120,-20 q-70,-10 -30,-60 Z" w={5} />
      <Line d="M-60,140 a14,14 0 1 1 0.1,0 M-90,190 a8,8 0 1 1 0.1,0" w={4} delay={0.4} />
      <g opacity={1 - torn}>
        <Line d="M0,-50 A40,40 0 1 1 -0.1,-50" w={5} />
        <Line d="M-38,-22 L-28,-40 L-16,-28 L-2,-44 L12,-30 L26,-44 L38,-22" w={4} />
        <circle cx={-12} cy={-8} r={5} fill={INK} />
        <circle cx={12} cy={-8} r={5} fill={INK} />
        <Line d="M-12,10 Q0,22 12,10" w={4} />
      </g>
      {torn > 0 && torn < 1 && (
        <g transform={`translate(${-80 + torn * 160} ${Math.sin(torn * 20) * 18})`}>
          <rect x={-34} y={-20} width={68} height={44} rx={8} fill="#F2A7B0" stroke={INK} strokeWidth={5} transform="rotate(-20)" />
        </g>
      )}
      {torn > 0 && <ellipse cx={0} cy={-10} rx={60 * torn} ry={30 * torn} fill={FADE} opacity={0.25 * torn} />}
    </Boil>
  </g>
);

const Rings: React.FC<{ x: number; y: number; amount: number }> = ({ x, y, amount }) => {
  const { s } = useTime();
  return (
    <g transform={`translate(${x} ${y})`} opacity={amount}>
      <Boil>
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M${20 + i * 32},${-46 - i * 20} Q${56 + i * 40},0 ${20 + i * 32},${46 + i * 20}`}
            stroke={i === 1 ? RED : INK}
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
            opacity={(Math.floor(s * 6) + i) % 3 === 0 ? 0.25 : 1}
          />
        ))}
      </Boil>
    </g>
  );
};

const Emote: React.FC<{ x: number; y: number; s: number; kind: "?" | "!" | "♥"; appear: number }> = ({ x, y, s, kind, appear }) => {
  const { s: t } = useTime();
  const sc = pop(t, appear);
  if (sc <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sc})`}>
      <Boil>
        {kind === "♥" ? (
          <path d="M0,36 C-64,-8 -46,-64 0,-32 C46,-64 64,-8 0,36 Z" fill="none" stroke={RED} strokeWidth={7} strokeLinejoin="round" />
        ) : (
          <text y={34} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={140} fill={RED}>
            {kind}
          </text>
        )}
      </Boil>
    </g>
  );
};

const Scent: React.FC<{ from: [number, number]; to: [number, number]; progress: number }> = ({ from, to, progress }) => {
  const { s } = useTime();
  return (
    <Boil>
      {[0, 1, 2].map((i) => {
        const off = (i - 1) * 40;
        const mx = (from[0] + to[0]) / 2;
        const my = (from[1] + to[1]) / 2 + off;
        const wob = Math.sin(s * 5 + i) * 30;
        return (
          <path
            key={i}
            d={`M${from[0]},${from[1] + off} Q${mx - 140},${my - 110 + wob} ${mx},${my} T${to[0]},${to[1] + off * 0.3}`}
            stroke={RED}
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
            {...drawn(progress)}
          />
        );
      })}
      {[0.3, 0.55, 0.8].map((p, i) =>
        progress > p ? (
          <text key={i} x={from[0] + (to[0] - from[0]) * p} y={from[1] - 90 + (to[1] - from[1]) * p + random(`sn${i}`) * 30} fontFamily={fontFamily} fontSize={60} fill={RED}>
            ~
          </text>
        ) : null,
      )}
    </Boil>
  );
};

const Caption: React.FC<{ text: string; at: number; y?: number; size?: number }> = ({ text, at, y = 170, size = 100 }) => {
  const { s } = useTime();
  if (s < at) return null;
  // Handwritten text "writes" itself letter by letter, then a red underline is drawn.
  const shown = Math.ceil(ip(s, [at, at + 0.04 * text.length], [0, text.length], (t) => t));
  const under = ip(s, [at + 0.04 * text.length, at + 0.04 * text.length + 0.25], [0, 1]);
  const w = text.length * size * 0.5;
  return (
    <g transform={`translate(960 ${y}) rotate(-1.5)`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={size * 1.4} fill={INK}>
        {text.slice(0, shown)}
        <tspan opacity={0}>{text.slice(shown)}</tspan>
      </text>
      <Boil>
        <path d={`M${-w / 2},${size * 0.28} Q0,${size * 0.4} ${w / 2},${size * 0.22}`} stroke={RED} strokeWidth={8} fill="none" strokeLinecap="round" {...drawn(under)} />
      </Boil>
    </g>
  );
};

const Overlay: React.FC = () => <rect width={W} height={H} filter="url(#inkgrain)" opacity={0.1} style={{ mixBlendMode: "multiply" }} />;

export const InkTheme: Theme = {
  id: "ink",
  step: (f) => f, // smooth 30 fps motion; only the line boil is stepped
  Defs,
  Background,
  SceneWrap,
  Person,
  Dog,
  Door,
  Bubble,
  Rings,
  Emote,
  Scent,
  Caption,
  Overlay,
  sfx: {
    dial: { file: "chip-dial.wav", volume: 0.18 },
    ring: { file: "phone-ring.wav", volume: 0.45 },
    click: { file: "phone-click.wav", volume: 0.6 },
    scratch: { file: "record-scratch.wav", volume: 0.4 },
    whoosh: { file: "pencil-scribble.wav", volume: 0.55 },
    vanish: { file: "eraser-rub.wav", volume: 0.12 },
    pop: { file: "pencil-scribble.wav", volume: 0.3 },
    bark: { file: "dog-bark.wav", volume: 0.55 },
    murmur: { file: "crowd-murmur.wav", volume: 0.25 },
    steps: { file: "footsteps.wav", volume: 0.5 },
    door: { file: "door-shut.wav", volume: 0.6 },
    erase: { file: "eraser-rub.wav", volume: 0.65 },
    faceFx: { file: "pencil-scribble.wav", volume: 0.6 },
    sniff: { file: "dog-sniff.wav", volume: 0.6 },
  },
};
