import { Composition } from "remotion";
import { HttpVideo } from "./HttpVideo";
import { TestVideo } from "./videos/video-01/TestVideo";
import { DURATION_IN_FRAMES, FPS } from "./videos/video-01/timings";
import {
  DURATION_IN_FRAMES as VIDEO_02_DURATION,
  FPS as VIDEO_02_FPS,
  Video as YouTubeInfrastructureVideo,
} from "./videos/video-02/Video";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HttpVideo"
        component={HttpVideo}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Test"
        component={TestVideo}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="YouTubeInfrastructure"
        component={YouTubeInfrastructureVideo}
        durationInFrames={VIDEO_02_DURATION}
        fps={VIDEO_02_FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};