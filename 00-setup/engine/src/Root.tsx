import React from "react";
import { Composition } from "remotion";
import { SelfTest } from "./selftest/SelfTest";
import { KakoriVideo } from "./videos/kakori-1925/Video";
import KAK from "./videos/kakori-1925/timeline.json";
// VIDEO-REGISTRY: Claude adds one <Composition> per video below (id = slug in PascalCase, duration from timeline.json).
export const Root: React.FC = () => <>
  <Composition id="SelfTest" component={SelfTest} width={1920} height={1080} fps={30} durationInFrames={120} />
  <Composition id="Kakori1925" component={KakoriVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(KAK.duration * 30)} />
</>;
