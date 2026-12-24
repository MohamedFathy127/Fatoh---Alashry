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
 * The mirror of the weak-signal scene: the bars climb, and the level jumps to
 * the top of the ladder. Same three panels, opposite reading.
 */
export const StrongSignalScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const barsClimb = prog(localSeconds, 0.5, 1.4);
  const level = 1 + 3 * barsClimb;
  const switchIn = prog(localSeconds, 1.2, 1.9);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <SceneTitle text="إشارة قوية... جودة قصوى" progress={prog(localSeconds, 0, 0.5)} />

      <QualitySlotPanel
        tone="success"
        current="720p"
        next="2160p"
        switchProgress={switchIn}
        highlighted={switchIn > 0.02}
        progress={prog(localSeconds, 0.15, 0.85)}
      />
      <SignalPanel
        label="إشارة قوية"
        tone="success"
        level={level}
        progress={prog(localSeconds, 0.25, 0.95)}
      />
      <PlaybackPanel
        label="PLAYBACK"
        value="تشغيل فوري"
        progress={prog(localSeconds, 1.7, 2.4)}
      />

      <SceneSubtitle
        text="من غير انتظار ومن غير تقطيع"
        top={SIGNAL.subtitle.top}
        progress={prog(localSeconds, 2.8, 3.4)}
      />
    </div>
  );
};
