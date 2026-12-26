import { useCurrentFrame } from "remotion";
import { Stage } from "../../brand/Stage";
import { BRAND } from "../../brand/tokens";
import { PipelineScene } from "./PipelineScene";
import { DURATION_IN_FRAMES, FPS, type MotionMode } from "./timings";

/**
 * A demo composition, not a narrated video: one scene rendered twice so the two
 * motions can be compared. It draws the stage directly instead of going through
 * BrandedVideo, because this clip has no caption and the caption component still
 * draws its box for empty text.
 */
export const Video: React.FC<{ mode: MotionMode }> = ({ mode }) => {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;

  return (
    <Stage>
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 60,
          color: BRAND.muted,
          fontSize: 20,
          fontWeight: 800,
          zIndex: 8,
        }}
      >
        MOTION GRAMMAR · PIPELINE · {mode.toUpperCase()}
      </div>
      <PipelineScene mode={mode} seconds={seconds} />
    </Stage>
  );
};

export { DURATION_IN_FRAMES, FPS };
