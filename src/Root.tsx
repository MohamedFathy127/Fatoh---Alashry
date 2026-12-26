import { Composition } from "remotion";
import {
  DURATION_IN_FRAMES as VIDEO_02_DURATION,
  FPS as VIDEO_02_FPS,
  Video as YouTubeInfrastructureVideo,
} from "./videos/video-02/Video";
import {
  DURATION_IN_FRAMES as GRAMMAR_DURATION,
  FPS as GRAMMAR_FPS,
  Video as MotionGrammarVideo,
} from "./videos/motion-grammar/Video";
import {
  DURATION_IN_FRAMES as COMPONENTS_DURATION,
  FPS as COMPONENTS_FPS,
  Video as ComponentsDemoVideo,
} from "./videos/components-demo/Video";
import {
  DURATION_IN_FRAMES as VIDEO_03_DURATION,
  FPS as VIDEO_03_FPS,
  Video as VedokDemoVideo,
} from "./videos/video-03/Video";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="YouTubeInfrastructure"
        component={YouTubeInfrastructureVideo}
        durationInFrames={VIDEO_02_DURATION}
        fps={VIDEO_02_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="MotionGrammarBefore"
        component={MotionGrammarVideo}
        durationInFrames={GRAMMAR_DURATION}
        fps={GRAMMAR_FPS}
        width={1920}
        height={1080}
        defaultProps={{ mode: "before" as const }}
      />
      <Composition
        id="MotionGrammarAfter"
        component={MotionGrammarVideo}
        durationInFrames={GRAMMAR_DURATION}
        fps={GRAMMAR_FPS}
        width={1920}
        height={1080}
        defaultProps={{ mode: "after" as const }}
      />
      <Composition
        id="ComponentsDemo"
        component={ComponentsDemoVideo}
        durationInFrames={COMPONENTS_DURATION}
        fps={COMPONENTS_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="VedokDemo"
        component={VedokDemoVideo}
        durationInFrames={VIDEO_03_DURATION}
        fps={VIDEO_03_FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
