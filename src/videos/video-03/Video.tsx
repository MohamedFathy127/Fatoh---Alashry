import { Audio, staticFile, useCurrentFrame } from "remotion";
import { BrandedVideo } from "../../brand/BrandedVideo";
import { SCRIPT } from "./script";
import { ScenePlaylist } from "./ScenePlaylist";
import { StageBackdrop } from "./StageBackdrop";
import { DURATION_IN_FRAMES, FPS, SCENES, type SceneId } from "./timings";

const activeBeat = (seconds: number) =>
  SCRIPT.beats.find((beat) => {
    const { start, end } = SCENES[beat.scene as SceneId];
    return seconds >= start && seconds < end;
  }) ?? SCRIPT.beats[SCRIPT.beats.length - 1];

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  const beat = activeBeat(seconds);
  const enterFrame = Math.round(SCENES[beat.scene as SceneId].start * FPS);

  return (
    <>
      <Audio src={staticFile("video-03/voice.mp3")} />
      <BrandedVideo
        title={SCRIPT.title}
        caption={beat.caption}
        showTitle={false}
        frame={frame}
        captionEnterFrame={enterFrame}
      >
        <StageBackdrop />
        <ScenePlaylist seconds={seconds} />
      </BrandedVideo>
    </>
  );
};

export { DURATION_IN_FRAMES, FPS };
