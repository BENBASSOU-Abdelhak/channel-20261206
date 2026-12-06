import React from "react";
import { AbsoluteFill, Still } from "remotion";
import { TimeCtx, mixHex } from "../tests/common";
import { C, Piece, PaperTheme as T, fontFamily } from "../tests/PaperTheme";

// YouTube thumbnails, 1280×720, drawn with the video's own paper pieces.
// Everything is laid out on the same 1920×1080 canvas as the video, then scaled down.

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  // s = 100: every pop-in animation is finished; step 0: a fixed jitter pose.
  <TimeCtx.Provider value={{ s: 100, step: 0 }}>
    <AbsoluteFill style={{ backgroundColor: C.wall }}>
      <svg viewBox="0 0 1920 1080" width={1280} height={720}>
        <T.Defs />
        {children}
        <T.Overlay />
      </svg>
    </AbsoluteFill>
  </TimeCtx.Provider>
);

// A big word on a strip of paper with tape, like the video captions but larger.
const Word: React.FC<{ x: number; y: number; text: string; size: number; fill?: string; color?: string; rot?: number; anchor?: "start" | "middle" }> = ({
  x,
  y,
  text,
  size,
  fill = C.cream,
  color = C.ink,
  rot = -3,
  anchor = "start",
}) => {
  const w = text.length * size * 0.6 + size * 0.6;
  const left = anchor === "start" ? 0 : -w / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Piece seed={`w-${text}`} amount={0.4}>
        <rect x={left} y={-size * 0.82} width={w} height={size * 1.12} fill={fill} />
        <rect x={left - 18} y={-size * 0.98} width={size * 0.9} height={size * 0.3} fill="#F4E3A1" opacity={0.9} transform={`rotate(-18 ${left} ${-size * 0.8})`} />
        <text x={left + w / 2} y={size * 0.12} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={size} fill={color}>
          {text}
        </text>
      </Piece>
    </g>
  );
};

// 1. « SAUF LUI. » — everyone grey and forgotten, you in colour with your dog.
const SaufLui = () => (
  <Frame>
    <T.Background scene="street" />
    {[160, 470, 760, 1060, 1820].map((x, i) => (
      <T.Person key={i} x={x} y={900} s={1.15} variant={(["p1", "mom", "p2", "p3", "p4"] as const)[i]} grey={1} mood="confused" look={1} />
    ))}
    <T.Person x={1270} y={1150} s={2.4} variant="you" mood="happy" look={1} />
    <T.Dog x={1640} y={1060} s={2.3} flip />
    <T.Emote x={1470} y={420} s={1.5} kind="♥" appear={0} />
    <Word x={70} y={330} text="SAUF" size={230} />
    <Word x={150} y={620} text="LUI." size={230} fill={C.mustard} rot={2} />
  </Frame>
);

// 2. « QUI ÊTES-VOUS ? » — the phone call that starts it all.
const QuiEtesVous = () => (
  <Frame>
    <T.Background scene="split" />
    <T.Person x={520} y={1190} s={2.3} variant="you" phone mood="shock" />
    <T.Emote x={520} y={400} s={1.5} kind="!" appear={0} />
    <T.Person x={1420} y={1190} s={2.3} variant="mom" phone mood="confused" look={-1} />
    <T.Emote x={1420} y={400} s={1.5} kind="?" appear={0} />
    <Word x={960} y={230} text="QUI ÊTES-VOUS ?" size={170} anchor="middle" rot={-2} />
  </Frame>
);

// 3. « 43 OUBLIÉS. » — the notebook of forgotten names, each with a dog.
const NAMES = ["Inès", "Marc", "Lucie", "Omar", "Jeanne", "Paul"];
const Oublies = () => (
  <Frame>
    <T.Background scene="night" />
    <g transform="translate(110 250) rotate(-5)">
      <Piece seed="tbook" amount={0.3}>
        <rect x={-20} y={-20} width={760} height={780} rx={10} fill={C.terra} />
        <rect x={0} y={0} width={720} height={740} fill={C.cream} />
      </Piece>
      {NAMES.map((n, i) => (
        <g key={n} transform={`translate(50 ${80 + i * 112})`}>
          <rect x={0} y={-56} width={430} height={80} fill={mixHex(C.wall, C.grey, 0.8)} />
          <text x={22} y={6} fontFamily={fontFamily} fontWeight={600} fontSize={62} fill={mixHex(C.ink, C.grey, 0.5)}>
            {n}
          </text>
          <rect x={14} y={-16} width={n.length * 36 + 16} height={8} fill={C.terra} />
          <g transform="translate(560 20)">
            <T.Dog x={0} y={0} s={0.6} />
          </g>
        </g>
      ))}
    </g>
    <g transform="translate(1180 330) rotate(-6)">
      <Piece seed="t43">
        <circle r={230} fill={C.mustard} />
        <text y={100} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={300} fill={C.ink}>
          43
        </text>
      </Piece>
    </g>
    <Word x={960} y={800} text="OUBLIÉS." size={175} rot={-3} />
  </Frame>
);

export const Thumbnails: React.FC = () => (
  <>
    <Still id="Thumb1-SaufLui" component={SaufLui} width={1280} height={720} />
    <Still id="Thumb2-QuiEtesVous" component={QuiEtesVous} width={1280} height={720} />
    <Still id="Thumb3-Oublies" component={Oublies} width={1280} height={720} />
  </>
);
