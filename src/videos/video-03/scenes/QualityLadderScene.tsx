import { BRAND } from "../../../brand/tokens";
import {
  MotionLayer,
  StageSvg,
  clamp01,
  easeOutCubic,
  enterStyle,
  prog,
} from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel } from "../../../brand/scene/Shared";
import { LADDER } from "../layout";
import { QualityBox, SceneSubtitle, SceneTitle } from "../parts";

const BADGES = [
  { label: "2160p", tone: "accent" as const },
  { label: "1440p", tone: "plain" as const },
  { label: "1080p", tone: "plain" as const },
  { label: "720p", tone: "plain" as const },
  { label: "360p", tone: "plain" as const },
];

const FanLine: React.FC<{
  x2: number;
  y2: number;
  progress: number;
}> = ({ x2, y2, progress }) => {
  const { x: x1, y: y1 } = LADDER.fanOrigin;
  const p = easeOutCubic(progress);
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 - 24;
  const path = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;

  return (
    <g>
      <path
        d={path}
        fill="none"
        stroke={BRAND.border}
        strokeWidth={3}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - p}
      />
      <path
        d={`M ${x2 - 8} ${y2 - 12} L ${x2} ${y2} L ${x2 + 8} ${y2 - 12}`}
        fill="none"
        stroke={BRAND.border}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={clamp01((p - 0.8) / 0.2)}
      />
    </g>
  );
};

export const QualityLadderScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const { badge } = LADDER;

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <SceneTitle text="ملف واحد بيتخزن بأكتر من جودة" progress={prog(localSeconds, 0, 0.5)} />

      <MotionLayer
        progress={prog(localSeconds, 0.15, 0.85)}
        dy={18}
        scaleFrom={0.93}
        origin={{ x: 640, y: LADDER.source.y + LADDER.source.height / 2 }}
      >
        <SceneCard
          x={LADDER.source.x}
          y={LADDER.source.y}
          width={LADDER.source.width}
          height={LADDER.source.height}
          accent
        >
          <SceneLabel color={BRAND.accent}>SOURCE FILE</SceneLabel>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                color: BRAND.text,
                fontFamily: BRAND.fontMono,
                fontSize: 23,
                fontWeight: 700,
                direction: "ltr",
              }}
            >
              video.mp4
            </div>
            <div
              style={{
                color: BRAND.muted,
                fontFamily: BRAND.fontMono,
                fontSize: 13,
                direction: "ltr",
              }}
            >
              4K
            </div>
          </div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        {BADGES.map((entry, index) => (
          <FanLine
            key={entry.label}
            x2={badge.right - index * badge.step + badge.width / 2}
            y2={badge.y - 3}
            progress={prog(localSeconds, 0.7 + index * 0.08, 1.6 + index * 0.08)}
          />
        ))}
      </StageSvg>

      {BADGES.map((entry, index) => {
        const x = badge.right - index * badge.step;
        const enter = prog(localSeconds, 1.05 + index * 0.1, 1.75 + index * 0.1);
        return (
          <QualityBox
            key={entry.label}
            label={entry.label}
            tone={entry.tone}
            style={{
              position: "absolute",
              left: x,
              top: badge.y,
              width: badge.width,
              height: badge.height,
              ...enterStyle(enter, { dy: 16, scaleFrom: 0.9 }),
            }}
          />
        );
      })}

      <SceneSubtitle
        text="كل نسخة ليها جودة وحجم مختلف"
        top={LADDER.subtitle.top}
        progress={prog(localSeconds, 3.0, 3.5)}
      />
    </div>
  );
};
