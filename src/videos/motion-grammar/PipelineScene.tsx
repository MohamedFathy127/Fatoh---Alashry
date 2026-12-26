import React from "react";
import { BRAND } from "../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, breathe, enterStyle, prog } from "../../brand/scene/Motion";
import { SceneCard, SceneLabel, VideoGlyph, sceneProgress } from "../../brand/scene/Shared";
import {
  Born,
  ColourWipe,
  DrawConnector,
  GlowSeed,
  SignalLight,
  connectorPath,
  birthStyle,
  buildPlan,
} from "../../brand/scene/Grammar";

/**
 * The same scene twice: "before" is video-02 Chapter02/ProcessingPipelineScene
 * exactly as it ships today (per-scene timings, elements sliding in), "after" is
 * the same content rebuilt on the motion grammar. The comparison is the point of
 * this composition; the video-02 scene itself is left untouched.
 */

const CARD = {
  source: { x: 900, y: 300, width: 230, height: 170 },
  processing: { x: 525, y: 270, width: 260, height: 230 },
  ready: { x: 145, y: 300, width: 250, height: 170 },
} as const;

const LINK = {
  first: { x1: 895, y1: 385, x2: 790, y2: 385 },
  second: { x1: 515, y1: 385, x2: 405, y2: 385 },
} as const;

const CHIPS = ["360", "720", "1080", "4K"] as const;

const SourceCard: React.FC = () => (
  <SceneCard x={CARD.source.x} y={CARD.source.y} width={CARD.source.width} height={CARD.source.height} accent>
    <div style={{ display: "flex", justifyContent: "center" }}>
      <VideoGlyph size={58} />
    </div>
    <div style={{ color: BRAND.text, fontSize: 20, fontWeight: 900, textAlign: "center", marginTop: 10 }}>الأصل</div>
    <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 11, textAlign: "center", marginTop: 6, direction: "ltr" }}>SOURCE 4K</div>
  </SceneCard>
);

const ProcessingCard: React.FC<{ fill: number; pulse: number; labelStyle: React.CSSProperties }> = ({
  fill,
  pulse,
  labelStyle,
}) => (
  <SceneCard x={CARD.processing.x} y={CARD.processing.y} width={CARD.processing.width} height={CARD.processing.height} accent>
    <div style={labelStyle}>
      <SceneLabel color={BRAND.accent}>PROCESSING</SceneLabel>
    </div>
    <div style={{ display: "grid", placeItems: "center", height: 95 }}>
      <svg width="100" height="85" viewBox="0 0 100 85">
        <rect x="8" y="12" width="84" height="60" rx="10" fill="none" stroke={BRAND.border} strokeWidth="3" />
        <path d="M24 32H76M24 44H66M24 56H56" stroke={BRAND.accent} strokeWidth="4" strokeLinecap="round" opacity={0.75 + (pulse - 1) * 3} />
        <rect x="24" y="30" width={52 * fill} height="4" rx="2" fill={BRAND.accent} opacity="0.5" />
        <circle cx="77" cy="56" r={5 * pulse} fill={BRAND.success} />
      </svg>
    </div>
    <div style={{ color: BRAND.text, fontSize: 21, fontWeight: 900, textAlign: "center" }}>تجهيز وتحويل</div>
    <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 11, textAlign: "center", marginTop: 7, direction: "ltr" }}>ENCODE · PACKAGE</div>
  </SceneCard>
);

const Chip: React.FC<{ index: number; style: React.CSSProperties }> = ({ index, style }) => (
  <div
    style={{
      width: 45,
      height: 54,
      borderRadius: 9,
      border: `1px solid ${BRAND.border}`,
      background: BRAND.background,
      display: "grid",
      placeItems: "center",
      color: index === 3 ? BRAND.accent : BRAND.text,
      fontFamily: BRAND.fontMono,
      fontSize: 10,
      ...style,
    }}
  >
    {CHIPS[index]}
  </div>
);

const ReadyCard: React.FC<{ chip: (index: number) => React.ReactNode; labelStyle: React.CSSProperties }> = ({
  chip,
  labelStyle,
}) => (
  <SceneCard x={CARD.ready.x} y={CARD.ready.y} width={CARD.ready.width} height={CARD.ready.height}>
    <div style={labelStyle}>
      <SceneLabel>READY TO DELIVER</SceneLabel>
    </div>
    <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 20 }}>
      {CHIPS.map((quality, index) => (
        <React.Fragment key={quality}>{chip(index)}</React.Fragment>
      ))}
    </div>
    <div style={{ color: BRAND.muted, fontSize: 13, textAlign: "center", marginTop: 15 }}>نسخ وتجهيزات مناسبة</div>
  </SceneCard>
);

const Title: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 154, textAlign: "center" }}>
    <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900, ...style }}>الفيديو بيدخل مرحلة التجهيز</div>
  </div>
);

/** video-02 Chapter02, unchanged: every element slides in, one window per card. */
const Before: React.FC<{ seconds: number }> = ({ seconds }) => {
  const first = sceneProgress(seconds, 0.4, 2.1);
  const second = sceneProgress(seconds, 2.2, 4.4);
  const third = sceneProgress(seconds, 4.6, 6.4);
  const titleIn = prog(seconds, 0, 0.5);
  const pulse = breathe(seconds, 3, 0.08);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <Title style={enterStyle(titleIn, { dy: -14 })} />
      <MotionLayer progress={first} dx={22} dy={10} scaleFrom={0.92} origin={{ x: 1015, y: 385 }}>
        <SourceCard />
      </MotionLayer>
      <StageSvg>
        <FlowPath {...LINK.first} progress={second} seconds={seconds} curve={-14} packets={2} speed={0.8} />
        <FlowPath {...LINK.second} progress={third} seconds={seconds} curve={-14} packets={2} speed={0.8} />
      </StageSvg>
      <MotionLayer progress={second} dy={16} scaleFrom={0.92} origin={{ x: 655, y: 385 }}>
        <ProcessingCard fill={sceneProgress(seconds, 2.5, 4.4)} pulse={pulse} labelStyle={{}} />
      </MotionLayer>
      <MotionLayer progress={third} dx={-22} dy={10} scaleFrom={0.92} origin={{ x: 270, y: 385 }}>
        <ReadyCard
          labelStyle={{}}
          chip={(index) => (
            <Chip
              index={index}
              style={enterStyle(prog(seconds, 4.9 + index * 0.13, 5.45 + index * 0.13), { dy: 10, scaleFrom: 0.8 })}
            />
          )}
        />
      </MotionLayer>
    </div>
  );
};

/**
 * The same content on the grammar: nine changes, one every 0.5 s, in the fixed
 * order, every element born where it stays, and the connectors recoloured along
 * their own path once the signal has run through them.
 */
const After: React.FC<{ seconds: number }> = ({ seconds }) => {
  const plan = buildPlan(0.15, [
    "title",
    "container",
    "connector",
    "container",
    "label",
    "connector",
    "container",
    "label",
    "fill",
    "fill",
  ]);
  const at = (index: number) => plan.at[index];

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <Title style={birthStyle(seconds, at(0))} />
      <GlowSeed seconds={seconds} at={at(0)} x={640} y={168} />

      <Born seconds={seconds} at={at(1)} style={{ position: "absolute", inset: 0 }}>
        <SourceCard />
      </Born>
      <GlowSeed seconds={seconds} at={at(1)} x={1015} y={385} />

      <StageSvg>
        <DrawConnector seconds={seconds} at={at(2)} {...LINK.first} curve={-14} />
      </StageSvg>

      <Born seconds={seconds} at={at(3)} style={{ position: "absolute", inset: 0 }}>
        <ProcessingCard fill={sceneProgress(seconds, at(8), at(8) + 0.6)} pulse={1} labelStyle={birthStyle(seconds, at(4))} />
      </Born>
      <GlowSeed seconds={seconds} at={at(3)} x={655} y={385} />

      <StageSvg>
        <DrawConnector seconds={seconds} at={at(5)} {...LINK.second} curve={-14} />
      </StageSvg>

      <Born seconds={seconds} at={at(6)} style={{ position: "absolute", inset: 0 }}>
        <ReadyCard labelStyle={birthStyle(seconds, at(7))} chip={(index) => <Chip index={index} style={{}} />} />
      </Born>
      <GlowSeed seconds={seconds} at={at(6)} x={270} y={385} />

      <StageSvg>
        <SignalLight seconds={seconds} at={at(8)} {...LINK.first} curve={-14} />
        <ColourWipe
          seconds={seconds}
          at={at(9)}
          d={connectorPath(LINK.first.x1, LINK.first.y1, LINK.first.x2, LINK.first.y2, -14)}
          from={BRAND.border}
          to={BRAND.accent}
        />
        <ColourWipe
          seconds={seconds}
          at={at(9)}
          d={connectorPath(LINK.second.x1, LINK.second.y1, LINK.second.x2, LINK.second.y2, -14)}
          from={BRAND.border}
          to={BRAND.accent}
        />
      </StageSvg>
    </div>
  );
};

export const PipelineScene: React.FC<{ mode: "before" | "after"; seconds: number }> = ({ mode, seconds }) =>
  mode === "before" ? <Before seconds={seconds} /> : <After seconds={seconds} />;
