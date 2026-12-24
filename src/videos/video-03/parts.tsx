import type { CSSProperties } from "react";
import { BRAND } from "../../brand/tokens";
import { clamp01, easeOutCubic, enterStyle } from "../../brand/scene/Motion";
import { SIGNAL, TITLE } from "./layout";
import { MotionLayer } from "../../brand/scene/Motion";
import { SceneCard, SceneLabel } from "../../brand/scene/Shared";

/** Brand tones a quality box or a signal reading can take. */
export type Tone = "plain" | "muted" | "accent" | "success" | "warning";

const toneColor = (tone: Tone) => {
  switch (tone) {
    case "accent":
      return BRAND.accent;
    case "success":
      return BRAND.success;
    case "warning":
      return BRAND.warning;
    case "muted":
      return BRAND.muted;
    default:
      return BRAND.text;
  }
};

export const SceneTitle: React.FC<{ text: string; progress: number; top?: number }> = ({
  text,
  progress,
  top = TITLE.top,
}) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center" }}>
    <div
      style={{
        color: BRAND.text,
        fontSize: TITLE.size,
        fontWeight: 900,
        ...enterStyle(progress, { dy: -14 }),
      }}
    >
      {text}
    </div>
  </div>
);

export const SceneSubtitle: React.FC<{
  text: string;
  progress: number;
  top: number;
  size?: number;
}> = ({ text, progress, top, size = 17 }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      top,
      textAlign: "center",
      color: BRAND.muted,
      fontSize: size,
      ...enterStyle(progress, { dy: 12 }),
    }}
  >
    {text}
  </div>
);

/**
 * The one box a quality level is written in: a card in the ladder, a chip on
 * the meter, or a slot in the signal scenes.
 */
export const QualityBox: React.FC<{
  label: string;
  tone?: Tone;
  fontSize?: number;
  style?: CSSProperties;
}> = ({ label, tone = "plain", fontSize = 26, style }) => {
  const highlighted = tone === "accent" || tone === "success" || tone === "warning";
  const color = toneColor(tone);

  return (
    <div
      style={{
        display: "grid",
        placeItems: "center",
        boxSizing: "border-box",
        borderRadius: 16,
        border: highlighted ? `2px solid ${color}` : `1.5px solid ${BRAND.border}`,
        background: highlighted
          ? `linear-gradient(145deg, ${color}18 0%, ${BRAND.background} 100%)`
          : `linear-gradient(145deg, ${BRAND.surface} 0%, ${BRAND.background} 100%)`,
        boxShadow: highlighted ? `0 0 26px ${color}30` : "none",
        color,
        fontFamily: BRAND.fontMono,
        fontSize,
        fontWeight: 700,
        direction: "ltr",
        ...style,
      }}
    >
      {label}
    </div>
  );
};

/** Four ascending bars: `level` of them are lit in the reading's tone. */
export const SignalBars: React.FC<{
  level: number;
  tone: Tone;
  right: number;
  bottom: number;
  width: number;
  gap: number;
  heights: readonly number[];
  progress: number;
}> = ({ level, tone, right, bottom, width, gap, heights, progress }) => {
  const lit = Math.round(clamp01(level / heights.length) * heights.length);
  const color = toneColor(tone);

  return (
    <>
      {heights.map((height, index) => {
        const on = index < lit;
        const grow = easeOutCubic(clamp01((progress - index * 0.08) / 0.4));
        return (
          <div
            key={height}
            style={{
              position: "absolute",
              left: right - (heights.length - index) * width - (heights.length - 1 - index) * gap,
              bottom,
              width,
              height: height * grow,
              borderRadius: 5,
              background: on ? color : BRAND.pattern,
              boxShadow: on ? `0 0 14px ${color}70` : "none",
              opacity: clamp01(progress),
            }}
          />
        );
      })}
    </>
  );
};

/** A strip of video segments that keeps playing while the quality changes. */
export const SegmentStrip: React.FC<{
  clipX: number;
  clipWidth: number;
  y: number;
  width: number;
  height: number;
  step: number;
  firstX: number;
  count: number;
  progress: number;
}> = ({ clipX, clipWidth, y, width, height, step, firstX, count, progress }) => (
  <div
    style={{
      position: "absolute",
      left: clipX,
      top: y,
      width: clipWidth,
      height,
      overflow: "hidden",
      opacity: clamp01(progress),
    }}
  >
    {Array.from({ length: count }, (_, index) => {
      const enter = easeOutCubic(clamp01((progress - index * 0.06) / 0.4));
      return (
        <div
          key={index}
          style={{
            position: "absolute",
            left: firstX + index * step - clipX,
            top: 0,
            width,
            height,
            boxSizing: "border-box",
            borderRadius: 12,
            border: `1.5px solid ${BRAND.border}`,
            background: `linear-gradient(145deg, ${BRAND.surface} 0%, ${BRAND.background} 100%)`,
            display: "grid",
            placeItems: "center",
            transform: `translateY(${(1 - enter) * 10}px)`,
            opacity: enter,
          }}
        >
          <div
            style={{
              width: 0,
              height: 0,
              borderTop: "7px solid transparent",
              borderBottom: "7px solid transparent",
              borderLeft: `11px solid ${BRAND.success}`,
              transform: "translateX(2px)",
            }}
          />
        </div>
      );
    })}
  </div>
);

/** The QUALITY card: the level that was playing, and the level that replaces it. */
export const QualitySlotPanel: React.FC<{
  tone: Tone;
  current: string;
  next: string;
  switchProgress: number;
  highlighted: boolean;
  progress: number;
}> = ({ tone, current, next, switchProgress, highlighted, progress }) => {
  const { quality, newSlot, currentSlot, arrow, inset } = SIGNAL;
  const p = easeOutCubic(clamp01(switchProgress));
  const color = toneColor(tone);
  const midY = arrow.y - quality.y;

  return (
    <MotionLayer
      progress={progress}
      dy={18}
      scaleFrom={0.93}
      origin={{ x: quality.x + quality.width / 2, y: quality.y + quality.height / 2 }}
    >
      <SceneCard
        x={quality.x}
        y={quality.y}
        width={quality.width}
        height={quality.height}
        accent={highlighted}
      >
        <div style={{ position: "absolute", left: inset, top: inset }}>
          <SceneLabel>QUALITY</SceneLabel>
        </div>

        <QualityBox
          label={next}
          tone={tone}
          style={{
            position: "absolute",
            left: newSlot.x - quality.x,
            top: newSlot.y - quality.y,
            width: newSlot.width,
            height: newSlot.height,
            opacity: clamp01(switchProgress * 1.6),
            transform: `scale(${0.9 + 0.1 * p})`,
          }}
        />
        <QualityBox
          label={current}
          tone="muted"
          fontSize={19}
          style={{
            position: "absolute",
            left: currentSlot.x - quality.x,
            top: currentSlot.y - quality.y,
            width: currentSlot.width,
            height: currentSlot.height,
            opacity: 1 - 0.45 * p,
          }}
        />

        <svg
          viewBox={`0 0 ${quality.width} ${quality.height}`}
          style={{ position: "absolute", inset: 0, width: quality.width, height: quality.height }}
        >
          <path
            d={`M ${arrow.from - quality.x} ${midY} L ${arrow.to - quality.x} ${midY}`}
            stroke={color}
            strokeWidth={3}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - p}
          />
          <path
            d={`M ${arrow.to - quality.x - 11} ${midY - 7} L ${arrow.to - quality.x} ${midY} L ${arrow.to - quality.x - 11} ${midY + 7}`}
            fill="none"
            stroke={color}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={clamp01((p - 0.75) / 0.25)}
          />
        </svg>
      </SceneCard>
    </MotionLayer>
  );
};

/** The SIGNAL card: how strong the connection is, as four bars. */
export const SignalPanel: React.FC<{
  label: string;
  tone: Tone;
  level: number;
  progress: number;
}> = ({ label, tone, level, progress }) => {
  const { signal, bars, inset } = SIGNAL;

  return (
    <MotionLayer
      progress={progress}
      dy={18}
      scaleFrom={0.93}
      origin={{ x: signal.x + signal.width / 2, y: signal.y + signal.height / 2 }}
    >
      <SceneCard x={signal.x} y={signal.y} width={signal.width} height={signal.height}>
        <div style={{ position: "absolute", left: inset, top: inset }}>
          <SceneLabel>SIGNAL</SceneLabel>
        </div>
        <div
          style={{
            position: "absolute",
            left: inset,
            top: 66,
            color: toneColor(tone),
            fontSize: 19,
            fontWeight: 900,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
        <SignalBars
          level={level}
          tone={tone}
          right={bars.right - signal.x}
          bottom={signal.height - (bars.bottom - signal.y)}
          width={bars.width}
          gap={bars.gap}
          heights={bars.heights}
          progress={progress}
        />
      </SceneCard>
    </MotionLayer>
  );
};

/** The PLAYBACK card: the segment strip never stops while quality moves. */
export const PlaybackPanel: React.FC<{
  label: string;
  value: string;
  progress: number;
}> = ({ label, value, progress }) => {
  const { playback, playbackText, segments } = SIGNAL;

  return (
    <MotionLayer
      progress={progress}
      dy={18}
      scaleFrom={0.95}
      origin={{ x: playback.x + playback.width / 2, y: playback.y + playback.height / 2 }}
    >
      <SceneCard x={playback.x} y={playback.y} width={playback.width} height={playback.height}>
        <SegmentStrip
          clipX={segments.clipX - playback.x}
          clipWidth={segments.clipWidth}
          y={segments.y - playback.y}
          width={segments.width}
          height={segments.height}
          step={segments.step}
          firstX={segments.firstX}
          count={segments.count}
          progress={progress}
        />
        <div
          style={{
            position: "absolute",
            left: playbackText.left - playback.x,
            width: playbackText.right - playbackText.left,
            top: playbackText.labelTop - playback.y,
          }}
        >
          <SceneLabel color={BRAND.success}>{label}</SceneLabel>
        </div>
        <div
          style={{
            position: "absolute",
            left: playbackText.left - playback.x,
            width: playbackText.right - playbackText.left,
            top: playbackText.valueTop - playback.y,
            textAlign: "right",
            color: BRAND.success,
            fontSize: 19,
            fontWeight: 900,
            whiteSpace: "nowrap",
          }}
        >
          {value}
        </div>
      </SceneCard>
    </MotionLayer>
  );
};
