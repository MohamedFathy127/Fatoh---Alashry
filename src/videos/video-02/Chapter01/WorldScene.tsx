import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { CountryCard, VideoGlyph, sceneProgress } from "../../../brand/scene/Shared";

export const WorldScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const glyphIn = prog(localSeconds, 0, 0.55);
  const showQuality = sceneProgress(localSeconds, 4.1, 5.8);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <MotionLayer
        progress={glyphIn}
        dy={-16}
        scaleFrom={0.88}
        origin={{ x: 640, y: 190 }}
      >
        <div style={{ position: "absolute", left: 574, top: 150, textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center" }}><VideoGlyph size={72} /></div>
          <div style={{ color: BRAND.text, fontSize: 22, fontWeight: 900, marginTop: 10 }}>نفس الفيديو</div>
          <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 11, marginTop: 4, direction: "ltr" }}>
            ONE VIDEO · THREE REGIONS
          </div>
        </div>
      </MotionLayer>

      <StageSvg>
        <FlowPath x1={640} y1={300} x2={280} y2={370} progress={sceneProgress(localSeconds, 0.3, 2.5)} seconds={localSeconds} packets={2} speed={0.7} />
        <FlowPath x1={640} y1={300} x2={640} y2={370} progress={sceneProgress(localSeconds, 0.55, 2.75)} seconds={localSeconds} packets={2} speed={0.65} />
        <FlowPath x1={640} y1={300} x2={1000} y2={370} progress={sceneProgress(localSeconds, 0.8, 3)} seconds={localSeconds} packets={2} speed={0.6} />
      </StageSvg>

      <CountryCard x={175} y={380} code="EG" name="مصر" detail="مشاهدة من الموبايل" device="MOBILE" opacity={opacity} frame={Math.max(0, (localSeconds - 1) * 30)} />
      <CountryCard x={535} y={380} code="US" name="أمريكا" detail="شاشة بجودة عالية" device="LAPTOP" opacity={opacity} frame={Math.max(0, (localSeconds - 1.15) * 30)} />
      <CountryCard x={895} y={380} code="JP" name="اليابان" detail="تشغيل بدون تقطيع" device="SMART TV" opacity={opacity} frame={Math.max(0, (localSeconds - 1.3) * 30)} />

      <div style={{ position: "absolute", left: 340, right: 340, top: 548, display: "flex", justifyContent: "center", gap: 10, opacity: showQuality }}>
        {["4K", "HIGH QUALITY", "NO BUFFERING"].map((tag, index) => {
          const tagIn = sceneProgress(localSeconds, 4.1 + index * 0.12, 4.65 + index * 0.12);
          return (
            <div
              key={tag}
              style={{
                border: `1px solid ${BRAND.border}`,
                background: BRAND.surface,
                borderRadius: 99,
                padding: "8px 15px",
                color: tag === "NO BUFFERING" ? BRAND.accent : BRAND.text,
                fontFamily: BRAND.fontMono,
                fontSize: 11,
                direction: "ltr",
                ...enterStyle(tagIn, { dy: 12, scaleFrom: 0.9 }),
              }}
            >
              {tag}
            </div>
          );
        })}
      </div>
    </div>
  );
};
