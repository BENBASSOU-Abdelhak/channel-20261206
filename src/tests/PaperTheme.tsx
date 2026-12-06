import React from "react";
import { random } from "remotion";
import { FONTS } from "./fonts";
import { H, PersonProps, DogProps, Theme, W, mixHex, pop, useTime, Variant } from "./common";

// Style 1: paper cut-out collage. Warm kraft paper, real faces, rough cut edges,
// hard paper shadows, and choppy 12 fps stop-motion with a little jitter.
export const fontFamily = FONTS.paper;

export const C = {
  kraft: "#E7D5B5",
  wall: "#F1E2C6",
  floor: "#C69C70",
  teal: "#2E7D7A",
  terra: "#C8553D",
  mustard: "#E3A72F",
  navy: "#2B3A55",
  rose: "#E58F84",
  cream: "#FFF6E3",
  sky: "#9CC8C6",
  grey: "#B7AFA2",
  ink: "#2A2622",
};

// Small per-step jitter so each paper piece "lives" like stop-motion.
const useJitter = (seed: string, amount = 1) => {
  const { step } = useTime();
  const k = Math.floor(step / 2.5);
  return {
    r: (random(`${seed}-r-${k}`) - 0.5) * 2.4 * amount,
    dx: (random(`${seed}-x-${k}`) - 0.5) * 4 * amount,
    dy: (random(`${seed}-y-${k}`) - 0.5) * 4 * amount,
  };
};

export const Piece: React.FC<{ seed: string; children: React.ReactNode; amount?: number; shadow?: boolean }> = ({
  seed,
  children,
  amount = 1,
  shadow = true,
}) => {
  const j = useJitter(seed, amount);
  return (
    <g transform={`translate(${j.dx} ${j.dy}) rotate(${j.r})`} filter={shadow ? "url(#paper)" : "url(#rough)"}>
      {children}
    </g>
  );
};

export const skin: Record<Variant, string> = { you: "#F1C6A0", mom: "#E9B88F", p1: "#C68E62", p2: "#8D5A3B", p3: "#F3D0B0", p4: "#B07A52" };
export const shirt: Record<Variant, string> = { you: C.teal, mom: C.mustard, p1: C.rose, p2: C.navy, p3: C.terra, p4: "#6E8B3D" };
export const hair: Record<Variant, string> = { you: "#4A2E1F", mom: "#8A7768", p1: "#1E1A18", p2: "#2B1D14", p3: "#C9772F", p4: "#3A2A20" };

const Hair: React.FC<{ v: Variant; col: string }> = ({ v, col }) => {
  switch (v) {
    case "you":
      return <path d="M-52,-280 Q-50,-330 0,-332 Q52,-330 54,-282 L40,-300 L28,-288 L12,-304 L-4,-290 L-20,-305 L-34,-290 Z" fill={col} />;
    case "mom":
      return (
        <>
          <circle cx={0} cy={-338} r={26} fill={col} />
          <path d="M-54,-262 Q-58,-330 0,-330 Q58,-330 54,-262 Q40,-300 0,-302 Q-40,-300 -54,-262 Z" fill={col} />
        </>
      );
    case "p1":
      return <path d="M-56,-200 Q-66,-330 0,-332 Q66,-330 56,-200 L44,-200 Q44,-290 0,-296 Q-44,-290 -44,-200 Z" fill={col} />;
    case "p2":
      return <path d="M-50,-292 Q-40,-326 0,-326 Q40,-326 50,-292 Q30,-306 0,-306 Q-30,-306 -50,-292 Z" fill={col} />;
    case "p3":
      return (
        <>
          {[-40, -20, 0, 20, 40].map((x, i) => (
            <circle key={i} cx={x} cy={-312 - (i % 2) * 10} r={22} fill={col} />
          ))}
        </>
      );
    case "p4":
      return (
        <>
          <path d="M-54,-286 Q-50,-334 0,-334 Q50,-334 54,-286 Z" fill={C.terra} />
          <rect x={10} y={-292} width={70} height={14} rx={7} fill={C.terra} />
        </>
      );
  }
};

const Person: React.FC<PersonProps> = ({ x, y, s, variant: v, mood = "neutral", grey = 0, look = 0, phone, walk, faceHidden = 0, opacity = 1, point }) => {
  const g = (c: string) => mixHex(c, C.grey, grey * 0.85);
  const legSwing = walk !== undefined ? Math.sin(walk * Math.PI * 2) * 18 : 0;
  const ex = look * 7;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity * (1 - grey * 0.25)}>
      <Piece seed={`p-${v}-${x}`}>
        {/* legs */}
        <g transform={`rotate(${legSwing} -16 -90)`}>
          <rect x={-30} y={-92} width={24} height={86} rx={6} fill={g(C.navy)} />
          <rect x={-38} y={-12} width={36} height={14} rx={7} fill={g(C.ink)} />
        </g>
        <g transform={`rotate(${-legSwing} 16 -90)`}>
          <rect x={6} y={-92} width={24} height={86} rx={6} fill={g(C.navy)} />
          <rect x={2} y={-12} width={36} height={14} rx={7} fill={g(C.ink)} />
        </g>
        {/* body */}
        <path d="M-58,-200 Q0,-226 58,-200 L66,-84 Q0,-70 -66,-84 Z" fill={g(shirt[v])} />
        {/* arms */}
        <rect x={-82} y={-200} width={24} height={110} rx={12} fill={g(shirt[v])} transform={point === -1 ? "rotate(95 -70 -190)" : "rotate(8 -70 -200)"} />
        {point === 1 ? (
          <rect x={58} y={-200} width={24} height={110} rx={12} fill={g(shirt[v])} transform="rotate(-95 70 -190)" />
        ) : phone ? (
          <g>
            <rect x={56} y={-286} width={24} height={110} rx={12} fill={g(shirt[v])} transform="rotate(-150 68 -196)" />
            <rect x={44} y={-300} width={30} height={56} rx={6} fill={g(C.ink)} />
            <rect x={48} y={-294} width={22} height={40} rx={3} fill={g(C.sky)} />
          </g>
        ) : (
          <rect x={58} y={-200} width={24} height={110} rx={12} fill={g(shirt[v])} transform="rotate(-8 70 -200)" />
        )}
        {/* neck + head */}
        <rect x={-12} y={-222} width={24} height={20} fill={g(skin[v])} />
        <circle cx={0} cy={-268} r={54} fill={g(skin[v])} />
        <Hair v={v} col={g(hair[v])} />
        {/* face */}
        <g opacity={1 - faceHidden}>
          <circle cx={-30} cy={-250} r={9} fill={C.rose} opacity={0.55 * (1 - grey)} />
          <circle cx={30} cy={-250} r={9} fill={C.rose} opacity={0.55 * (1 - grey)} />
          {mood === "shock" ? (
            <>
              <circle cx={-18 + ex} cy={-272} r={9} fill={C.cream} stroke={C.ink} strokeWidth={4} />
              <circle cx={18 + ex} cy={-272} r={9} fill={C.cream} stroke={C.ink} strokeWidth={4} />
              <ellipse cx={0} cy={-236} rx={10} ry={14} fill={C.ink} />
            </>
          ) : (
            <>
              <ellipse cx={-18 + ex} cy={-272} rx={6} ry={8} fill={g(C.ink)} />
              <ellipse cx={18 + ex} cy={-272} rx={6} ry={8} fill={g(C.ink)} />
              {mood === "happy" && <path d="M-18,-244 Q0,-226 18,-244" stroke={g(C.ink)} strokeWidth={5} fill="none" strokeLinecap="round" />}
              {mood === "sad" && <path d="M-16,-236 Q0,-250 16,-236" stroke={g(C.ink)} strokeWidth={5} fill="none" strokeLinecap="round" />}
              {mood === "neutral" && <path d="M-12,-240 L12,-240" stroke={g(C.ink)} strokeWidth={5} strokeLinecap="round" />}
              {mood === "confused" && (
                <>
                  <path d="M-16,-238 Q-8,-246 0,-238 Q8,-230 16,-238" stroke={g(C.ink)} strokeWidth={5} fill="none" strokeLinecap="round" />
                  <path d="M-30,-292 L-8,-286" stroke={g(C.ink)} strokeWidth={5} strokeLinecap="round" />
                  <path d="M8,-290 L30,-298" stroke={g(C.ink)} strokeWidth={5} strokeLinecap="round" />
                </>
              )}
            </>
          )}
        </g>
      </Piece>
      {faceHidden > 0 && (
        <g transform={`translate(0 -262) scale(${faceHidden}) rotate(-6)`}>
          <Piece seed="patch">
            <rect x={-46} y={-40} width={92} height={80} rx={4} fill={C.cream} />
            <rect x={-30} y={-52} width={60} height={18} fill="#F4E3A1" opacity={0.85} transform="rotate(-8)" />
            <text x={0} y={26} textAnchor="middle" fontFamily={fontFamily} fontSize={78} fill={C.terra}>
              ?
            </text>
          </Piece>
        </g>
      )}
    </g>
  );
};

const Dog: React.FC<DogProps> = ({ x, y, s, flip, sniff, tilt = 0, color = "terra", growl = 0 }) => {
  const { s: t } = useTime();
  const body = color === "terra" ? C.terra : C.mustard;
  const dark = color === "terra" ? "#A9442F" : "#B9831F";
  const ear = color === "terra" ? "#7E2F20" : "#8A5E12";
  const tag = color === "terra" ? C.mustard : C.teal;
  const wag = growl > 0.5 ? 0 : Math.sin(t * 22) * 22;
  const sniffBob = sniff ? Math.sin(t * 30) * 5 : 0;
  const shake = growl * Math.sin(t * 70) * 6;
  return (
    <g transform={`translate(${x + shake} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Piece seed={`dog-${color}-${Math.round(x / 50)}`}>
        <rect x={-62} y={-60} width={20} height={60} rx={8} fill={dark} />
        <rect x={34} y={-60} width={20} height={60} rx={8} fill={dark} />
        <g transform={`rotate(${wag - 30 + growl * 40} -70 -80)`}>
          <rect x={-120} y={-88} width={56} height={16} rx={8} fill={body} />
        </g>
        <ellipse cx={-6} cy={-78} rx={80} ry={42} fill={body} />
        <ellipse cx={-6} cy={-62} rx={46} ry={18} fill={C.cream} opacity={0.8} />
        <rect x={-46} y={-56} width={20} height={56} rx={8} fill={body} />
        <rect x={20} y={-56} width={20} height={56} rx={8} fill={body} />
        <g transform={`translate(76 ${-118 + sniffBob + growl * 14}) rotate(${tilt})`}>
          <path d={growl > 0.3 ? "M-30,-20 L-56,-4 L-14,4 Z" : "M-30,-20 L-46,30 L-14,4 Z"} fill={ear} />
          <circle cx={0} cy={0} r={42} fill={body} />
          <ellipse cx={34} cy={14} rx={26} ry={18} fill={C.cream} />
          <circle cx={56} cy={8} r={sniff ? 10 + Math.abs(sniffBob) : 9} fill={C.ink} />
          <circle cx={10} cy={-10} r={7} fill={C.ink} />
          {growl > 0.3 ? (
            <>
              <path d="M-2,-24 L22,-14" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
              <path d="M14,26 L58,26 L52,38 L46,28 L40,38 L34,28 L28,38 L22,28 Z" fill={C.cream} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
            </>
          ) : (
            <path d="M20,30 Q30,38 44,30" stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
          )}
        </g>
        <rect x={40} y={-104} width={18} height={44} rx={6} fill={tag} transform="rotate(20 49 -82)" />
      </Piece>
    </g>
  );
};

const Defs: React.FC = () => {
  const { step } = useTime();
  const seed = Math.floor(step / 2.5) % 5;
  return (
    <defs>
      <filter id="rough" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={seed} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={5} />
      </filter>
      <filter id="paper" x="-15%" y="-15%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={seed} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={5} result="d" />
        <feDropShadow in="d" dx={6} dy={8} stdDeviation={1.5} floodColor="#3B2A18" floodOpacity={0.28} />
      </filter>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} seed={seed} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
    </defs>
  );
};

const KIND: Record<string, string> = { title: "street", seen: "street", dog: "street", smell: "street", erased: "thought", face: "thought", answer: "split" };

// scene: a test-scene key, or one of "room" | "split" | "street" | "night" | "thought".
const Background: React.FC<{ scene: string }> = ({ scene: key }) => {
  const scene = KIND[key] ?? key;
  if (scene === "night") {
    const b = (k: number) => mixHex(C.navy, C.wall, k);
    return (
      <g>
        <rect width={W} height={H} fill={C.navy} />
        <Piece seed="moon" amount={0.5}>
          <circle cx={1600} cy={200} r={90} fill={C.mustard} />
          <circle cx={1640} cy={175} r={80} fill={C.navy} />
        </Piece>
        {[
          [60, 360, 260, 0.25],
          [330, 300, 220, 0.18],
          [560, 410, 300, 0.3],
          [880, 330, 240, 0.2],
          [1140, 380, 280, 0.26],
          [1440, 300, 230, 0.16],
          [1680, 420, 260, 0.3],
        ].map(([bx, top, w, k], i) => (
          <Piece key={i} seed={`nb${i}`} amount={0.4}>
            <rect x={bx} y={top} width={w} height={900 - top} fill={b(k)} />
            {[0, 1, 2].map((r) => (
              <rect key={r} x={bx + 40} y={top + 50 + r * 120} width={50} height={60} fill={(i + r) % 3 === 0 ? C.mustard : C.navy} opacity={0.85} />
            ))}
          </Piece>
        ))}
        <Piece seed="nground" amount={0.3}>
          <rect x={-20} y={880} width={W + 40} height={220} fill={mixHex(C.floor, C.navy, 0.35)} />
        </Piece>
      </g>
    );
  }
  if (scene === "street") {
    return (
      <g>
        <rect width={W} height={H} fill={C.sky} />
        <Piece seed="sun" amount={0.5}>
          <circle cx={1620} cy={190} r={90} fill={C.mustard} />
        </Piece>
        {[
          [60, 360, 260, C.wall],
          [330, 300, 220, "#E9C9A4"],
          [560, 410, 300, C.cream],
          [880, 330, 240, "#D9B48C"],
          [1140, 380, 280, C.wall],
          [1440, 300, 230, "#E9C9A4"],
          [1680, 420, 260, C.cream],
        ].map(([bx, top, w, col], i) => (
          <Piece key={i} seed={`b${i}`} amount={0.4}>
            <rect x={bx as number} y={top as number} width={w as number} height={900 - (top as number)} fill={col as string} />
            {[0, 1, 2].map((r) => (
              <rect key={r} x={(bx as number) + 40} y={(top as number) + 50 + r * 120} width={50} height={60} fill={C.navy} opacity={0.75} />
            ))}
          </Piece>
        ))}
        <Piece seed="ground" amount={0.3}>
          <rect x={-20} y={880} width={W + 40} height={220} fill={C.floor} />
        </Piece>
      </g>
    );
  }
  if (scene === "thought") {
    return (
      <g>
        <rect width={W} height={H} fill={C.kraft} />
        <Piece seed="blob" amount={0.4}>
          <circle cx={960} cy={540} r={420} fill={C.cream} />
        </Piece>
      </g>
    );
  }
  // room scenes: call, answer, leave
  return (
    <g>
      <rect width={W} height={H} fill={C.wall} />
      {scene === "split" && (
        <Piece seed="split" amount={0.3}>
          <rect x={960} y={0} width={960} height={H} fill="#F4D8C8" />
        </Piece>
      )}
      <Piece seed="window" amount={0.4}>
        <rect x={200} y={180} width={300} height={260} fill={C.sky} />
        <rect x={340} y={180} width={16} height={260} fill={C.cream} />
        <rect x={200} y={300} width={300} height={16} fill={C.cream} />
      </Piece>
      <Piece seed="frame" amount={0.4}>
        <rect x={1420} y={220} width={170} height={130} fill={C.mustard} />
        <circle cx={1505} cy={285} r={36} fill={C.terra} />
      </Piece>
      <Piece seed="floor" amount={0.3}>
        <rect x={-20} y={900} width={W + 40} height={200} fill={C.floor} />
      </Piece>
    </g>
  );
};

const SceneWrap: React.FC<{ enter: number; children: React.ReactNode }> = ({ enter, children }) => (
  // Paper cards slide in from the right with a little rotation.
  <g transform={`translate(${(1 - enter) * 700} ${(1 - enter) * 40}) rotate(${(1 - enter) * 4} 960 540)`}>{children}</g>
);

const Door: React.FC<{ x: number; y: number; s: number; open: number }> = ({ x, y, s, open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Piece seed="door" amount={0.5}>
      <rect x={-90} y={-330} width={180} height={330} fill={C.ink} />
      <g transform={`translate(-90 0) scale(${0.12 + 0.88 * (1 - open)} 1)`}>
        <rect x={0} y={-330} width={180} height={330} fill={C.terra} />
        <circle cx={150} cy={-160} r={10} fill={C.mustard} />
      </g>
    </Piece>
  </g>
);

const Bubble: React.FC<{ x: number; y: number; s: number; torn: number }> = ({ x, y, s, torn }) => {
  const half = (side: -1 | 1) => (
    <g transform={`translate(${side * torn * 120} ${torn * torn * 500}) rotate(${side * torn * 30})`} opacity={1 - torn * 0.8}>
      <g clipPath={`url(#clip${side < 0 ? "L" : "R"})`}>
        <ellipse cx={0} cy={0} rx={150} ry={110} fill={C.cream} />
        <circle cx={0} cy={-6} r={44} fill={skin.you} />
        <path d="M-44,-14 Q-42,-56 0,-58 Q44,-56 46,-16 L30,-30 L12,-22 L-4,-36 L-22,-22 Z" fill={hair.you} />
        <ellipse cx={-14} cy={-4} rx={5} ry={7} fill={C.ink} />
        <ellipse cx={14} cy={-4} rx={5} ry={7} fill={C.ink} />
        <path d="M-14,16 Q0,28 14,16" stroke={C.ink} strokeWidth={4} fill="none" />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id="clipL">
          <path d="M-200,-200 L8,-200 L-14,-60 L10,0 L-12,60 L6,200 L-200,200 Z" />
        </clipPath>
        <clipPath id="clipR">
          <path d="M200,-200 L8,-200 L-14,-60 L10,0 L-12,60 L6,200 L200,200 Z" />
        </clipPath>
      </defs>
      <Piece seed={`bub${x}`} amount={0.6}>
        <circle cx={-40} cy={150} r={22} fill={C.cream} opacity={1 - torn} />
        <circle cx={-70} cy={200} r={12} fill={C.cream} opacity={1 - torn} />
        {half(-1)}
        {half(1)}
      </Piece>
    </g>
  );
};

const Rings: React.FC<{ x: number; y: number; amount: number }> = ({ x, y, amount }) => {
  const { s } = useTime();
  return (
    <g transform={`translate(${x} ${y})`} opacity={amount}>
      {[0, 1, 2].map((i) => (
        <Piece key={i} seed={`ring${i}`} amount={0.6}>
          <path
            d={`M${20 + i * 34},${-50 - i * 22} Q${60 + i * 44},0 ${20 + i * 34},${50 + i * 22}`}
            stroke={C.terra}
            strokeWidth={14}
            fill="none"
            strokeLinecap="round"
            opacity={(Math.floor(s * 6) + i) % 3 === 0 ? 0.35 : 1}
          />
        </Piece>
      ))}
    </g>
  );
};

const Emote: React.FC<{ x: number; y: number; s: number; kind: "?" | "!" | "♥"; appear: number }> = ({ x, y, s, kind, appear }) => {
  const { s: t } = useTime();
  const sc = pop(t, appear);
  if (sc <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sc})`}>
      <Piece seed={`emote${kind}`}>
        {kind === "♥" ? (
          <path d="M0,40 C-70,-10 -50,-70 0,-36 C50,-70 70,-10 0,40 Z" fill={C.rose} />
        ) : (
          <>
            <circle r={56} fill={C.mustard} />
            <text y={30} textAnchor="middle" fontFamily={fontFamily} fontSize={90} fill={C.ink}>
              {kind}
            </text>
          </>
        )}
      </Piece>
    </g>
  );
};

const Scent: React.FC<{ from: [number, number]; to: [number, number]; progress: number }> = ({ from, to, progress }) => {
  const { s } = useTime();
  const cols = [C.mustard, C.rose, C.teal];
  return (
    <g>
      {cols.map((col, i) => {
        const off = (i - 1) * 46;
        const mx = (from[0] + to[0]) / 2;
        const my = (from[1] + to[1]) / 2 + off;
        const wob = Math.sin(s * 6 + i) * 40;
        return (
          <Piece key={i} seed={`scent${i}`} amount={0.8} shadow>
            <path
              d={`M${from[0]},${from[1] + off} Q${mx - 150},${my - 120 + wob} ${mx},${my} T${to[0]},${to[1] + off * 0.3}`}
              stroke={col}
              strokeWidth={22}
              fill="none"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - progress}
            />
          </Piece>
        );
      })}
    </g>
  );
};

const Caption: React.FC<{ text: string; at: number; y?: number; size?: number }> = ({ text, at, y = 170, size = 100 }) => {
  const { s } = useTime();
  const sc = pop(s, at, 0.35);
  if (sc <= 0) return null;
  const w = text.length * size * 0.52 + 90;
  return (
    <g transform={`translate(960 ${y}) scale(${sc}) rotate(-2)`}>
      <Piece seed={`cap-${text}`} amount={0.5}>
        <rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.3} fill={C.cream} />
        <rect x={-w / 2 - 20} y={-size * 0.95} width={110} height={34} fill="#F4E3A1" opacity={0.85} transform={`rotate(-20 ${-w / 2} ${-size * 0.8})`} />
        <text x={0} y={size * 0.22} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={size} fill={C.ink}>
          {text}
        </text>
      </Piece>
    </g>
  );
};

const Overlay: React.FC = () => <rect width={W} height={H} filter="url(#grain)" opacity={0.16} style={{ mixBlendMode: "multiply" }} />;

export const PaperTheme: Theme = {
  id: "paper",
  step: (f) => Math.floor(f / 2.5) * 2.5, // 12 fps stop-motion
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
    whoosh: { file: "whoosh.wav", volume: 0.5 },
    vanish: { file: "pop.wav", volume: 0.45 },
    pop: { file: "pop.wav", volume: 0.6 },
    bark: { file: "dog-bark.wav", volume: 0.55 },
    murmur: { file: "crowd-murmur.wav", volume: 0.25 },
    steps: { file: "footsteps.wav", volume: 0.5 },
    door: { file: "door-shut.wav", volume: 0.6 },
    erase: { file: "paper-tear.wav", volume: 0.65 },
    faceFx: { file: "paper-tear.wav", volume: 0.45 },
    sniff: { file: "dog-sniff.wav", volume: 0.6 },
  },
};

