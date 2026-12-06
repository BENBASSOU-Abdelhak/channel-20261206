import React from "react";
import { Composition } from "remotion";
import { CLIP_FRAMES, FPS, H, W } from "./common";
import { StyleTest } from "./Stage";
import { PaperTheme } from "./PaperTheme";
import { InkTheme } from "./InkTheme";
import { PixelTheme } from "./PixelTheme";

const Paper: React.FC = () => <StyleTest theme={PaperTheme} />;
const Ink: React.FC = () => <StyleTest theme={InkTheme} />;
const Pixel: React.FC = () => <StyleTest theme={PixelTheme} />;

export const StyleTests: React.FC = () => (
  <>
    <Composition id="Test1-Papier" component={Paper} durationInFrames={CLIP_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Test2-Encre" component={Ink} durationInFrames={CLIP_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Test3-Pixel" component={Pixel} durationInFrames={CLIP_FRAMES} fps={FPS} width={W} height={H} />
  </>
);
