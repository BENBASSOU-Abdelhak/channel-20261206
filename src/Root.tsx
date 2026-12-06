import { MyComposition } from "./Composition";
import { StyleTests } from "./tests/compositions";
import { FullVideoComposition } from "./video/FullVideo";
import { Thumbnails } from "./thumbnails/Thumbnails";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <FullVideoComposition />
      <Thumbnails />
      <MyComposition />
      <StyleTests />
    </>
  );
};
