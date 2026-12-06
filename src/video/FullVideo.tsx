import React from "react";
import { AbsoluteFill, Composition, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { H, TimeCtx, W, ip } from "../tests/common";
import { PaperTheme as T } from "../tests/PaperTheme";
import { DURATION, FPS, SCENES, SFX } from "./timeline";
import { SCENE_VIEWS } from "./Scenes";

const Visuals: React.FC = () => {
  const frame = useCurrentFrame();
  const stepped = T.step(frame); // 12 fps stop-motion
  const s = stepped / FPS;
  let i = 0;
  while (i + 1 < SCENES.length && s >= SCENES[i + 1].start) i++;
  const sc = SCENES[i];
  const View = SCENE_VIEWS[sc.key];
  const end = i + 1 < SCENES.length ? SCENES[i + 1].start : DURATION / FPS;
  const push = 1 + 0.04 * ip(s, [sc.start, end], [0, 1], (x) => x); // slow push-in so no shot is ever static
  return (
    <TimeCtx.Provider value={{ s, step: Math.round(stepped) }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <T.Defs />
        <T.SceneWrap key={sc.key} enter={i === 0 ? 1 : ip(s, [sc.start, sc.start + 0.3], [0, 1])}>
          <g transform={`translate(960 540) scale(${push}) translate(-960 -540)`}>
            <View />
          </g>
        </T.SceneWrap>
        <T.Overlay />
      </svg>
    </TimeCtx.Provider>
  );
};

export const FullVideo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#F1E2C6" }}>
    <Visuals />
    <Audio src={staticFile("voiceover.mp3")} />
    {SFX.map((e, i) => (
      <Sequence key={i} from={Math.round(e.at * FPS)} layout="none" name={`sfx ${e.file} @${e.at}s`}>
        <Audio src={staticFile(`sfx/${e.file}`)} volume={e.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const FullVideoComposition: React.FC = () => (
  <Composition id="Et-si-tout-le-monde-t-oubliait" component={FullVideo} durationInFrames={DURATION} fps={FPS} width={W} height={H} />
);
