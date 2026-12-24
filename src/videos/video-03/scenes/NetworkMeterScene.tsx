import { BRAND } from "../../../brand/tokens";
import { MotionLayer, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel } from "../../../brand/scene/Shared";
import { METER } from "../layout";
import { QualityBox, SceneSubtitle, SceneTitle } from "../parts";

const TIERS = [
  { label: "2160p", tone: "accent" as const },
  { label: "1440p", tone: "plain" as const },
  { label: "1080p", tone: "plain" as const },
  { label: "720p", tone: "plain" as const },
  { label: "360p", tone: "plain" as const },
];

/** Which tier a speed reading falls into: 0 is 2160p, 4 is 360p. */
const tierFor = (mbps: number) => {
  const floors = METER.tierFloorMbps;
  for (let index = floors.length - 1; index >= 0; index -= 1) {
    if (mbps >= floors[index]) {
      return floors.length - 1 - index;
    }
  }
  return floors.length - 1;
};

export const NetworkMeterScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const { panel, track, chip } = METER;
  const reading = Math.round(METER.peakMbps * prog(localSeconds, 0.5, 3.35));
  const fill = reading / METER.maxMbps;
  const activeTier = tierFor(reading);
  const knobIn = prog(localSeconds, 0.3, 0.8);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <SceneTitle text="سرعة النت هي اللي بتختار الجودة" progress={prog(localSeconds, 0, 0.5)} />

      <MotionLayer
        progress={prog(localSeconds, 0.15, 0.85)}
        dy={18}
        scaleFrom={0.93}
        origin={{ x: 640, y: panel.y + panel.height / 2 }}
      >
        <SceneCard
          x={panel.x}
          y={panel.y}
          width={panel.width}
          height={panel.height}
        >
          <div style={{ position: "absolute", left: METER.inset, right: METER.inset, top: METER.inset }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                direction: "ltr",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, direction: "ltr" }}>
                <div
                  style={{
                    color: BRAND.muted,
                    fontFamily: BRAND.fontMono,
                    fontSize: 14,
                  }}
                >
                  Mbps
                </div>
                <div
                  style={{
                    color: BRAND.accent,
                    fontFamily: BRAND.fontMono,
                    fontSize: 26,
                    fontWeight: 700,
                    direction: "ltr",
                  }}
                >
                  {reading}
                </div>
              </div>
              <SceneLabel>NETWORK SPEED</SceneLabel>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: track.x - panel.x,
              top: track.y - panel.y,
              width: track.width,
              height: track.height,
              borderRadius: 99,
              background: BRAND.pattern,
              direction: "ltr",
            }}
          >
            <div
              style={{
                width: track.width * fill,
                height: "100%",
                borderRadius: 99,
                background: BRAND.accent,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: track.width * fill - 11,
                top: -4,
                width: 22,
                height: 22,
                borderRadius: "50%",
                background: BRAND.background,
                border: `2.5px solid ${BRAND.accent}`,
                boxShadow: `0 0 16px ${BRAND.accent}70`,
                opacity: knobIn,
              }}
            />
          </div>
        </SceneCard>
      </MotionLayer>

      {TIERS.map((entry, index) => {
        const x = chip.right - index * chip.step;
        const enter = prog(localSeconds, 0.9 + index * 0.08, 1.6 + index * 0.08);
        const selected = index === activeTier;
        return (
          <QualityBox
            key={entry.label}
            label={entry.label}
            tone={selected ? "accent" : "plain"}
            fontSize={24}
            style={{
              position: "absolute",
              left: x,
              top: chip.y,
              width: chip.width,
              height: chip.height,
              ...enterStyle(enter, { dy: 16, scaleFrom: 0.9 }),
            }}
          />
        );
      })}

      <SceneSubtitle
        text="نفس الفيديو... جودة مختلفة لكل سرعة"
        top={METER.subtitle.top}
        progress={prog(localSeconds, 2.6, 3.2)}
      />
    </div>
  );
};
