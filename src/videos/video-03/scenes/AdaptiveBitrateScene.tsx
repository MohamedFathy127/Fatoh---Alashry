import { BRAND } from "../../../brand/tokens";
import { clamp01, enterStyle, prog } from "../../../brand/scene/Motion";
import { REVEAL } from "../layout";
import { QualityBox } from "../parts";

const CHIPS = [
  { label: "2160p", tone: "accent" as const },
  { label: "1080p", tone: "plain" as const },
  { label: "360p", tone: "plain" as const },
];

/** The reveal: the mechanism finally gets its name. */
export const AdaptiveBitrateScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const { pill, chip, kicker, name, meaning } = REVEAL;
  const pillIn = prog(localSeconds, 0.25, 0.95);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: kicker.offsetX,
          right: 0,
          top: kicker.top,
          textAlign: "center",
          color: BRAND.accent,
          fontFamily: BRAND.fontMono,
          fontSize: kicker.size,
          fontWeight: 700,
          letterSpacing: kicker.letterSpacing,
          direction: "ltr",
          ...enterStyle(prog(localSeconds, 0, 0.45), { dy: -10 }),
        }}
      >
        THE NAME FOR IT
      </div>

      <div
        style={{
          position: "absolute",
          left: pill.x,
          top: pill.y,
          width: pill.width,
          height: pill.height,
          boxSizing: "border-box",
          borderRadius: pill.radius,
          border: `2px solid ${BRAND.accent}`,
          background: `radial-gradient(circle at 50% 45%, ${BRAND.accent}18 0%, ${BRAND.background} 72%)`,
          boxShadow: `0 0 60px ${BRAND.accent}20, inset 0 0 40px ${BRAND.accent}0D`,
          opacity: clamp01(pillIn),
          transform: `scale(${0.9 + 0.1 * pillIn})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -pill.x,
            width: 1280,
            top: 53,
            textAlign: "center",
            color: BRAND.text,
            fontFamily: BRAND.fontMono,
            fontSize: name.size,
            fontWeight: 700,
            direction: "ltr",
            whiteSpace: "nowrap",
          }}
        >
          Adaptive Bitrate
        </div>
        <div
          style={{
            position: "absolute",
            left: -pill.x,
            width: 1280,
            top: meaning.top - pill.y,
            textAlign: "center",
            color: BRAND.muted,
            fontSize: meaning.size,
            ...enterStyle(prog(localSeconds, 0.8, 1.3), { dy: 10 }),
          }}
        >
          يعني الجودة بتتغير لوحدها مع الشبكة
        </div>
      </div>

      {CHIPS.map((entry, index) => {
        const x = chip.left + index * chip.step;
        const enter = prog(localSeconds, 0.75 + index * 0.08, 1.3 + index * 0.08);
        return (
          <QualityBox
            key={entry.label}
            label={entry.label}
            tone={entry.tone}
            fontSize={20}
            style={{
              position: "absolute",
              left: x,
              top: chip.y,
              width: chip.width,
              height: chip.height,
              ...enterStyle(enter, { dy: 14, scaleFrom: 0.9 }),
            }}
          />
        );
      })}
    </div>
  );
};
