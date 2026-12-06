import React from "react";
import { random } from "remotion";
import { FONTS } from "./fonts";
import { H, PersonProps, DogProps, Theme, W, ip, useTime, Variant } from "./common";

// Style 3: retro pixel game. A bright 16-bit palette, chunky sprites snapped
// to a pixel grid, RPG emote balloons, a typewriter dialogue box, checkerboard
// wipes between scenes and 8-bit sound effects. Movement runs at 12 fps.
const fontFamily = FONTS.pixel;
const PAL = {
  dark: "#222034",
  outline: "#2B2440",
  sky: "#5FCDE4",
  grass: "#6ABE30",
  road: "#696A6A",
  wall: "#9BADB7",
  wallDark: "#847E87",
  floor: "#8F563B",
  floorDark: "#663931",
  white: "#FFFFFF",
  yellow: "#FBF236",
  red: "#AC3232",
  pink: "#D77BBA",
  blue: "#5B6EE1",
  navy: "#3F3F74",
  orange: "#DF7126",
  brown: "#8F563B",
  green: "#37946E",
  cream: "#EEC39A",
};

const snap = (v: number, g = 4) => Math.round(v / g) * g;
const unitFor = (s: number) => Math.max(8, Math.round((s * 13) / 4) * 4);

// Draws a sprite from text rows. Each character maps to a colour; "." is empty.
// Consecutive same-colour pixels in a row are merged into one rect.
const Sprite: React.FC<{
  rows: string[];
  map: Record<string, string>;
  x: number;
  y: number;
  u: number;
  flip?: boolean;
  keep?: (cx: number, cy: number) => boolean;
}> = ({ rows, map, x, y, u, flip, keep }) => {
  const rects: React.ReactNode[] = [];
  rows.forEach((row0, ry) => {
    const row = flip ? row0.split("").reverse().join("") : row0;
    let cx = 0;
    while (cx < row.length) {
      const ch = row[cx];
      if (ch === "." || !map[ch] || (keep && !keep(cx, ry))) {
        cx++;
        continue;
      }
      let end = cx + 1;
      while (end < row.length && row[end] === ch && (!keep || keep(end, ry))) end++;
      rects.push(<rect key={`${ry}-${cx}`} x={x + cx * u} y={y + ry * u} width={(end - cx) * u} height={u} fill={map[ch]} />);
      cx = end;
    }
  });
  return <g shapeRendering="crispEdges">{rects}</g>;
};

const HAIR: Record<Variant, string> = { you: "#45283C", mom: "#9BADB7", p1: PAL.dark, p2: "#663931", p3: PAL.orange, p4: PAL.red };
const SKIN: Record<Variant, string> = { you: PAL.cream, mom: "#D9A066", p1: "#C8875A", p2: "#8F563B", p3: "#F5D2B3", p4: "#B5774E" };
const SHIRT: Record<Variant, string> = { you: PAL.blue, mom: PAL.yellow, p1: PAL.pink, p2: PAL.navy, p3: PAL.red, p4: PAL.green };
const GREYS = ["#3A3A44", "#6A6A74", "#9A9AA2", "#C4C4CA", "#E6E6EA"];
const toGrey = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const l = (((n >> 16) & 255) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255;
  return GREYS[Math.min(4, Math.floor(l * 5))];
};

const personRows = (v: Variant, mood: string, look: number, walkFrame: number, phone: boolean) => {
  const r = [
    "...hhhhhh...",
    "..hhhhhhhh..",
    "..hssssssh..",
    "..ssssssss..",
    "..ssssssss..",
    "..ssssssss..",
    "...ssssss...",
    "....ssss....",
    "..bbbbbbbb..",
    ".bbbbbbbbbb.",
    ".sbbbbbbbbs.",
    ".sbbbbbbbbs.",
    "..bbbbbbbb..",
    "..llllllll..",
    "..lll..lll..",
    "..lll..lll..",
    "..lll..lll..",
    ".kkkk..kkkk.",
  ].map((row) => row.split(""));
  if (walkFrame === 1) {
    r[14] = "..lll...lll.".split("");
    r[15] = ".lll....lll.".split("");
    r[16] = ".lll.....ll.".split("");
    r[17] = "kkkk.....kkk".split("");
  }
  const lk = Math.round(look);
  if (mood === "shock") {
    r[3][3 + lk] = "w"; r[3][8 + lk] = "w"; r[4][3 + lk] = "e"; r[4][8 + lk] = "e";
    r[5][5] = "m"; r[5][6] = "m"; r[6][5] = "m"; r[6][6] = "m";
  } else {
    r[4][3 + lk] = "e"; r[4][8 + lk] = "e";
    if (mood === "happy") { r[5][4] = "m"; r[5][7] = "m"; r[6][5] = "m"; r[6][6] = "m"; }
    if (mood === "neutral") { r[6][5] = "m"; r[6][6] = "m"; }
    if (mood === "confused") { r[3][3] = "e"; r[5][4] = "m"; r[6][5] = "m"; r[5][6] = "m"; r[6][7] = "m"; }
  }
  if (v === "mom") { r[0][4] = "h"; r[0][7] = "h"; }
  if (v === "p1") { [2, 3, 4, 5, 6].forEach((y) => { r[y][1] = "h"; r[y][10] = "h"; }); }
  if (v === "p4") { r[1][10] = "h"; r[1][11] = "h"; }
  if (phone) { r[3][10] = "p"; r[4][10] = "p"; r[5][10] = "p"; r[3][11] = "p"; r[4][11] = "p"; r[5][11] = "p"; r[6][10] = "s"; r[10][10] = "b"; r[9][11] = "s"; r[8][11] = "s"; r[7][11] = "s"; }
  return r.map((row) => row.join(""));
};

const Emote: React.FC<{ x: number; y: number; s: number; kind: "?" | "!" | "♥"; appear: number }> = ({ x, y, s, kind, appear }) => {
  const { s: t } = useTime();
  if (t < appear) return null;
  const u = Math.max(8, snap(s * 10, 4));
  const bob = (Math.floor(t * 4) % 2) * u * 0.5;
  const glyph =
    kind === "!"
      ? ["...ww...", "...rr...", "...rr...", "...rr...", "........", "...rr...", "........"]
      : kind === "?"
        ? ["..rrrr..", ".rr..rr.", ".....rr.", "....rr..", "...rr...", "........", "...rr..."]
        : ["........", ".rr..rr.", "rrrrrrrr", "rrrrrrrr", ".rrrrrr.", "..rrrr..", "...rr..."];
  const box = ["oooooooooo", "owwwwwwwwo", "owwwwwwwwo", "owwwwwwwwo", "owwwwwwwwo", "owwwwwwwwo", "owwwwwwwwo", "owwwwwwwwo", "oooooooooo", "...oo....."];
  const bx = snap(x - 5 * u);
  const by = snap(y - 10 * u - bob);
  return (
    <g>
      <Sprite rows={box} map={{ o: PAL.outline, w: PAL.white }} x={bx} y={by} u={u} />
      <Sprite rows={glyph} map={{ r: kind === "♥" ? PAL.red : PAL.dark, w: PAL.dark }} x={bx + u} y={by + u} u={u} />
    </g>
  );
};

const Person: React.FC<PersonProps> = ({ x, y, s, variant: v, mood = "neutral", grey = 0, look = 0, phone, walk, faceHidden = 0, emote, opacity = 1 }) => {
  const { step } = useTime();
  const u = unitFor(s);
  const rows = personRows(v, mood, look, walk !== undefined ? Math.floor(walk * 4) % 2 : 0, !!phone);
  const base: Record<string, string> = { h: HAIR[v], s: SKIN[v], b: SHIRT[v], l: PAL.navy, k: PAL.dark, e: PAL.dark, m: PAL.red, w: PAL.white, p: PAL.dark };
  const g = grey > 0.5;
  const map = g ? Object.fromEntries(Object.entries(base).map(([k, c]) => [k, toGrey(c)])) : base;
  const left = snap(x - (12 * u) / 2);
  const top = snap(y - 18 * u);
  if (opacity < 0.5) return null;
  // Face glitch: random pixels replace the face region, more as faceHidden rises.
  const glitchCols = [PAL.pink, PAL.blue, PAL.yellow, PAL.dark, PAL.white, PAL.green];
  return (
    <g>
      <Sprite rows={rows} map={map} x={left} y={top} u={u} />
      {faceHidden > 0 && (
        <g shapeRendering="crispEdges">
          {Array.from({ length: 8 * 5 }).map((_, i) => {
            const cx = 2 + (i % 8);
            const cy = 2 + Math.floor(i / 8);
            if (random(`gl-${i}`) > faceHidden) return null;
            const col = glitchCols[Math.floor(random(`gc-${i}-${Math.floor(step / 3)}`) * glitchCols.length)];
            return <rect key={i} x={left + cx * u} y={top + cy * u} width={u} height={u} fill={col} />;
          })}
        </g>
      )}
      {emote && <Emote x={x} y={top - u} s={s} kind={emote} appear={0} />}
    </g>
  );
};

const dogRows = (wag: number, sniff: number) => [
  "...........aa...",
  "..........aDDDD.",
  `..........DDEDD${sniff ? "n" : "."}`,
  wag ? "t.........DDDDDn" : "..........DDDDDn",
  wag ? ".tDDDDDDDDDDc..." : "ttDDDDDDDDDDc...",
  "..DDDDDDDDDDc...",
  "..DDLLLLLLDD....",
  "..DD.DD..DD.DD..",
  "..kk.kk..kk.kk..",
];

const Dog: React.FC<DogProps> = ({ x, y, s, flip, sniff, tilt = 0 }) => {
  const { s: t } = useTime();
  const u = unitFor(s * 1.25);
  const wag = Math.floor(t * 8) % 2;
  const sn = sniff ? Math.floor(t * 10) % 2 : 0;
  const left = snap(x - 8 * u);
  const top = snap(y - 9 * u - (tilt ? u : 0));
  return (
    <Sprite
      rows={dogRows(wag, sn)}
      map={{ a: PAL.floorDark, D: PAL.orange, E: PAL.dark, n: PAL.dark, t: PAL.orange, c: PAL.red, L: PAL.cream, k: PAL.floorDark }}
      x={left}
      y={top}
      u={u}
      flip={flip}
    />
  );
};

const Defs: React.FC = () => null;

const Background: React.FC<{ scene: string }> = ({ scene }) => {
  const { s } = useTime();
  const street = scene === "title" || scene === "seen" || scene === "dog" || scene === "smell";
  const room = scene === "call" || scene === "answer" || scene === "leave";
  if (street) {
    const cloudX = snap((s * 30) % 400, 8);
    return (
      <g shapeRendering="crispEdges">
        <rect width={W} height={H} fill={PAL.sky} />
        {[
          [200, 120],
          [900, 80],
          [1500, 160],
        ].map(([cx, cy], i) => (
          <g key={i} transform={`translate(${cloudX * (i % 2 ? 1 : -1) * 0.3} 0)`}>
            <rect x={cx} y={cy} width={160} height={32} fill={PAL.white} />
            <rect x={cx + 32} y={cy - 24} width={96} height={24} fill={PAL.white} />
          </g>
        ))}
        {[
          [40, 440, 240, "#CBDBFC"],
          [320, 360, 200, PAL.wallDark],
          [560, 480, 260, "#D9A066"],
          [1300, 400, 220, "#CBDBFC"],
          [1560, 320, 320, PAL.wallDark],
        ].map(([bx, top, w, col], i) => (
          <g key={i}>
            <rect x={bx as number} y={top as number} width={w as number} height={900 - (top as number)} fill={col as string} />
            {Array.from({ length: 3 }).map((_, r) =>
              Array.from({ length: 2 }).map((__, c) => (
                <rect key={`${r}${c}`} x={(bx as number) + 32 + c * 96} y={(top as number) + 40 + r * 112} width={48} height={56} fill={(r + c + i) % 3 ? PAL.dark : PAL.yellow} />
              )),
            )}
          </g>
        ))}
        <rect x={0} y={896} width={W} height={32} fill={PAL.grass} />
        <rect x={0} y={928} width={W} height={H - 928} fill={PAL.road} />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={i * 168 + 40} y={1000} width={88} height={16} fill={PAL.white} opacity={0.7} />
        ))}
      </g>
    );
  }
  if (room) {
    return (
      <g shapeRendering="crispEdges">
        <rect width={W} height={H} fill={scene === "answer" ? PAL.wall : PAL.wall} />
        {scene === "answer" && <rect x={960} width={960} height={H} fill="#CBDBFC" />}
        {Array.from({ length: 11 }).map((_, r) =>
          Array.from({ length: 16 }).map((__, c) => (
            <rect key={`${r}-${c}`} x={c * 128 + (r % 2) * 64} y={r * 80} width={124} height={4} fill={PAL.wallDark} opacity={0.35} />
          )),
        )}
        <rect x={200} y={176} width={304} height={256} fill={PAL.outline} />
        <rect x={216} y={192} width={272} height={224} fill={PAL.sky} />
        <rect x={344} y={192} width={16} height={224} fill={PAL.outline} />
        <rect x={1416} y={216} width={176} height={136} fill={PAL.brown} />
        <rect x={1432} y={232} width={144} height={104} fill={PAL.green} />
        <rect x={0} y={928} width={W} height={H - 928} fill={PAL.floor} />
        {Array.from({ length: 16 }).map((_, i) => (
          <rect key={i} x={i * 128} y={928} width={8} height={H - 928} fill={PAL.floorDark} />
        ))}
      </g>
    );
  }
  // erased / face: night purple with a dithered glow
  return (
    <g shapeRendering="crispEdges">
      <rect width={W} height={H} fill={PAL.navy} />
      {Array.from({ length: 30 }).map((_, i) => (
        <rect key={i} x={snap(random(`st-x${i}`) * W, 8)} y={snap(random(`st-y${i}`) * 700, 8)} width={8} height={8} fill={PAL.white} opacity={(Math.floor(s * 4) + i) % 5 === 0 ? 0.2 : 0.8} />
      ))}
      <rect x={0} y={928} width={W} height={H - 928} fill={PAL.dark} />
    </g>
  );
};

const SceneWrap: React.FC<{ enter: number; children: React.ReactNode }> = ({ enter, children }) => {
  // Checkerboard wipe: black tiles clear diagonally as the scene enters.
  const T = 120;
  const cols = Math.ceil(W / T);
  const rows = Math.ceil(H / T);
  const tiles: React.ReactNode[] = [];
  if (enter < 1) {
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const d = (r + c) / (rows + cols - 2);
        if (d > enter * 1.25 - 0.15 + ((r + c) % 2) * 0.08) tiles.push(<rect key={`${r}-${c}`} x={c * T} y={r * T} width={T} height={T} fill={PAL.dark} />);
      }
  }
  return (
    <g>
      {children}
      <g shapeRendering="crispEdges">{tiles}</g>
    </g>
  );
};

const Door: React.FC<{ x: number; y: number; s: number; open: number }> = ({ x, y, s, open }) => {
  const u = unitFor(s);
  const left = snap(x - 6 * u);
  const top = snap(y - 22 * u);
  const closed = open < 0.5;
  return (
    <g shapeRendering="crispEdges">
      <rect x={left} y={top} width={12 * u} height={22 * u} fill={PAL.outline} />
      {closed ? (
        <>
          <rect x={left + u} y={top + u} width={10 * u} height={21 * u} fill={PAL.brown} />
          <rect x={left + 2 * u} y={top + 2 * u} width={8 * u} height={8 * u} fill={PAL.floorDark} />
          <rect x={left + 8 * u} y={top + 12 * u} width={u} height={u} fill={PAL.yellow} />
        </>
      ) : (
        <>
          <rect x={left + u} y={top + u} width={10 * u} height={21 * u} fill={PAL.dark} />
          <rect x={left + u} y={top + u} width={2 * u} height={21 * u} fill={PAL.brown} />
        </>
      )}
    </g>
  );
};

const Bubble: React.FC<{ x: number; y: number; s: number; torn: number }> = ({ x, y, s, torn }) => {
  const u = 16 * s;
  const rows = [
    "...oooooooooooo...",
    "..owwwwwwwwwwwwo..",
    ".owwwwwwwwwwwwwwo.",
    "owwwwwwhhhhwwwwwwo",
    "owwwwwhhhhhhwwwwwo",
    "owwwwwhsesesh wwwo".replace(" ", "w"),
    "owwwwwhsssssswwwwo",
    "owwwwwwsmmmswwwwwo",
    "owwwwwwwsssswwwwwo",
    ".owwwwwwwwwwwwwwo.",
    "..owwwwwwwwwwwwo..",
    "...oooooooooooo...",
    ".....ooo..........",
    "....owwo..........",
    "....ooo...........",
    "..oo..............",
  ];
  const left = snap(x - 9 * u);
  const top = snap(y - 6 * u);
  return (
    <Sprite
      rows={rows}
      map={{ o: PAL.outline, w: PAL.white, h: HAIR.you, s: SKIN.you, e: PAL.dark, m: PAL.red }}
      x={left}
      y={top}
      u={u}
      // Erase: pixels vanish in a random order (bubble outline last).
      keep={(cx, cy) => random(`bub-${x}-${cx}-${cy}`) * 0.9 + (rows[cy][cx] === "o" ? 0.1 : 0) >= torn}
    />
  );
};

const Rings: React.FC<{ x: number; y: number; amount: number }> = ({ x, y, amount }) => {
  const { s } = useTime();
  if (amount <= 0) return null;
  const on = Math.floor(s * 8) % 4;
  return (
    <g shapeRendering="crispEdges">
      {[0, 1, 2].map((i) =>
        i <= on ? <rect key={i} x={snap(x + i * 40)} y={snap(y - 24 - i * 24)} width={16} height={48 + i * 48} fill={i === 1 ? PAL.yellow : PAL.white} stroke={PAL.outline} strokeWidth={4} /> : null,
      )}
    </g>
  );
};

const Scent: React.FC<{ from: [number, number]; to: [number, number]; progress: number }> = ({ from, to, progress }) => {
  const { s } = useTime();
  const n = 26;
  return (
    <g shapeRendering="crispEdges">
      {Array.from({ length: n }).map((_, i) => {
        const p = i / (n - 1);
        if (p > progress) return null;
        const px = from[0] + (to[0] - from[0]) * p;
        const py = from[1] + (to[1] - from[1]) * p + Math.sin(p * 9 + s * 6) * 50;
        return <rect key={i} x={snap(px, 8)} y={snap(py, 8)} width={16} height={16} fill={i % 3 === 0 ? PAL.pink : PAL.yellow} />;
      })}
    </g>
  );
};

const Caption: React.FC<{ text: string; at: number; y?: number; size?: number }> = ({ text, at, y = 170, size = 100 }) => {
  const { s } = useTime();
  if (s < at) return null;
  const fs = Math.round(size * 0.62);
  const shown = Math.floor(ip(s, [at, at + text.length / 30], [0, text.length], (t) => t));
  const boxW = Math.max(560, text.length * fs * 0.62 + 120);
  const boxH = fs * 1.9;
  const bx = snap(960 - boxW / 2, 8);
  const by = snap(y - boxH / 2, 8);
  const blink = Math.floor(s * 3) % 2 === 0 && shown >= text.length;
  return (
    <g shapeRendering="crispEdges">
      <rect x={bx - 8} y={by - 8} width={boxW + 16} height={boxH + 16} fill={PAL.white} />
      <rect x={bx} y={by} width={boxW} height={boxH} fill={PAL.dark} />
      <rect x={bx + 8} y={by + 8} width={boxW - 16} height={boxH - 16} fill="none" stroke={PAL.navy} strokeWidth={4} />
      <text x={bx + 48} y={by + boxH / 2 + fs * 0.35} fontFamily={fontFamily} fontWeight={500} fontSize={fs} fill={PAL.white}>
        {text.slice(0, shown)}
      </text>
      {blink && <rect x={bx + boxW - 48} y={by + boxH - 40} width={20} height={12} fill={PAL.yellow} />}
    </g>
  );
};

const Overlay: React.FC = () => (
  <g opacity={0.07}>
    {Array.from({ length: H / 8 }).map((_, i) => (
      <rect key={i} x={0} y={i * 8} width={W} height={3} fill="#000" />
    ))}
  </g>
);

export const PixelTheme: Theme = {
  id: "pixel",
  step: (f) => Math.floor(f / 2.5) * 2.5, // 12 fps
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
    dial: { file: "chip-dial.wav", volume: 0.3 },
    ring: { file: "chip-ring.wav", volume: 0.3 },
    click: { file: "chip-click.wav", volume: 0.4 },
    scratch: { file: "chip-scratch.wav", volume: 0.35 },
    whoosh: { file: "chip-whoosh.wav", volume: 0.4 },
    vanish: { file: "chip-poof.wav", volume: 0.22 },
    pop: { file: "chip-pop.wav", volume: 0.35 },
    bark: { file: "chip-bark.wav", volume: 0.4 },
    murmur: { file: "chip-murmur.wav", volume: 0.25 },
    steps: { file: "chip-steps.wav", volume: 0.4 },
    door: { file: "chip-door.wav", volume: 0.45 },
    erase: { file: "chip-erase.wav", volume: 0.35 },
    faceFx: { file: "glitch.wav", volume: 0.4 },
    sniff: { file: "chip-sniff.wav", volume: 0.4 },
  },
};
