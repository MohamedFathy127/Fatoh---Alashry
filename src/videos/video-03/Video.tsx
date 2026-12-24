import { Audio, staticFile, useCurrentFrame } from "remotion";
import { BrandedVideo } from "../../brand/BrandedVideo";
import { SCRIPT } from "./script";
import { ScenePlaylist } from "./ScenePlaylist";
import { StageBackdrop } from "./StageBackdrop";
import { DURATION_IN_FRAMES, FPS, SCENES, type SceneId } from "./timings";

const captionFor = (seconds: number) => {
  const active = SCRIPT.beats.find((beat) => {
    const { start, end } = SCENES[beat.scene as SceneId];
    return seconds >= start && seconds < end;
  });
  return active?.caption ?? SCRIPT.beats[SCRIPT.beats.length - 1].caption;
};

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;

  return (
    <>
      <Audio src={staticFile("video-03/voice.mp3")} />
      <BrandedVideo title={SCRIPT.title} caption={captionFor(seconds)} showTitle={false}>
        <StageBackdrop />
        <ScenePlaylist seconds={seconds} />
      </BrandedVideo>
    </>
  );
};

export { DURATION_IN_FRAMES, FPS };
