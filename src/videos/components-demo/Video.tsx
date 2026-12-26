import { useCurrentFrame } from "remotion";
import { Stage } from "../../brand/Stage";
import { ComponentsScene } from "./Scene";
import { DURATION_IN_FRAMES, FPS } from "./timings";

/**
 * A demo composition, not a narrated video: one scene that renders the four
 * content components so the library can be judged on screen. No caption band,
 * because there is no narration here.
 */
export const Video: React.FC = () => {
    const frame = useCurrentFrame();
    const seconds = frame / FPS;

    return (
        <Stage>
            <ComponentsScene seconds={seconds} />
        </Stage>
    );
};

export { DURATION_IN_FRAMES, FPS };
