import { Audio, staticFile, useCurrentFrame } from "remotion";
import { BrandedVideo } from "../../brand/BrandedVideo";
import { ChapterPlaylist } from "./ChapterPlaylist";
import { SCRIPT } from "./script";
import { DURATION_IN_FRAMES, FPS, toTimelineSeconds } from "./timings";

export const Video: React.FC = () => {
    const frame = useCurrentFrame();
    const seconds = frame / FPS;
    const foundBeatIndex = SCRIPT.beats.findIndex(
        (beat) => seconds < toTimelineSeconds(beat.end),
    );
    const activeBeatIndex = foundBeatIndex < 0 ? SCRIPT.beats.length - 1 : foundBeatIndex;

    return (
        <>
            <Audio src={staticFile("voice 1.mp3")} />
            <BrandedVideo
                title={SCRIPT.title}
                caption={SCRIPT.beats[activeBeatIndex].caption}
                showTitle={false}
            >
                <ChapterPlaylist />
            </BrandedVideo>
        </>
    );
};

export { DURATION_IN_FRAMES, FPS };
