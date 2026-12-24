import { SCENES, SCENE_ORDER, type SceneId } from "./timings";
import { AdaptiveBitrateScene } from "./scenes/AdaptiveBitrateScene";
import { NetworkMeterScene } from "./scenes/NetworkMeterScene";
import { QualityLadderScene } from "./scenes/QualityLadderScene";
import { StrongSignalScene } from "./scenes/StrongSignalScene";
import { WeakSignalScene } from "./scenes/WeakSignalScene";

const FADE_SECONDS = 0.28;

/** Crossfade at both ends of a scene, so no cut ever lands on a spoken word. */
export const sceneOpacity = (seconds: number, id: SceneId) => {
  const { start, end } = SCENES[id];
  const enter = Math.min(1, Math.max(0, (seconds - start) / FADE_SECONDS));
  const leave = Math.min(1, Math.max(0, (end - seconds) / FADE_SECONDS));
  return Math.min(enter, leave);
};

const SCENE_COMPONENTS: Record<SceneId, React.FC<{ opacity: number; localSeconds: number }>> = {
  qualityLadder: QualityLadderScene,
  networkMeter: NetworkMeterScene,
  weakSignal: WeakSignalScene,
  strongSignal: StrongSignalScene,
  adaptiveBitrate: AdaptiveBitrateScene,
};

export const ScenePlaylist: React.FC<{ seconds: number }> = ({ seconds }) => (
  <>
    {SCENE_ORDER.map((id) => {
      const opacity = sceneOpacity(seconds, id);
      const Scene = SCENE_COMPONENTS[id];
      return (
        <div key={id} style={{ position: "absolute", inset: 0, display: opacity > 0 ? "block" : "none" }}>
          <Scene opacity={opacity} localSeconds={seconds - SCENES[id].start} />
        </div>
      );
    })}
  </>
);
