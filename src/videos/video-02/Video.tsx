import { Audio, staticFile, useCurrentFrame } from "remotion";
import { BrandedVideo } from "../../brand/BrandedVideo";
import { ChapterPlaylist } from "./ChapterPlaylist";
import { SCRIPT } from "./script";
import { DURATION_IN_FRAMES, FPS } from "./timings";

export const Video: React.FC = () => {
    const frame = useCurrentFrame();
    const seconds = frame / FPS;

    // Captions are already timestamped against the actual voice track.
    const activeBeatIndex = SCRIPT.beats.findIndex(
        (beat) => seconds >= beat.start && seconds < beat.end,
    );
    const nextBeatIndex = SCRIPT.beats.findIndex((beat) => seconds < beat.start);
    const resolvedBeatIndex =
        activeBeatIndex >= 0
            ? activeBeatIndex
            : nextBeatIndex > 0
              ? nextBeatIndex - 1
              : SCRIPT.beats.length - 1;

    const resolvedBeat = SCRIPT.beats[resolvedBeatIndex];

    return (
        <>
            <Audio src={staticFile("video-02/voice.mp3")} />
            <BrandedVideo
                title={SCRIPT.title}
                caption={resolvedBeat.caption}
                showTitle={false}
                frame={frame}
                captionEnterFrame={Math.round(resolvedBeat.start * FPS)}
            >
                <ChapterPlaylist />
            </BrandedVideo>
        </>
    );
};

export { DURATION_IN_FRAMES, FPS };
