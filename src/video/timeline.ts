// Timeline for « Et si tout le monde t'oubliait, sauf ton chien ? ».
// Every time is a whisperX word start (voiceover.words.json), in seconds. See plan.md.
export const FPS = 30;
export const VO_SECONDS = 48.67;
export const DURATION = Math.ceil(VO_SECONDS * FPS);

export type VideoScene =
  | "call"
  | "answer"
  | "title"
  | "seen"
  | "leave"
  | "erased"
  | "dog"
  | "face"
  | "smell"
  | "noses"
  | "stranger"
  | "growl"
  | "leg"
  | "calendar"
  | "name"
  | "evening"
  | "man"
  | "hisdog"
  | "toi"
  | "asks"
  | "notebook"
  | "cta";

// Scenes 10–11 (both noses) and 22–25 (the notebook) are one continuous set each,
// with the new visual for each sentence happening inside it.
export const SCENES: { key: VideoScene; start: number }[] = [
  { key: "call", start: 0 }, // Tu appelles ta mère.
  { key: "answer", start: 1.51 }, // Pardon ? Qui êtes-vous ?
  { key: "title", start: 3.55 }, // Et si tout le monde t'oubliait, sauf ton chien ?
  { key: "seen", start: 6.64 }, // Les gens te voient.
  { key: "leave", start: 7.76 }, // Mais dès que tu quittes la pièce,
  { key: "erased", start: 9.52 }, // tu quittes leur mémoire.
  { key: "dog", start: 10.98 }, // Sauf lui.
  { key: "face", start: 11.92 }, // Il ne retient pas ton visage.
  { key: "smell", start: 13.62 }, // Il retient ton odeur.
  { key: "noses", start: 15.19 }, // Ton nez… / Le sien…
  { key: "stranger", start: 20.93 }, // « Ce chien n'est pas à vous ! »
  { key: "growl", start: 22.45 }, // Il grogne.
  { key: "leg", start: 23.45 }, // Il ne lâche pas ta jambe.
  { key: "calendar", start: 25.07 }, // Un mois plus tard,
  { key: "name", start: 26.01 }, // tu as oublié le son de ton prénom.
  { key: "evening", start: 28.16 }, // Un soir, ton chien t'entraîne vers un banc.
  { key: "man", start: 30.72 }, // Un homme seul.
  { key: "hisdog", start: 31.98 }, // À ses pieds, un chien qui ne le quitte pas des yeux.
  { key: "toi", start: 34.95 }, // « Toi aussi ? »
  { key: "asks", start: 35.93 }, // Et pour la première fois, quelqu'un te demande ton prénom.
  { key: "notebook", start: 39.17 }, // Il sort un carnet. 43 noms. Tous oubliés. Tous avec un chien.
  { key: "cta", start: 44.64 }, // Qui voudrais-tu qu'on n'oublie jamais ? …
];

export const sceneEnd = (i: number) => (i + 1 < SCENES.length ? SCENES[i + 1].start : VO_SECONDS);

// Sound effects: file in public/sfx, start time (on the word), volume.
export const SFX: { file: string; at: number; volume: number }[] = [
  { file: "phone-ring.wav", at: 0.29, volume: 0.45 }, // appelles
  { file: "phone-click.wav", at: 1.51, volume: 0.6 }, // Pardon
  { file: "record-scratch.wav", at: 2.41, volume: 0.4 }, // Qui
  { file: "whoosh.wav", at: 3.56, volume: 0.5 }, // Et
  ...[4.4, 4.52, 4.64, 4.76, 4.88].map((at) => ({ file: "pop.wav", at, volume: 0.4 })), // t'oubliait
  { file: "dog-bark.wav", at: 5.76, volume: 0.55 }, // chien
  { file: "crowd-murmur.wav", at: 6.64, volume: 0.25 }, // Les
  { file: "footsteps.wav", at: 8.34, volume: 0.5 }, // quittes
  { file: "door-shut.wav", at: 9.25, volume: 0.6 }, // end of pièce
  { file: "paper-tear.wav", at: 10.1, volume: 0.65 }, // mémoire
  { file: "dog-bark.wav", at: 10.98, volume: 0.55 }, // Sauf
  { file: "pop.wav", at: 11.22, volume: 0.6 }, // lui
  { file: "paper-tear.wav", at: 12.76, volume: 0.5 }, // visage
  { file: "dog-sniff.wav", at: 14.31, volume: 0.6 }, // odeur
  { file: "whoosh.wav", at: 15.19, volume: 0.45 }, // Ton
  { file: "counter-tick.wav", at: 16.29, volume: 0.35 }, // six
  { file: "dog-sniff.wav", at: 18.61, volume: 0.55 }, // sien
  { file: "counter-tick.wav", at: 19.23, volume: 0.35 }, // jusqu'à
  { file: "pop.wav", at: 20.17, volume: 0.6 }, // millions
  { file: "footsteps.wav", at: 20.93, volume: 0.45 }, // Ce
  { file: "pop.wav", at: 21.77, volume: 0.6 }, // vous
  { file: "dog-growl.wav", at: 22.65, volume: 0.65 }, // grogne
  { file: "footsteps.wav", at: 24.23, volume: 0.4 }, // jambe
  ...[25.07, 25.33, 25.59].map((at) => ({ file: "paper-tear.wav", at, volume: 0.4 })), // Un mois
  { file: "whoosh.wav", at: 26.36, volume: 0.4 }, // oublié
  { file: "pop.wav", at: 27.28, volume: 0.55 }, // prénom
  { file: "footsteps.wav", at: 29.24, volume: 0.45 }, // t'entraîne
  { file: "pop.wav", at: 30.0, volume: 0.55 }, // banc
  { file: "dog-bark.wav", at: 33.1, volume: 0.3 }, // chien
  { file: "pop.wav", at: 34.31, volume: 0.5 }, // yeux
  { file: "pop.wav", at: 34.95, volume: 0.55 }, // Toi
  { file: "pop.wav", at: 37.93, volume: 0.55 }, // demande
  { file: "pop.wav", at: 38.37, volume: 0.5 }, // prénom
  { file: "page-flip.wav", at: 40.51, volume: 0.6 }, // carnet
  { file: "pop.wav", at: 40.98, volume: 0.6 }, // 43
  { file: "paper-tear.wav", at: 42.04, volume: 0.35 }, // oubliés
  ...[43.54, 43.64, 43.74, 43.84].map((at) => ({ file: "pop.wav", at, volume: 0.35 })), // avec…
  { file: "dog-bark.wav", at: 43.94, volume: 0.45 }, // chien
  { file: "pop.wav", at: 46.4, volume: 0.55 }, // Dis-le
  { file: "pop.wav", at: 47.66, volume: 0.55 }, // abonne-toi
  { file: "phone-click.wav", at: 48.31, volume: 0.6 }, // suite
];
