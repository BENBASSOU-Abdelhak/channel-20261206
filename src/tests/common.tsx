import React, { createContext, useContext } from "react";
import { Easing, interpolate } from "remotion";

// Shared timeline for the 3 style tests. Times are in seconds and come from the
// whisperX word timings of voiceover.mp3 (first 15.3 s, ending after "odeur").
export const FPS = 30;
export const CLIP_SECONDS = 15.3;
export const CLIP_FRAMES = Math.round(CLIP_SECONDS * FPS);
export const W = 1920;
export const H = 1080;

export type SceneKey =
  | "call"
  | "answer"
  | "title"
  | "seen"
  | "leave"
  | "erased"
  | "dog"
  | "face"
  | "smell";

export const SCENES: { key: SceneKey; start: number; end: number }[] = [
  { key: "call", start: 0, end: 1.5 }, // "Tu appelles ta mère."
  { key: "answer", start: 1.5, end: 3.5 }, // "Pardon… qui êtes-vous ?"
  { key: "title", start: 3.5, end: 6.62 }, // "Et si tout le monde t'oubliait, sauf ton chien ?"
  { key: "seen", start: 6.62, end: 7.75 }, // "Les gens te voient."
  { key: "leave", start: 7.75, end: 9.5 }, // "Mais dès que tu quittes la pièce,"
  { key: "erased", start: 9.5, end: 10.96 }, // "tu quittes leur mémoire."
  { key: "dog", start: 10.96, end: 11.9 }, // "Sauf lui."
  { key: "face", start: 11.9, end: 13.6 }, // "Il ne retient pas ton visage."
  { key: "smell", start: 13.6, end: CLIP_SECONDS }, // "Il retient ton odeur."
];

export type SfxKey =
  | "dial"
  | "ring"
  | "click"
  | "scratch"
  | "whoosh"
  | "vanish"
  | "pop"
  | "bark"
  | "murmur"
  | "steps"
  | "door"
  | "erase"
  | "faceFx"
  | "sniff";

// When each sound plays (seconds). Each style maps keys to its own files.
export const SFX_EVENTS: { key: SfxKey; at: number }[] = [
  { key: "dial", at: 0.05 },
  { key: "ring", at: 0.6 },
  { key: "click", at: 1.5 },
  { key: "scratch", at: 2.45 },
  { key: "whoosh", at: 3.5 },
  { key: "vanish", at: 4.45 },
  { key: "vanish", at: 4.57 },
  { key: "vanish", at: 4.69 },
  { key: "vanish", at: 4.81 },
  { key: "vanish", at: 4.93 },
  { key: "pop", at: 5.35 },
  { key: "bark", at: 5.72 },
  { key: "murmur", at: 6.62 },
  { key: "steps", at: 7.8 },
  { key: "door", at: 8.98 },
  { key: "erase", at: 9.72 },
  { key: "bark", at: 10.98 },
  { key: "pop", at: 11.35 },
  { key: "faceFx", at: 12.4 },
  { key: "sniff", at: 13.85 },
];

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// interpolate on seconds, clamped, with an optional easing.
export const ip = (
  s: number,
  input: [number, number],
  output: [number, number],
  easing: (t: number) => number = Easing.inOut(Easing.cubic),
) => interpolate(s, input, output, { ...clamp, easing });

export const pop = (s: number, at: number, dur = 0.3) =>
  interpolate(s, [at, at + dur * 0.6, at + dur], [0, 1.15, 1], clamp);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const mixHex = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (p: number, sh: number) => (p >> sh) & 255;
  const c = [16, 8, 0].map((sh) => Math.round(lerp(ch(pa, sh), ch(pb, sh), t)));
  return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
};

// Time (in seconds, after style-specific frame stepping) shared through context
// so every drawn element can animate without prop drilling.
export const TimeCtx = createContext({ s: 0, step: 0 });
export const useTime = () => useContext(TimeCtx);

export type Mood = "neutral" | "happy" | "shock" | "confused" | "sad";
export type Variant = "you" | "mom" | "p1" | "p2" | "p3" | "p4";

export type PersonProps = {
  x: number;
  y: number;
  s: number;
  variant: Variant;
  mood?: Mood;
  grey?: number; // 0..1 forgotten / faded
  look?: number; // -1 (left) .. 1 (right)
  phone?: boolean;
  walk?: number; // walk phase in cycles, undefined = standing
  faceHidden?: number; // 0..1
  emote?: "?" | "!" | "♥" | null; // used by styles that show emotes
  opacity?: number;
  point?: -1 | 1; // arm stretched out to the left (-1) or right (1)
};

export type DogProps = {
  x: number;
  y: number;
  s: number;
  flip?: boolean; // face left
  sniff?: boolean;
  tilt?: number; // head tilt in degrees
  color?: "terra" | "mustard"; // mustard = a second, different dog
  growl?: number; // 0..1 teeth + shake
};

export type Theme = {
  id: string;
  step: (frame: number) => number; // frame quantisation (stop-motion feel)
  Defs: React.FC;
  Background: React.FC<{ scene: string }>;
  SceneWrap: React.FC<{ enter: number; children: React.ReactNode }>;
  Person: React.FC<PersonProps>;
  Dog: React.FC<DogProps>;
  Door: React.FC<{ x: number; y: number; s: number; open: number }>;
  Bubble: React.FC<{ x: number; y: number; s: number; torn: number }>;
  Rings: React.FC<{ x: number; y: number; amount: number }>;
  Emote: React.FC<{ x: number; y: number; s: number; kind: "?" | "!" | "♥"; appear: number }>;
  Scent: React.FC<{ from: [number, number]; to: [number, number]; progress: number }>;
  Caption: React.FC<{ text: string; at: number; y?: number; size?: number }>;
  Overlay: React.FC;
  sfx: Record<SfxKey, { file: string; volume: number }>;
};
