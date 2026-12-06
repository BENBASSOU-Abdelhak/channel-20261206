// Kakori 1925 - "The Train Robbery That Shook the Raj". ONE continuous desk world; the camera glides between elements.
// All timing comes from timeline.json (built from the aligned voiceover by 02-videos/kakori-1925/build_timeline.py).
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, spring, staticFile } from "remotion";
import { T } from "../../styles/dossier/tokens";
import {
  BurnFlash, clamp, CountryFocus, FilmLayer, Gate, K, MapBase, MapData, MapText, mapXY, NATION, PenPath, pinAt, printBox,
  PulseMarker, Roll, RouteLine, Stamp, StringLine, TypeLabel, useProg, useSec, wobblyEllipse, WorldCam, WorldDesk, WPrint,
} from "../../styles/dossier/kit";
import TL from "./timeline.json";
import MAPJ from "../../../public/kakori-1925/map_up.json";

const E = TL.ev;
const MAP = MAPJ as MapData;
const P = (n: string) => `kakori-1925/${n}`;
const monoW = (n: number, size: number) => n * size * (0.6 + 0.08); // Courier advance + tracking

// ---------- world layout (world px) ----------
const M = { x: 2600, y: 0 }; // map sheet origin (scale 1)
const geo = (lon: number, lat: number): [number, number] => mapXY(MAP, lon, lat);
const PL = {
  shahjahanpur: geo(79.91, 27.88), hardoi: geo(80.13, 27.4), kakori: geo(80.79, 26.87), lucknow: geo(80.95, 26.85), delhi: geo(77.21, 28.61),
  gorakhpur: geo(83.37, 26.76), faizabad: geo(82.13, 26.78), gonda: geo(81.96, 27.13), naini: geo(81.86, 25.4),
};
const TRAIN = { w: 1150, a: 1.5, keys: [{ t: 0, x: 3600, y: 2900, s: 1, r: -2.5 }] as K[] };
const CHEST = { w: 900, a: 1.5, keys: [{ t: 0, x: 4850, y: 2950, s: 1, r: 2 }] as K[] };
const BIS = { w: 560, a: 0.7347, keys: [{ t: 0, x: 5600, y: 4200, s: 1, r: -3 }] as K[] };
const ASH = { w: 560, a: 0.75, keys: [{ t: 0, x: 6450, y: 4200, s: 1, r: 3 }] as K[] };
const AZAD = { w: 620, a: 0.79, keys: [{ t: 0, x: 9700, y: 1380, s: 1, r: 2.5 }] as K[] };
const STRIP = [
  { src: "03_bismil.jpg", a: 0.7347, x: 6960, r: -3, ev: E.M_P1, lab: E.M_P1l },
  { src: "04_ashfaqulla.jpg", a: 0.75, x: 7520, r: 2, ev: E.M_P2, lab: E.M_P2l },
  { src: "06_lahiri.jpg", a: 0.806, x: 8080, r: -2, ev: E.M_P3, lab: E.M_P3l },
  { src: "07_roshan.jpg", a: 0.6947, x: 8640, r: 3, ev: E.M_P4, lab: E.M_P4l },
].map((p) => ({ ...p, w: 420, keys: [{ t: 0, x: p.x, y: 1350, s: 1, r: p.r }] as K[] }));

const CAM: K[] = [
  // ch1 - case file
  { t: 0, x: 1000, y: 800, z: 1.05 }, { t: 2.25, x: 1000, y: 792, z: 1.12 },
  // fly onto the map: pull back, arc, wide, push to Kakori
  { t: 2.5, x: 2700, y: 900, z: 0.5, r: -1.5 }, { t: 2.9, x: 4520, y: 1080, z: 0.47 }, { t: 3.55, x: 4520, y: 1080, z: 0.49 },
  { t: 4.35, x: 4440, y: 1100, z: 1.35 }, { t: 5.4, x: 4480, y: 1140, z: 1.42 },
  // to the train print
  { t: 5.62, x: 4150, y: 2000, z: 0.6, r: 1.5 }, { t: 6.0, x: 3600, y: 2900, z: 0.95 }, { t: 11.75, x: 3660, y: 2905, z: 1.0 },
  // pull back: train + chest
  { t: 12.3, x: 4230, y: 2930, z: 0.72 }, { t: 13.35, x: 4280, y: 2930, z: 0.76 },
  // HRA file card
  { t: 13.7, x: 5150, y: 2940, z: 0.68, r: 1 }, { t: 14.1, x: 6000, y: 2950, z: 1.05 }, { t: 19.15, x: 6020, y: 2950, z: 1.1 },
  // Bismil, then Ashfaqulla beside him
  { t: 19.5, x: 5800, y: 3550, z: 0.7, r: -1 }, { t: 19.95, x: 5600, y: 4200, z: 1.0 }, { t: 23.35, x: 5630, y: 4200, z: 1.06 },
  { t: 23.8, x: 6025, y: 4200, z: 0.84 }, { t: 25.25, x: 6025, y: 4200, z: 0.88 },
  // back to the chest (broken open), then the money card below it
  { t: 25.55, x: 5450, y: 3550, z: 0.62, r: 1.5 }, { t: 25.95, x: 4850, y: 3050, z: 1.0 }, { t: 26.95, x: 4850, y: 3070, z: 1.03 },
  { t: 27.35, x: 4850, y: 3480, z: 0.95 }, { t: 31.2, x: 4850, y: 3500, z: 1.02 },
  // to the Ahmad Ali card
  { t: 31.45, x: 4270, y: 3580, z: 0.8 }, { t: 31.75, x: 3700, y: 3650, z: 1.05 }, { t: 33.5, x: 3700, y: 3650, z: 1.1 },
  // ch2 - long glide across the desk to the round-up
  { t: 33.95, x: 6000, y: 2600, z: 0.4, r: -2 }, { t: 34.55, x: 8000, y: 2700, z: 1.0 }, { t: 36.9, x: 8040, y: 2700, z: 1.05 },
  { t: 37.2, x: 8500, y: 2700, z: 0.82 }, { t: 37.55, x: 9000, y: 2700, z: 1.0 }, { t: 39.45, x: 9020, y: 2700, z: 1.05 },
  // December 1927 date card
  { t: 39.7, x: 8750, y: 3150, z: 0.8, r: 1 }, { t: 40.0, x: 8500, y: 3600, z: 1.0 }, { t: 41.35, x: 8500, y: 3600, z: 1.06 },
  // fly back onto the map: four jails
  { t: 41.65, x: 6800, y: 2500, z: 0.42, r: -2 }, { t: 42.05, x: 5000, y: 1350, z: 0.95 }, { t: 43.45, x: 5000, y: 1350, z: 1.0 },
  // the strip of four prints
  { t: 43.7, x: 6100, y: 1350, z: 0.62 }, { t: 44.0, x: 7240, y: 1350, z: 1.0 }, { t: 45.5, x: 7260, y: 1350, z: 1.02 },
  { t: 46.0, x: 7800, y: 1350, z: 0.85 }, { t: 47.6, x: 7800, y: 1350, z: 0.88 },
  // Azad
  { t: 47.85, x: 8750, y: 1360, z: 0.72 }, { t: 48.2, x: 9700, y: 1380, z: 1.0 }, { t: 50.7, x: 9720, y: 1380, z: 1.05 },
  // wide over the whole desk, then home to the two poets
  { t: 51.5, x: 6300, y: 2600, z: 0.3, r: -1 }, { t: 52.9, x: 6300, y: 2650, z: 0.32 },
  { t: 53.65, x: 6025, y: 4300, z: 0.9 }, { t: TL.duration, x: 6025, y: 4310, z: 0.97 },
];

// ---------- shared pieces ----------
/** a paper card lying on the desk (case file, index card); drops in at t0 if given */
const Card: React.FC<{ x: number; y: number; w: number; h: number; rot: number; t0?: number; from?: [number, number, number]; children?: React.ReactNode; tone?: string }> =
  ({ x, y, w, h, rot, t0, from = [0, -70, 6], children, tone = T.color.paper }) => {
    const { f, fr, fps } = useSec();
    if (t0 !== undefined && f < fr(t0)) return null;
    const p = t0 === undefined ? 1 : spring({ frame: f - fr(t0), fps, config: T.motion.printIn }); const lift = 1 - p;
    return <div style={{ position: "absolute", left: x - w / 2 + lift * from[0], top: y - h / 2 + lift * from[1], width: w, height: h, transform: `rotate(${rot + lift * from[2]}deg) scale(${1 + 0.22 * lift})`, opacity: Math.min(1, p * 2.5), background: tone, boxShadow: `0 ${18 + 40 * lift}px ${40 + 50 * lift}px rgba(0,0,0,0.55), 0 3px 8px rgba(0,0,0,0.5)` }}>
      <Img src={staticFile("paper.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.75, mixBlendMode: "multiply" }} />
      <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 60px rgba(90,60,30,0.35)" }} />
      {children}
    </div>;
  };
const Ink: React.FC<{ x: number; y: number; size: number; children: React.ReactNode; serif?: boolean; color?: string; w?: number; center?: boolean }> = ({ x, y, size, children, serif, color = T.color.ink, w, center }) =>
  <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: center ? "center" : undefined, fontFamily: serif ? T.font.serif : T.font.mono, fontWeight: 700, fontSize: size, color, letterSpacing: serif ? 0 : "0.08em", lineHeight: 1, whiteSpace: "nowrap" }}>{children}</div>;
/** big number rolling up with thousands separators */
const NumRoll: React.FC<{ t: number; t2: number; to: number }> = ({ t, t2, to }) => {
  const { s } = useSec(); const v = Math.round(interpolate(s, [t, t2], [0, to], { ...clamp, easing: Easing.out(Easing.quad) }));
  const land = s >= t2 ? interpolate(s, [t2, t2 + 0.25], [1.08, 1], clamp) : 1;
  return <span style={{ display: "inline-block", opacity: s < t - 0.05 ? 0 : 1, transform: `scale(${land})` }}>{v.toLocaleString("en-US")}</span>;
};
const svgFull = { position: "absolute", left: 0, top: 0, overflow: "visible" } as const;

// ---------- ch1 elements ----------
const CaseFile: React.FC = () => {
  const { s } = useSec(); const yOp = interpolate(s, [E.A_year.t - 0.05, E.A_year.t + 0.12], [0, 1], clamp);
  const dot = interpolate(s, [E.A_year.t2, E.A_year.t2 + 0.12], [0, 1], clamp);
  return <Card x={1000} y={800} w={1300} h={760} rot={-1.5}>
    <TypeLabel text={E.A_cid.text} t={E.A_cid.t} cps={E.A_cid.cps} size={30} bar={false} style={{ left: 70, top: 60 }} />
    <div style={{ position: "absolute", left: 70, top: 108, width: 1160, height: 2, background: "rgba(40,30,20,0.45)" }} />
    <TypeLabel text={E.A_day.text} t={E.A_day.t} cps={E.A_day.cps} size={36} style={{ left: 70, top: 150 }} />
    <div style={{ position: "absolute", left: 0, top: 250, width: 1300, textAlign: "center", fontFamily: T.font.serif, fontWeight: 700, fontSize: 230, lineHeight: 1, color: T.color.ink, opacity: yOp }}>
      <Roll from={E.A_year.from} to={E.A_year.to} t={E.A_year.t} t2={E.A_year.t2} /><span style={{ color: T.color.red, opacity: dot }}>.</span>
    </div>
    <svg width={1300} height={760} style={svgFull}>
      <PenPath d="M330,540 C470,552 640,532 800,546 S930,538 975,548" t={E.A_ul.t} dur={E.A_ul.dur} width={7} />
    </svg>
    <Ink x={70} y={650} size={22} color="rgba(40,30,20,0.6)">FILE: 8 DOWN - LUCKNOW DIVISION</Ink>
  </Card>;
};

const MapSheet: React.FC = () => {
  const sh = MAP.shapes; const K_ = PL.kakori;
  const city = (p: [number, number], name: string, dx: number, dy: number, anchor: "start" | "middle" | "end" = "start") => <g>
    <circle cx={p[0]} cy={p[1]} r={9} fill={T.color.ink} /><text x={p[0] + dx} y={p[1] + dy} fontFamily={T.font.serif} fontSize={30} fill="rgba(40,30,20,0.7)" textAnchor={anchor}>{name}</text></g>;
  const { s } = useSec(); const jailOp = (i: number) => interpolate(s, [E.L_jails.t + i * 0.2, E.L_jails.t + i * 0.2 + 0.3], [0, 1], clamp);
  const jail = (p: [number, number], name: string, dx: number, dy: number, i: number, anchor: "start" | "middle" | "end") =>
    <text x={p[0] + dx} y={p[1] + dy} fontFamily={T.font.mono} fontWeight={700} fontSize={34} letterSpacing="0.08em" fill={T.color.red} opacity={jailOp(i)} textAnchor={anchor}>{name}</text>;
  return <MapBase map={MAP} x={M.x} y={M.y} s={1}
    land={(n) => n === "British Raj" ? "rgba(222,204,160,0.62)" : "rgba(196,178,136,0.45)"}
    svg={<>
      <CountryFocus d={sh["British Raj"]} t={E.B_map.t + 0.2} rgb={NATION.neutral} id="raj" />
      <MapText x={1450} y={1490} text="UNITED  PROVINCES" size={44} spacing={0.35} />
      <MapText x={2500} y={800} text="NEPAL" size={40} /><MapText x={3200} y={330} text="TIBET" size={40} />
      <MapText x={700} y={1700} text="BRITISH  INDIA" size={48} spacing={0.45} />
      {city(PL.delhi, "Delhi", 18, -16)}{city(PL.shahjahanpur, "Shahjahanpur", -16, -18, "end")}{city(PL.lucknow, "Lucknow", 14, 44)}
      <RouteLine d={`M${PL.shahjahanpur[0]},${PL.shahjahanpur[1]} Q${PL.hardoi[0] - 20},${PL.hardoi[1] + 40} ${K_[0]},${K_[1]}`} t={E.B_route.t} dur={E.B_route.dur} width={8} />
      <PulseMarker x={K_[0]} y={K_[1]} t={E.B_kak.t} r={13} />
      <PenPath d={wobblyEllipse(K_[0], K_[1], 95, 70, 3)} t={E.B_circle.t} dur={E.B_circle.dur} width={7} />
      {[PL.gorakhpur, PL.faizabad, PL.gonda, PL.naini].map((p, i) => <PulseMarker key={i} x={p[0]} y={p[1]} t={E.L_jails.t + i * 0.2} r={12} />)}
      {jail(PL.gorakhpur, "GORAKHPUR", 26, -26, 0, "start")}{jail(PL.faizabad, "FAIZABAD", 30, 58, 1, "middle")}
      {jail(PL.gonda, "GONDA", 0, -34, 2, "middle")}{jail(PL.naini, "NAINI", 30, 12, 3, "start")}
    </>}>
    <TypeLabel text={E.B_kak.text} t={E.B_kak.t} cps={E.B_kak.cps} size={34} style={{ left: K_[0] - 290, top: K_[1] - 118 }} />
    <TypeLabel text={E.B_chain.text} t={E.B_chain.t} cps={E.B_chain.cps} size={30} style={{ left: K_[0] - 420, top: K_[1] + 70, background: T.color.red, color: "#f6eee0" }} />
  </MapBase>;
};

const Train: React.FC = () => {
  const { b, W } = printBox(TRAIN.w, TRAIN.a);
  return <WPrint src={P("01_train.jpg")} aspect={TRAIN.a} w={TRAIN.w} keys={TRAIN.keys} t0={E.C_train.t} from={[-220, -40, 8]}>
    <TypeLabel text={E.C_l1.text} t={E.C_l1.t} cps={E.C_l1.cps} size={26} style={{ left: -25, top: -47 }} />
    <TypeLabel text={E.C_l2.text} t={E.C_l2.t} cps={E.C_l2.cps} size={26} style={{ left: -25, top: -2 }} />
    <TypeLabel text={E.C_men.text} t={E.C_men.t} cps={E.C_men.cps} size={30} style={{ left: W - 360, top: -58, background: T.color.red, color: "#f6eee0" }} />
    <svg width={W} height={900} style={svgFull}>
      <PenPath d={`M${W - 360},${-6} C${W - 260},${2} ${W - 150},${-8} ${W - 50},${0}`} t={E.C_ul.t} dur={E.C_ul.dur} width={6} />
      <PenPath d={wobblyEllipse(b + 711, b + 395, 270, 205, 5)} t={E.C_ul.t + 0.35} dur={0.5} width={6} />
    </svg>
  </WPrint>;
};

const Chest: React.FC = () => {
  const { b, W } = printBox(CHEST.w, CHEST.a); const lx = b + 0.514 * CHEST.w, ly = b + 0.5 * CHEST.w / CHEST.a;
  return <WPrint src={P("02_chest.jpg")} aspect={CHEST.a} w={CHEST.w} keys={CHEST.keys} t0={E.D_chest.t} from={[320, -60, -9]}>
    <TypeLabel text={E.D_lab.text} t={E.D_lab.t} cps={E.D_lab.cps} size={26} style={{ left: -25, top: -47 }} />
    <svg width={W} height={800} style={svgFull}>
      <PenPath d={wobblyEllipse(lx, ly, 105, 130, 2)} t={E.D_circle.t} dur={E.D_circle.dur} width={6} />
      <PenPath d={`M${lx - 190},${ly - 150} L${lx + 200},${ly + 160}`} t={E.G_strike.t} dur={E.G_strike.dur} width={9} />
      <PenPath d={`M${lx + 190},${ly - 150} L${lx - 200},${ly + 160}`} t={E.G_strike.t + 0.2} dur={E.G_strike.dur} width={9} />
    </svg>
  </WPrint>;
};

const HraCard: React.FC = () => <Card x={6000} y={2950} w={1000} h={560} rot={1.2} t0={13.75} from={[200, -80, 7]}>
  <TypeLabel text={E.E_h1.text} t={E.E_h1.t} cps={E.E_h1.cps} size={32} bar={false} style={{ left: 55, top: 70 }} />
  <TypeLabel text={E.E_h2.text} t={E.E_h2.t} cps={E.E_h2.cps} size={26} bar={false} style={{ left: 55, top: 135, color: T.color.inkSoft }} />
  <div style={{ position: "absolute", left: 55, top: 195, width: 890, height: 2, background: "rgba(40,30,20,0.4)" }} />
  <TypeLabel text={E.E_h3.text} t={E.E_h3.t} cps={E.E_h3.cps} size={34} style={{ left: 55, top: 270 }} />
  <svg width={1000} height={560} style={svgFull}>
    <PenPath d="M55,350 C240,362 470,344 700,356" t={E.E_ul.t} dur={E.E_ul.dur} width={7} />
  </svg>
  <Ink x={55} y={470} size={20} color="rgba(40,30,20,0.55)">ARMED REVOLUTIONARY GROUP</Ink>
</Card>;

const Poets: React.FC = () => {
  const { s } = useSec(); const hB = printBox(BIS.w, BIS.a).H, hA = printBox(ASH.w, ASH.a).H;
  return <>
    <WPrint src={P("03_bismil.jpg")} aspect={BIS.a} w={BIS.w} keys={BIS.keys} t0={E.F_bis.t} from={[-160, -80, -8]}>
      <TypeLabel text={E.F_bl1.text} t={E.F_bl1.t} cps={E.F_bl1.cps} size={26} style={{ left: -25, top: -47 }} />
      <TypeLabel text={E.F_bl2.text} t={E.F_bl2.t} cps={E.F_bl2.cps} size={26} style={{ left: -25, top: -2 }} />
      <TypeLabel text={E.P_hindu.text} t={E.P_hindu.t} cps={E.P_hindu.cps} size={28} style={{ left: 20, top: hB + 16 }} />
    </WPrint>
    <WPrint src={P("04_ashfaqulla.jpg")} aspect={ASH.a} w={ASH.w} keys={ASH.keys} t0={E.F_ash.t} from={[160, -80, 8]}>
      <TypeLabel text={E.F_al1.text} t={E.F_al1.t} cps={E.F_al1.cps} size={26} style={{ left: -25, top: -47 }} />
      <TypeLabel text={E.P_muslim.text} t={E.P_muslim.t} cps={E.P_muslim.cps} size={28} style={{ left: 20, top: hA + 16 }} />
    </WPrint>
    <svg width={12000} height={6000} style={svgFull}>
      <StringLine a={pinAt(BIS.w, BIS.a, BIS.keys, s)} b={pinAt(ASH.w, ASH.a, ASH.keys, s)} t={E.F_str.t} dur={E.F_str.dur} sag={90} />
    </svg>
    <Stamp text="19 DEC 1927" t={E.P_stamp.t} x={6025} y={4470} rot={-6} size={54} />
  </>;
};

const MoneyCard: React.FC = () => <Card x={4850} y={3600} w={900} h={330} rot={-1} t0={E.G_card.t} from={[0, 120, -5]}>
  <Ink x={40} y={36} size={24} color="rgba(40,30,20,0.6)">TAKEN FROM THE CHEST</Ink>
  <Ink x={0} y={82} w={900} center serif size={140}>
    <span style={{ fontSize: 70, marginRight: 18 }}>Rs</span><NumRoll t={E.G_num.t} t2={E.G_num.t2} to={4601} />
  </Ink>
  <TypeLabel text={E.G_annas.text} t={E.G_annas.t} cps={E.G_annas.cps} size={26} bar={false} style={{ left: 450 - monoW(17, 26) / 2, top: 262 }} />
  <svg width={900} height={330} style={svgFull}>
    <PenPath d={wobblyEllipse(450, 160, 400, 120, 4)} t={E.O_pen.t} dur={E.O_pen.dur} width={12} />
  </svg>
</Card>;

const VictimCard: React.FC = () => <Card x={3700} y={3650} w={700} h={260} rot={1.5} t0={E.H_card.t} from={[-150, 60, -6]}>
  <div style={{ position: "absolute", inset: 18, border: "3px solid rgba(29,25,20,0.8)" }} />
  <TypeLabel text={E.H_name.text} t={E.H_name.t} cps={E.H_name.cps} size={50} bar={false} style={{ left: 50, top: 50 }} />
  <TypeLabel text={E.H_role.text} t={E.H_role.t} cps={E.H_role.cps} size={28} style={{ left: 50, top: 150 }} />
</Card>;

// ---------- ch2 elements ----------
const Roundup: React.FC = () => <>
  <Card x={8000} y={2700} w={800} h={330} rot={-1.5} t0={E.I_card.t} from={[-200, -60, -6]}>
    <Ink x={40} y={34} size={24} color="rgba(40,30,20,0.6)">U.P. POLICE ROUND-UP</Ink>
    <Ink x={0} y={80} w={800} center serif size={150}><NumRoll t={E.I_num.t} t2={E.I_num.t2} to={40} /></Ink>
    <Ink x={0} y={250} w={800} center size={26} color="rgba(40,30,20,0.75)">MEN ARRESTED</Ink>
  </Card>
  <Stamp text="ARRESTED" t={E.I_stamp.t} x={8250} y={2600} rot={-9} size={40} />
  <Card x={9000} y={2700} w={900} h={420} rot={1.2} t0={E.J_card.t} from={[220, -60, 7]}>
    <TypeLabel text={E.J_t1.text} t={E.J_t1.t} cps={E.J_t1.cps} size={28} bar={false} style={{ left: 55, top: 70 }} />
    <div style={{ position: "absolute", left: 55, top: 130, width: 790, height: 2, background: "rgba(40,30,20,0.4)" }} />
    <TypeLabel text={E.J_t2.text} t={E.J_t2.t} cps={E.J_t2.cps} size={46} style={{ left: 55, top: 190 }} />
    <Ink x={55} y={330} size={22} color="rgba(40,30,20,0.55)">KAKORI CONSPIRACY CASE - 1926-27</Ink>
  </Card>
</>;

const Date1927: React.FC = () => {
  const { s } = useSec(); const rule = useProg(E.K_year.t, 0.45); const yOp = interpolate(s, [E.K_year.t - 0.05, E.K_year.t + 0.12], [0, 1], clamp);
  const dot = interpolate(s, [E.K_year.t2, E.K_year.t2 + 0.12], [0, 1], clamp); const cx = 8500, cy = 3600;
  return <>
    <TypeLabel text={E.K_month.text} t={E.K_month.t} cps={E.K_month.cps} size={36} bar={false} style={{ color: T.color.title, left: cx - monoW(8, 36) / 2, top: cy - 160 }} />
    <div style={{ position: "absolute", left: cx - 960, width: 1920, top: cy - 100, textAlign: "center", fontFamily: T.font.serif, fontWeight: 700, fontSize: 190, lineHeight: 1, color: T.color.title, opacity: yOp, textShadow: "0 6px 30px rgba(0,0,0,0.6)" }}>
      <Roll from={E.K_year.from} to={E.K_year.to} t={E.K_year.t} t2={E.K_year.t2} /><span style={{ color: T.color.red, opacity: dot }}>.</span>
    </div>
    <div style={{ position: "absolute", top: cy + 125, left: cx - 290 - 240 * rule, width: 240 * rule, height: 2, background: "rgba(239,230,210,0.55)" }} />
    <div style={{ position: "absolute", top: cy + 125, left: cx + 290, width: 240 * rule, height: 2, background: "rgba(239,230,210,0.55)" }} />
  </>;
};

const Strip: React.FC = () => {
  const { s } = useSec(); const pins = STRIP.map((p) => pinAt(p.w, p.a, p.keys, s)); const strs = [E.M_s1, E.M_s2, E.M_s3];
  return <>
    {STRIP.map((p, i) => <WPrint key={p.src} src={P(p.src)} aspect={p.a} w={p.w} keys={p.keys} t0={p.ev.t} from={[120, -90, i % 2 ? 8 : -8]}>
      <TypeLabel text={p.lab.text} t={p.lab.t} cps={p.lab.cps} size={26} style={{ left: 6, top: printBox(p.w, p.a).H + 14 }} />
    </WPrint>)}
    <svg width={12000} height={6000} style={svgFull}>
      {strs.map((e, i) => <StringLine key={i} a={pins[i]} b={pins[i + 1]} t={e.t} dur={e.dur} sag={50} />)}
    </svg>
  </>;
};

const Azad: React.FC = () => <>
  <WPrint src={P("08_azad.jpg")} aspect={AZAD.a} w={AZAD.w} keys={AZAD.keys} t0={E.N_azad.t} from={[260, -60, 9]}>
    <TypeLabel text={E.N_name.text} t={E.N_name.t} cps={E.N_name.cps} size={28} style={{ left: 6, top: printBox(AZAD.w, AZAD.a).H + 14 }} />
  </WPrint>
  <Stamp text="NEVER CAUGHT" t={E.N_stamp.t} x={9700} y={1560} rot={-10} size={56} />
</>;

export const KakoriVideo: React.FC = () => {
  const { s } = useSec(); const end = interpolate(s, [TL.duration - 0.5, TL.duration], [0, 1], clamp);
  return <AbsoluteFill style={{ background: T.color.desk }}>
    <Gate shakes={[E.C_halt.t, E.H_shot.t, E.I_stamp.t, E.N_stamp.t, E.P_stamp.t]}>
      <WorldCam keys={CAM}>
        <WorldDesk w={11500} h={5600} />
        <CaseFile />
        <MapSheet />
        <Train />
        <Chest />
        <HraCard />
        <MoneyCard />
        <VictimCard />
        <Poets />
        <Roundup />
        <Date1927 />
        <Strip />
        <Azad />
      </WorldCam>
    </Gate>
    <BurnFlash t={E.H_shot.t} dur={0.45} color="255,240,215" />
    <BurnFlash t={E.I_burn.t} dur={0.5} />
    <FilmLayer vignette={0.88} />
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
    <Audio src={staticFile("kakori-1925/mix.wav")} />
  </AbsoluteFill>;
};
