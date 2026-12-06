import React from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Audio } from "@remotion/media";
import { CLIP_FRAMES, H, SCENES, SFX_EVENTS, SceneKey, Theme, TimeCtx, W, ip, useTime } from "./common";

const Scene: React.FC<{ theme: Theme; k: SceneKey; start: number }> = ({ theme: T, k, start }) => {
  const { s } = useTime();
  const enter = ip(s, [start, start + 0.3], [0, 1]);
  const P = T.Person;
  const D = T.Dog;

  let content: React.ReactNode = null;
  switch (k) {
    case "call": {
      // "Tu appelles ta mère."
      content = (
        <>
          <P x={860} y={930} s={1.7} variant="you" phone mood="neutral" />
          <T.Rings x={1030} y={420} amount={ip(s, [0.55, 0.75], [0, 1])} />
          <T.Caption text="Appel : Maman" at={0.25} y={170} size={70} />
        </>
      );
      break;
    }
    case "answer": {
      // "Pardon… qui êtes-vous ?"
      const shock = s > 2.45;
      content = (
        <>
          <P x={560} y={930} s={1.5} variant="you" phone mood={shock ? "shock" : "happy"} emote={shock ? "!" : null} />
          <P
            x={ip(s, [1.5, 1.85], [2200, 1380])}
            y={930}
            s={1.5}
            variant="mom"
            phone
            look={-1}
            mood={s > 2.3 ? "confused" : "neutral"}
          />
          <T.Emote x={1380} y={330} s={1.3} kind="?" appear={2.35} />
          <T.Caption text="Qui êtes-vous ?" at={2.4} />
        </>
      );
      break;
    }
    case "title": {
      // "Et si tout le monde t'oubliait, sauf ton chien ?"
      const xs = [330, 640, 960, 1280, 1590];
      const variants = ["p1", "mom", "p2", "p3", "p4"] as const;
      content = (
        <>
          {xs.map((x, i) => (
            <P
              key={i}
              x={x}
              y={880}
              s={1.15}
              variant={variants[i]}
              look={i < 2 ? 1 : i > 2 ? -1 : 0}
              grey={ip(s, [4.45 + i * 0.12, 4.62 + i * 0.12], [0, 1])}
              mood={s > 4.6 + i * 0.12 ? "confused" : "happy"}
            />
          ))}
          <D x={ip(s, [5.35, 5.7], [2150, 960])} y={1000 - Math.abs(Math.sin(Math.max(0, s - 5.35) * 9)) * (s < 5.9 ? 60 : 0)} s={1.5} flip />
          <T.Caption text="Et si tout le monde t'oubliait…" at={3.6} y={160} size={92} />
          <T.Caption text="…sauf ton chien ?" at={5.35} y={300} size={92} />
        </>
      );
      break;
    }
    case "seen": {
      // "Les gens te voient."
      content = (
        <>
          <P x={400} y={930} s={1.35} variant="p2" look={1} mood="neutral" />
          <P x={960} y={930} s={1.6} variant="you" mood="happy" />
          <P x={1480} y={930} s={1.35} variant="p3" look={-1} mood="neutral" />
          <P x={1760} y={930} s={1.2} variant="p1" look={-1} mood="happy" />
          <T.Caption text="Ils te voient." at={6.75} y={170} />
        </>
      );
      break;
    }
    case "leave": {
      // "Mais dès que tu quittes la pièce,"
      const x = ip(s, [7.8, 8.85], [700, 1560]);
      const open = s < 8.88 ? 1 : ip(s, [8.88, 9.0], [1, 0]);
      content = (
        <>
          <T.Door x={1560} y={930} s={1.6} open={open} />
          <P x={300} y={930} s={1.35} variant="p2" look={1} mood="neutral" />
          <P
            x={x}
            y={930}
            s={1.5}
            variant="you"
            look={1}
            walk={s > 7.8 && s < 8.85 ? (s - 7.8) * 2.2 : undefined}
            opacity={ip(s, [8.72, 8.88], [1, 0])}
          />
        </>
      );
      break;
    }
    case "erased": {
      // "tu quittes leur mémoire."
      const torn = ip(s, [9.75, 10.25], [0, 1]);
      content = (
        <>
          <P x={620} y={950} s={1.4} variant="p2" look={1} mood={torn > 0.5 ? "confused" : "happy"} />
          <P x={1300} y={950} s={1.4} variant="mom" look={-1} mood={torn > 0.5 ? "confused" : "happy"} />
          <T.Bubble x={760} y={300} s={1} torn={torn} />
          <T.Bubble x={1160} y={300} s={1} torn={ip(s, [9.85, 10.35], [0, 1])} />
          <T.Caption text="Oublié." at={10.15} y={860} size={120} />
        </>
      );
      break;
    }
    case "dog": {
      // "Sauf lui."
      const t = Math.max(0, s - 10.98);
      content = (
        <>
          <P x={720} y={930} s={1.6} variant="you" mood="happy" look={1} />
          <D x={ip(s, [10.98, 11.3], [1650, 1130])} y={960 - Math.sin(Math.min(t / 0.32, 1) * Math.PI) * 160} s={1.6} flip />
          <T.Emote x={1120} y={600} s={1.2} kind="♥" appear={11.35} />
          <T.Caption text="Sauf lui." at={11.0} y={170} size={120} />
        </>
      );
      break;
    }
    case "face": {
      // "Il ne retient pas ton visage."
      content = (
        <>
          <P x={700} y={1500} s={3.4} variant="you" mood="neutral" faceHidden={ip(s, [12.4, 12.9], [0, 1])} />
          <D x={1450} y={960} s={1.6} flip tilt={ip(s, [12.6, 12.9], [0, -14])} />
          <T.Caption text="Pas ton visage…" at={12.2} y={170} />
        </>
      );
      break;
    }
    case "smell": {
      // "Il retient ton odeur."
      content = (
        <>
          <P x={600} y={930} s={1.6} variant="you" mood="happy" look={1} />
          <D x={1380} y={960} s={1.7} flip sniff={s > 13.85} />
          <T.Scent from={[660, 560]} to={[1220, 800]} progress={ip(s, [13.8, 14.8], [0, 1])} />
          <T.Caption text="…ton odeur." at={14.1} y={170} size={120} />
        </>
      );
      break;
    }
  }

  return (
    <T.SceneWrap enter={enter}>
      <T.Background scene={k} />
      {content}
    </T.SceneWrap>
  );
};

const Visuals: React.FC<{ theme: Theme }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepped = theme.step(frame);
  const s = stepped / fps;
  const current = SCENES.find((sc) => s >= sc.start && s < sc.end) ?? SCENES[SCENES.length - 1];
  return (
    <TimeCtx.Provider value={{ s, step: Math.round(stepped) }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <theme.Defs />
        <Scene key={current.key} theme={theme} k={current.key} start={current.start} />
        <theme.Overlay />
      </svg>
    </TimeCtx.Provider>
  );
};

export const StyleTest: React.FC<{ theme: Theme }> = ({ theme }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Visuals theme={theme} />
      <Audio
        src={staticFile("voiceover.mp3")}
        durationInFrames={CLIP_FRAMES}
        volume={(f) => interpolate(f, [CLIP_FRAMES - 6, CLIP_FRAMES], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
      {SFX_EVENTS.map((e, i) => {
        const fx = theme.sfx[e.key];
        return (
          <Sequence key={i} from={Math.round(e.at * fps)} layout="none" name={`sfx ${e.key}`}>
            <Audio src={staticFile(`sfx/${fx.file}`)} volume={fx.volume} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
