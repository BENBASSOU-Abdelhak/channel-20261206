import React from "react";
import { random } from "remotion";
import { ip, mixHex, pop, useTime } from "../tests/common";
import { C, Piece, PaperTheme as T, fontFamily, hair, skin } from "../tests/PaperTheme";
import { VideoScene } from "./timeline";

const P = T.Person;
const D = T.Dog;
const Cap = T.Caption;

// ---------- small paper props used by the new scenes ----------

// Leash: a sagging line from a hand to the dog's collar.
const Leash: React.FC<{ from: [number, number]; to: [number, number]; sag?: number }> = ({ from, to, sag = 60 }) => (
  <path
    d={`M${from[0]},${from[1]} Q${(from[0] + to[0]) / 2},${Math.max(from[1], to[1]) + sag} ${to[0]},${to[1]}`}
    stroke={C.ink}
    strokeWidth={6}
    fill="none"
    strokeLinecap="round"
  />
);
// Where a standing person's free right hand is, and where the dog's collar is.
const hand = (x: number, y: number, s: number): [number, number] => [x + 76 * s, y - 92 * s];
const collar = (x: number, y: number, s: number, flip?: boolean): [number, number] => [x + (flip ? -1 : 1) * 49 * s, y - 84 * s];

const Bench: React.FC<{ x: number; y: number; s: number; part: "back" | "front"; drop?: number }> = ({ x, y, s, part, drop = 1 }) => (
  <g transform={`translate(${x} ${y - (1 - drop) * 500}) scale(${s})`} opacity={drop > 0 ? 1 : 0}>
    <Piece seed={`bench-${part}`} amount={0.5}>
      {part === "back" ? (
        <>
          <rect x={-210} y={-300} width={420} height={36} rx={6} fill="#8A5A3A" />
          <rect x={-210} y={-246} width={420} height={36} rx={6} fill="#8A5A3A" />
        </>
      ) : (
        <>
          <rect x={-230} y={-160} width={460} height={34} rx={6} fill="#A06A44" />
          <rect x={-200} y={-128} width={400} height={56} fill="#8A5A3A" />
          <rect x={-200} y={-128} width={22} height={128} fill={C.ink} />
          <rect x={178} y={-128} width={22} height={128} fill={C.ink} />
        </>
      )}
    </Piece>
  </g>
);

// A paper strip with text (counter, name tags, speech).
const Strip: React.FC<{ x: number; y: number; text: string; size: number; fill?: string; color?: string; rot?: number; seed: string; scale?: number; tape?: boolean }> = ({
  x,
  y,
  text,
  size,
  fill = C.cream,
  color = C.ink,
  rot = 0,
  seed,
  scale = 1,
  tape = false,
}) => {
  if (scale <= 0) return null;
  const w = text.length * size * 0.56 + size * 0.9;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rot})`}>
      <Piece seed={seed} amount={0.5}>
        <rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.3} fill={fill} />
        {tape && <rect x={-w / 2 - 14} y={-size * 0.95} width={size * 1.1} height={size * 0.34} fill="#F4E3A1" opacity={0.85} transform={`rotate(-20 ${-w / 2} ${-size * 0.8})`} />}
        <text x={0} y={size * 0.22} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={size} fill={color}>
          {text}
        </text>
      </Piece>
    </g>
  );
};

const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

// ---------- scenes ----------

const Call = () => {
  const { s } = useTime();
  return (
    <>
      <T.Background scene="room" />
      <P x={860} y={930} s={1.7} variant="you" phone mood="neutral" />
      <T.Rings x={1030} y={420} amount={ip(s, [0.29, 0.45], [0, 1])} />
      <Cap text="Appel : Maman" at={0.71} y={170} size={90} />
    </>
  );
};

const Answer = () => {
  const { s } = useTime();
  const shock = s > 2.55;
  return (
    <>
      <T.Background scene="split" />
      <P x={560} y={930} s={1.5} variant="you" phone mood={shock ? "shock" : "happy"} />
      <T.Emote x={560} y={360} s={1.2} kind="!" appear={2.55} />
      <P x={ip(s, [1.51, 1.85], [2200, 1380])} y={930} s={1.5} variant="mom" phone look={-1} mood={s > 2.41 ? "confused" : "neutral"} />
      <T.Emote x={1380} y={360} s={1.2} kind="?" appear={2.41} />
      <Cap text="Qui êtes-vous ?" at={2.55} />
    </>
  );
};

const Title = () => {
  const { s } = useTime();
  const xs = [330, 640, 960, 1280, 1590];
  const variants = ["p1", "mom", "p2", "p3", "p4"] as const;
  return (
    <>
      <T.Background scene="street" />
      {xs.map((x, i) => (
        <P
          key={i}
          x={x}
          y={880}
          s={1.15}
          variant={variants[i]}
          look={i < 2 ? 1 : i > 2 ? -1 : 0}
          grey={ip(s, [4.4 + i * 0.12, 4.56 + i * 0.12], [0, 1])}
          mood={s > 4.5 + i * 0.12 ? "confused" : "happy"}
        />
      ))}
      <D x={ip(s, [5.32, 5.7], [2150, 960])} y={1000 - Math.abs(Math.sin(Math.max(0, s - 5.32) * 9)) * (s < 5.85 ? 60 : 0)} s={1.5} flip />
      <Cap text="Et si tout le monde t'oubliait…" at={3.56} y={160} size={92} />
      <Cap text="…sauf ton chien ?" at={5.32} y={300} size={92} />
    </>
  );
};

const Seen = () => (
  <>
    <T.Background scene="street" />
    <P x={400} y={930} s={1.35} variant="p2" look={1} mood="happy" />
    <P x={960} y={930} s={1.6} variant="you" mood="happy" />
    <P x={1440} y={930} s={1.35} variant="p3" look={-1} mood="happy" />
    <P x={1740} y={930} s={1.2} variant="p1" look={-1} mood="happy" />
    <Cap text="Ils te voient." at={7.1} y={170} />
  </>
);

const Leave = () => {
  const { s } = useTime();
  const x = ip(s, [8.34, 9.05], [700, 1560]);
  const open = s < 9.12 ? 1 : ip(s, [9.12, 9.28], [1, 0]);
  return (
    <>
      <T.Background scene="room" />
      <T.Door x={1560} y={930} s={1.6} open={open} />
      <P x={300} y={930} s={1.35} variant="p2" look={1} mood="happy" />
      <P x={x} y={930} s={1.5} variant="you" look={1} walk={s > 8.34 && s < 9.05 ? (s - 8.34) * 2.4 : undefined} opacity={ip(s, [8.92, 9.08], [1, 0])} />
    </>
  );
};

const Erased = () => {
  const { s } = useTime();
  const torn = ip(s, [10.1, 10.55], [0, 1]);
  return (
    <>
      <T.Background scene="thought" />
      <P x={500} y={950} s={1.4} variant="p2" look={1} mood={torn > 0.5 ? "confused" : "happy"} />
      <P x={1420} y={950} s={1.4} variant="mom" look={-1} mood={torn > 0.5 ? "confused" : "happy"} />
      <T.Bubble x={760} y={300} s={1.15} torn={torn} />
      <T.Bubble x={1160} y={300} s={1.15} torn={ip(s, [10.2, 10.65], [0, 1])} />
      <Cap text="Oublié." at={10.1} y={870} size={120} />
    </>
  );
};

const DogScene = () => {
  const { s } = useTime();
  const t = Math.max(0, s - 10.98);
  return (
    <>
      <T.Background scene="street" />
      <P x={720} y={930} s={1.6} variant="you" mood="happy" look={1} />
      <D x={ip(s, [10.98, 11.3], [1650, 1130])} y={960 - Math.sin(Math.min(t / 0.32, 1) * Math.PI) * 160} s={1.6} flip />
      <T.Emote x={1120} y={600} s={1.2} kind="♥" appear={11.22} />
      <Cap text="Sauf lui." at={10.98} y={170} size={120} />
    </>
  );
};

const Face = () => {
  const { s } = useTime();
  return (
    <>
      <T.Background scene="thought" />
      <P x={700} y={1500} s={3.4} variant="you" mood="neutral" faceHidden={ip(s, [12.76, 13.1], [0, 1])} />
      <D x={1450} y={960} s={1.6} flip tilt={ip(s, [12.9, 13.2], [0, -14])} />
      <Cap text="Pas ton visage…" at={12.76} y={170} />
    </>
  );
};

const Smell = () => {
  const { s } = useTime();
  return (
    <>
      <T.Background scene="street" />
      <P x={600} y={930} s={1.6} variant="you" mood="happy" look={1} />
      <D x={1380} y={960} s={1.7} flip sniff={s > 14.31} />
      <T.Scent from={[660, 560]} to={[1220, 800]} progress={ip(s, [14.2, 15.0], [0, 1])} />
      <Cap text="…ton odeur." at={14.31} y={170} size={120} />
    </>
  );
};

// Scenes 10–11: your nose (6 million receptors), then the dog's (up to 300 million).
const Noses = () => {
  const { s } = useTime();
  const value = s < 19.23 ? ip(s, [16.29, 16.9], [0, 6e6]) : ip(s, [19.23, 20.17], [6e6, 3e8]);
  const dogIn = ip(s, [18.47, 18.8], [0, 1]);
  const humanDots = Math.round(ip(s, [16.29, 17.4], [0, 14]));
  const dogDots = Math.round(ip(s, [19.77, 20.6], [0, 160]));
  const twitch = Math.sin(s * 9) * 4;
  return (
    <>
      <T.Background scene="thought" />
      {/* your face in profile, on the left */}
      <g transform={`translate(${-dogIn * 120} 0) scale(${1 - dogIn * 0.12})`}>
        <Piece seed="bighead">
          <circle cx={170} cy={560} r={420} fill={skin.you} />
          <path d="M-250,420 Q-200,120 170,130 Q520,140 560,360 L470,300 L420,350 L330,260 L260,330 L150,250 Z" fill={hair.you} />
          <ellipse cx={430} cy={470} rx={16} ry={22} fill={C.ink} />
          <circle cx={430} cy={610} r={30} fill={C.rose} opacity={0.5} />
          <path d="M440,700 Q480,720 520,700" stroke={C.ink} strokeWidth={8} fill="none" strokeLinecap="round" />
        </Piece>
        <g transform={`translate(${twitch} 0)`}>
          <Piece seed="bignose">
            <path d="M560,430 Q700,560 720,610 Q700,650 575,640 Z" fill={mixHex(skin.you, C.terra, 0.12)} />
            <ellipse cx={640} cy={630} rx={22} ry={9} fill={C.ink} opacity={0.7} />
          </Piece>
        </g>
        {Array.from({ length: humanDots }).map((_, i) => (
          <circle key={i} cx={720 + random(`hd${i}`) * 220} cy={470 + random(`hdy${i}`) * 260} r={11} fill={C.teal} />
        ))}
      </g>
      {/* the dog's nose, much bigger, from the right */}
      {dogIn > 0 && (
        <g transform={`translate(${(1 - dogIn) * 1100} 0)`}>
          <Piece seed="bigdog">
            <path d="M1830,170 L1960,40 L1960,420 Z" fill="#7E2F20" />
            <circle cx={1820} cy={560} r={400} fill={C.terra} />
            <ellipse cx={1440} cy={640} rx={300} ry={190} fill={C.cream} />
            <circle cx={1640} cy={400} r={22} fill={C.ink} />
            <ellipse cx={1180 + twitch} cy={600} rx={95} ry={75} fill={C.ink} />
            <ellipse cx={1150 + twitch} cy={610} rx={14} ry={22} fill={C.terra} opacity={0.6} />
            <path d="M1260,740 Q1330,790 1420,750" stroke={C.ink} strokeWidth={9} fill="none" strokeLinecap="round" />
          </Piece>
        </g>
      )}
      {Array.from({ length: dogDots }).map((_, i) => (
        <circle key={i} cx={random(`dd${i}`) * 1920} cy={260 + random(`ddy${i}`) * 560} r={10 + random(`ddr${i}`) * 6} fill={i % 3 === 0 ? C.mustard : i % 3 === 1 ? C.terra : C.teal} opacity={0.9} />
      ))}
      <Strip x={960} y={960} text={value > 0 ? fmt(value) : "0"} size={110} seed="counter" scale={pop(s, 16.29, 0.3)} tape />
      {s < 19.77 && <Cap text="6 millions" at={16.29} y={170} size={100} />}
      {s >= 19.77 && <Cap text="300 millions" at={19.77} y={170} size={120} />}
    </>
  );
};

const Stranger = () => {
  const { s } = useTime();
  const sx = ip(s, [20.93, 21.5], [2250, 1450]);
  const walking = s < 21.5 ? (s - 20.93) * 2.4 : undefined;
  return (
    <>
      <T.Background scene="street" />
      <P x={450} y={930} s={1.5} variant="you" look={1} mood={s > 21.77 ? "shock" : "happy"} />
      <D x={850} y={960} s={1.4} />
      <Leash from={hand(450, 930, 1.5)} to={collar(850, 960, 1.4)} />
      <P x={sx} y={930} s={1.5} variant="p3" look={-1} mood="confused" walk={walking} point={s > 21.6 ? -1 : undefined} />
      <T.Emote x={1450} y={360} s={1.2} kind="!" appear={21.77} />
      <Cap text="« Pas à vous ! »" at={21.77} y={170} />
    </>
  );
};

const Growl = () => {
  const { s } = useTime();
  const growl = ip(s, [22.6, 22.75], [0, 1]);
  return (
    <>
      <T.Background scene="street" />
      <D x={800} y={1000} s={2.6} growl={growl} />
      <P x={ip(s, [22.7, 23.1], [1450, 1640])} y={930} s={1.5} variant="p3" look={-1} mood={growl > 0.5 ? "shock" : "confused"} />
    </>
  );
};

const Leg = () => {
  const { s } = useTime();
  const tug = Math.sin(s * 14) * 10;
  return (
    <>
      <T.Background scene="street" />
      <P x={700} y={930} s={1.6} variant="you" look={1} mood="happy" />
      {/* the dog bites the trouser leg and pulls */}
      <D x={1000 + tug} y={960} s={1.6} flip growl={0.35} tilt={10} />
      <P x={ip(s, [24.23, 25.07], [1550, 2250])} y={930} s={1.5} variant="p3" look={1} mood="confused" walk={s > 24.23 ? (s - 24.23) * 2.4 : undefined} />
      <Cap text="Il ne lâche pas." at={23.69} y={170} />
    </>
  );
};

const Calendar = () => {
  const { s } = useTime();
  const pages = ["Jour 1", "Jour 10", "Jour 20", "Jour 30"];
  const tears = [25.07, 25.33, 25.59];
  return (
    <>
      <T.Background scene="room" />
      {pages
        .map((label, i) => {
          const t = i < 3 ? ip(s, [tears[i], tears[i] + 0.3], [0, 1]) : 0;
          if (t >= 1) return null;
          return (
            <g key={i} transform={`translate(${960 + t * 700} ${600 - t * 220 + t * t * 500}) rotate(${t * 50})`} opacity={1 - t * 0.3}>
              <Piece seed={`cal${i}`} amount={0.5}>
                <rect x={-260} y={-300} width={520} height={560} fill={C.cream} />
                <rect x={-260} y={-300} width={520} height={120} fill={C.terra} />
                <text x={0} y={60} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={150} fill={C.ink}>
                  {label.split(" ")[1]}
                </text>
                <text x={0} y={-215} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={60} fill={C.cream}>
                  JOUR
                </text>
              </Piece>
            </g>
          );
        })
        .reverse()}
      <Cap text="1 mois plus tard" at={25.17} y={170} />
    </>
  );
};

const NameTag = () => {
  const { s } = useTime();
  const name = "CAMILLE";
  return (
    <>
      <T.Background scene="thought" />
      <P x={420} y={1000} s={1.7} variant="you" look={1} mood={s > 26.6 ? "confused" : "neutral"} />
      <g transform="translate(1180 600) rotate(-3)">
        <Piece seed="tag">
          <rect x={-420} y={-260} width={840} height={480} rx={20} fill={C.cream} />
          <rect x={-420} y={-260} width={840} height={150} rx={20} fill={C.terra} />
          <text x={0} y={-160} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={70} fill={C.cream}>
            Je m'appelle…
          </text>
        </Piece>
        {name.split("").map((ch, i) => {
          const t = ip(s, [26.36 + i * 0.13, 26.36 + i * 0.13 + 0.5], [0, 1]);
          return (
            <text
              key={i}
              x={-300 + i * 100}
              y={90 - t * 520}
              textAnchor="middle"
              fontFamily={fontFamily}
              fontWeight={600}
              fontSize={130}
              fill={C.teal}
              opacity={1 - t}
              transform={`rotate(${t * (i % 2 ? 40 : -40)} ${-300 + i * 100} ${90 - t * 520})`}
            >
              {ch}
            </text>
          );
        })}
        {s >= 27.28 && (
          <text x={0} y={110} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={220 * pop(s, 27.28)} fill={C.terra}>
            ?
          </text>
        )}
      </g>
      <Cap text="Ton prénom ?" at={27.28} y={170} />
    </>
  );
};

const Evening = () => {
  const { s } = useTime();
  const pull = ip(s, [29.24, 30.2], [0, 1]);
  const yx = 380 + pull * 380;
  const dx = 820 + pull * 400;
  const walking = s > 29.24 && s < 30.2 ? (s - 29.24) * 2.6 : undefined;
  return (
    <>
      <T.Background scene="night" />
      <Bench x={1560} y={930} s={1.5} part="back" drop={pop(s, 30.0, 0.3)} />
      <Bench x={1560} y={930} s={1.5} part="front" drop={pop(s, 30.0, 0.3)} />
      <P x={yx} y={930} s={1.5} variant="you" look={1} mood="neutral" walk={walking} />
      <D x={dx} y={960 - (walking !== undefined ? Math.abs(Math.sin(s * 10)) * 20 : 0)} s={1.4} />
      <Leash from={hand(yx, 930, 1.5)} to={collar(dx, 960, 1.4)} sag={10 + (1 - pull) * 40} />
    </>
  );
};

// Bench with someone sitting on it: back slats, the person, then the seat in front.
const ManOnBench: React.FC<{ x: number; s: number; look?: number; mood?: "sad" | "happy" | "confused" | "neutral" }> = ({ x, s, look = 0, mood = "sad" }) => (
  <>
    <Bench x={x} y={930} s={s} part="back" />
    <P x={x} y={930 - 160 * s + 92 * 1.5} s={1.5} variant="p4" look={look} mood={mood} />
    <Bench x={x} y={930} s={s} part="front" />
  </>
);

const Man = () => {
  const { s } = useTime();
  return (
    <>
      <T.Background scene="night" />
      <ManOnBench x={ip(s, [30.72, 31.0], [1700, 1250])} s={1.5} />
      <P x={420} y={930} s={1.4} variant="you" look={1} mood="neutral" />
      <D x={760} y={960} s={1.3} />
      <Cap text="Un homme seul." at={31.12} y={170} />
    </>
  );
};

const HisDog = () => {
  const { s } = useTime();
  const dogPop = pop(s, 33.1, 0.35);
  return (
    <>
      <T.Background scene="night" />
      <ManOnBench x={1150} s={1.7} look={ip(s, [33.6, 34.0], [0, -1])} mood={s > 34.31 ? "happy" : "sad"} />
      {dogPop > 0 && (
        <g transform={`translate(700 980) scale(${dogPop}) translate(-700 -980)`}>
          <D x={700} y={980} s={1.6} color="mustard" tilt={-22} />
        </g>
      )}
      <T.Emote x={820} y={640} s={0.9} kind="♥" appear={34.31} />
    </>
  );
};

const Toi = () => {
  const { s } = useTime();
  return (
    <>
      <T.Background scene="night" />
      <P x={420} y={930} s={1.4} variant="you" look={1} mood="neutral" />
      <D x={720} y={960} s={1.2} />
      <ManOnBench x={1350} s={1.5} look={ip(s, [34.95, 35.1], [0, -1])} mood={s > 35.1 ? "confused" : "sad"} />
      <D x={1020} y={960} s={1.2} color="mustard" />
      <T.Emote x={1350} y={300} s={1.1} kind="?" appear={34.95} />
      <Cap text="« Toi aussi ? »" at={34.95} y={170} />
    </>
  );
};

const Asks = () => {
  const { s } = useTime();
  const slide = ip(s, [35.93, 36.35], [0, 1]);
  const bub = pop(s, 37.93, 0.35);
  return (
    <>
      <T.Background scene="night" />
      <P x={300 + slide * 260} y={930} s={1.5} variant="you" look={1} mood={s > 38.37 ? "happy" : "neutral"} />
      <P x={1640 - slide * 260} y={930} s={1.5} variant="p4" look={-1} mood="happy" />
      <D x={860} y={980} s={1.2} />
      <D x={1060} y={980} s={1.2} color="mustard" flip />
      {bub > 0 && (
        <g transform={`translate(1010 340) scale(${bub})`}>
          <Piece seed="speech">
            <path d="M200,60 L330,130 L270,40 Z" fill={C.cream} />
            <ellipse cx={0} cy={0} rx={330} ry={110} fill={C.cream} />
            <text x={0} y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={60} fill={C.ink}>
              Tu t'appelles comment ?
            </text>
          </Piece>
        </g>
      )}
      <T.Emote x={560} y={330} s={1.1} kind="♥" appear={38.37} />
      <Cap text="Quelqu'un te demande ton prénom." at={37.37} y={170} size={86} />
    </>
  );
};

const NAMES = ["Inès", "Marc", "Lucie", "Omar", "Jeanne", "Paul", "Nadia", "Hugo", "Sofia", "Yann", "Rose", "Karim"];

// Scenes 22–25: the notebook comes out, opens, shows the names, they fade, dog stamps land.
const Notebook = () => {
  const { s } = useTime();
  const rise = ip(s, [39.31, 39.8], [0, 1]);
  const openT = ip(s, [40.51, 40.8], [0, 1]);
  return (
    <>
      <T.Background scene="thought" />
      <g transform={`translate(0 ${(1 - rise) * 900})`}>
        <Piece seed="book" amount={0.4}>
          {openT > 0 && <rect x={440} y={244} width={1040} height={672} rx={10} fill={C.terra} />}
          {openT > 0 && <rect x={460} y={260} width={1000} height={640} fill={C.cream} />}
          {openT > 0 && <rect x={955} y={260} width={10} height={640} fill={C.grey} />}
          {/* front cover, flipping from the right half over to the left */}
          {openT < 0.5 && (
            <g transform={`translate(960 0) scale(${1 - openT * 2} 1)`}>
              <rect x={0} y={260} width={500} height={640} fill={C.terra} />
              <rect x={60} y={420} width={380} height={90} fill={C.cream} opacity={0.9} />
            </g>
          )}
        </Piece>
        {/* his hand and sleeve holding the corner */}
        <Piece seed="sleeve">
          <rect x={1470} y={800} width={480} height={110} rx={50} fill="#6E8B3D" transform="rotate(-18 1470 820)" />
          <circle cx={1475} cy={835} r={60} fill={skin.p4} />
        </Piece>
        {openT >= 1 &&
          NAMES.map((n, i) => {
            const col = i < 6 ? 0 : 1;
            const row = i % 6;
            const x = 540 + col * 500;
            const y = 330 + row * 92;
            const grey = ip(s, [42.04 + i * 0.05, 42.24 + i * 0.05], [0, 1]);
            const stamp = pop(s, 43.54 + i * 0.035, 0.25);
            return (
              <g key={n}>
                <g opacity={1 - grey * 0.55}>
                  <rect x={x} y={y - 46} width={300} height={64} fill={mixHex(C.wall, C.grey, grey)} />
                  <text x={x + 20} y={y + 4} fontFamily={fontFamily} fontWeight={600} fontSize={48} fill={mixHex(C.ink, C.grey, grey * 0.6)}>
                    {n}
                  </text>
                  {grey > 0.5 && <rect x={x + 14} y={y - 16} width={(n.length * 27 + 12) * Math.min(1, (grey - 0.5) * 2)} height={6} fill={C.terra} />}
                </g>
                {stamp > 0 && (
                  <g transform={`translate(${x + 360} ${y + 14}) scale(${stamp})`}>
                    <D x={0} y={0} s={0.42} />
                  </g>
                )}
              </g>
            );
          })}
      </g>
      {s >= 40.98 && (
        <g transform={`translate(960 590) scale(${pop(s, 40.98, 0.35) * (s > 41.6 ? ip(s, [41.6, 41.78], [1, 0]) : 1)}) rotate(-6)`}>
          <Piece seed="big43">
            <circle r={190} fill={C.mustard} />
            <text y={80} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={240} fill={C.ink}>
              43
            </text>
          </Piece>
        </g>
      )}
      {s < 42.04 && <Cap text="43 noms." at={40.98} y={150} size={100} />}
      {s >= 42.04 && s < 43.94 && <Cap text="Tous oubliés." at={42.04} y={150} size={100} />}
      {s >= 43.94 && <Cap text="Tous avec un chien." at={43.94} y={150} size={100} />}
    </>
  );
};

const Cta = () => {
  const { s } = useTime();
  const press = s > 48.31 ? ip(s, [48.31, 48.4], [1, 0.88]) : 1;
  const sub = pop(s, 47.66, 0.35);
  return (
    <>
      <T.Background scene="thought" />
      <P x={ip(s, [44.64, 45.0], [600, 860])} y={980} s={1.5} variant="you" look={1} mood="happy" />
      <D x={ip(s, [44.64, 45.0], [1400, 1120])} y={1010} s={1.4} flip />
      <T.Emote x={1000} y={720} s={0.9} kind="♥" appear={45.72} />
      <Cap text="Qui garder en mémoire ?" at={44.64} y={170} />
      {/* comment bubble */}
      {s >= 46.4 && (
        <g transform={`translate(330 560) scale(${pop(s, 46.4, 0.35)}) rotate(-6)`}>
          <Piece seed="comment">
            <path d="M-40,70 L-90,150 L20,80 Z" fill={C.cream} />
            <rect x={-170} y={-110} width={340} height={200} rx={40} fill={C.cream} />
            {[-80, 0, 80].map((cx) => (
              <circle key={cx} cx={cx} cy={-10} r={24} fill={C.teal} />
            ))}
          </Piece>
        </g>
      )}
      {/* subscribe button */}
      {sub > 0 && (
        <g transform={`translate(1560 560) scale(${sub * press}) rotate(4)`}>
          <Piece seed="sub">
            <rect x={-250} y={-80} width={500} height={160} rx={30} fill={s > 48.31 ? mixHex(C.terra, C.ink, 0.25) : C.terra} />
            <rect x={-280} y={-100} width={130} height={38} fill="#F4E3A1" opacity={0.85} transform="rotate(-20 -250 -80)" />
            <text y={28} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={80} fill={C.cream}>
              {s > 48.31 ? "Abonné ✓" : "S'abonner"}
            </text>
          </Piece>
        </g>
      )}
    </>
  );
};

export const SCENE_VIEWS: Record<VideoScene, React.FC> = {
  call: Call,
  answer: Answer,
  title: Title,
  seen: Seen,
  leave: Leave,
  erased: Erased,
  dog: DogScene,
  face: Face,
  smell: Smell,
  noses: Noses,
  stranger: Stranger,
  growl: Growl,
  leg: Leg,
  calendar: Calendar,
  name: NameTag,
  evening: Evening,
  man: Man,
  hisdog: HisDog,
  toi: Toi,
  asks: Asks,
  notebook: Notebook,
  cta: Cta,
};

