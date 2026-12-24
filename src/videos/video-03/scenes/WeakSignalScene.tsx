import { prog } from "../../../brand/scene/Motion";
import { SIGNAL } from "../layout";
import {
  PlaybackPanel,
  QualitySlotPanel,
  SceneSubtitle,
  SceneTitle,
  SignalPanel,
} from "../parts";

/**
 * The signal weakens, the level drops, and playback keeps going. The bars fall
 * first; only then does the quality switch, so the cause reads before the effect.
 */
export const WeakSignalScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const barsFall = prog(localSeconds, 0.9, 2.1);
  const level = 4 - 3 * barsFall;
  const switchIn = prog(localSeconds, 2.0, 2.7);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <SceneTitle text="الجودة تقل... والفيديو مكمل" progress={prog(localSeconds, 0, 0.5)} />

      <QualitySlotPanel
        tone="warning"
        current="1080p"
        next="360p"
        switchProgress={switchIn}
        highlighted={switchIn > 0.02}
        progress={prog(localSeconds, 0.15, 0.85)}
      />
      <SignalPanel
        label="إشارة ضعيفة"
        tone="warning"
        level={level}
        progress={prog(localSeconds, 0.25, 0.95)}
      />
      <PlaybackPanel
        label="PLAYBACK"
        value="الفيديو شغال"
        progress={prog(localSeconds, 2.0, 2.7)}
      />

      <SceneSubtitle
        text="من غير انتظار ومن غير تقطيع"
        top={SIGNAL.subtitle.top}
        progress={prog(localSeconds, 3.4, 4.0)}
      />
    </div>
  );
};
