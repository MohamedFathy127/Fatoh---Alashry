import { Composition } from "remotion";
import {
  DURATION_IN_FRAMES as VIDEO_02_DURATION,
  FPS as VIDEO_02_FPS,
  Video as YouTubeInfrastructureVideo,
} from "./videos/video-02/Video";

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
    </>
  );
};
