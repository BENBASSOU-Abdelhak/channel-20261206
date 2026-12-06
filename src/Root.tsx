import { MyComposition } from "./Composition";
import { StyleTests } from "./tests/compositions";
import { FullVideoComposition } from "./video/FullVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <FullVideoComposition />
      <MyComposition />
      <StyleTests />
    </>
  );
};
