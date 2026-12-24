import { Composition } from "remotion";
import {
  DURATION_IN_FRAMES as VIDEO_02_DURATION,
  FPS as VIDEO_02_FPS,
  Video as YouTubeInfrastructureVideo,
} from "./videos/video-02/Video";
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
