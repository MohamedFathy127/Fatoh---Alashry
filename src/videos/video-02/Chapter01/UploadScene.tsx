import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, breathe, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, VideoGlyph } from "../../../brand/scene/Shared";

export const UploadScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const packetIndex = Math.floor(localSeconds * 2.2) % 3;
  const pulse = breathe(localSeconds, 3.4, 0.025);
  const cardIn = prog(localSeconds, 0, 0.55);
  const footerIn = prog(localSeconds, 0.35, 1.05);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <MotionLayer
        progress={cardIn}
        dy={20}
        scaleFrom={0.94}
        origin={{ x: 640, y: 357 }}
      >
        <SceneCard x={380} y={246} width={520} height={222} accent>
          <SceneLabel color={BRAND.accent}>VIDEO UPLOAD · ORIGINAL SOURCE</SceneLabel>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ transform: `scale(${pulse})`, position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  inset: -10,
                  borderRadius: 24,
                  border: `1px solid ${BRAND.accent}`,
                  opacity: 0.16,
                  transform: `scale(${1 + (pulse - 1) * 3})`,
                }}
              />
              <VideoGlyph size={82} />
            </div>
            <div>
              <div style={{ color: BRAND.text, fontSize: 28, fontWeight: 900 }}>الفيديو الأصلي</div>
              <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 13, marginTop: 7, direction: "ltr" }}>
                ORIGINAL_VIDEO_4K.MP4
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                {["4K", "10:00", "MP4"].map((tag, index) => {
                  const tagIn = prog(localSeconds, 0.35 + index * 0.1, 0.85 + index * 0.1);
                  return (
                    <span
                      key={tag}
                      style={{
                        border: `1px solid ${BRAND.border}`,
                        borderRadius: 99,
                        padding: "5px 10px",
                        color: BRAND.text,
                        fontFamily: BRAND.fontMono,
                        fontSize: 11,
                        direction: "ltr",
                        ...enterStyle(tagIn, { dy: 8, scaleFrom: 0.9 }),
                      }}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 24, display: "flex", alignItems: "center", justifyContent: "center", gap: 9 }}>
            {[0, 1, 2].map((index) => {
              const active = index === packetIndex;
              return (
                <span
                  key={index}
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: active ? BRAND.accent : BRAND.border,
                    boxShadow: active ? `0 0 12px ${BRAND.accent}` : "none",
                    transform: `scale(${active ? 1.35 : 1})`,
                  }}
                />
              );
            })}
            <span style={{ color: BRAND.muted, fontSize: 12, marginRight: 5 }}>جاهز للمعالجة</span>
          </div>
        </SceneCard>
      </MotionLayer>
      <div
        style={{
          position: "absolute",
          top: 505,
          left: 0,
          right: 0,
          textAlign: "center",
          color: BRAND.muted,
          fontSize: 16,
          ...enterStyle(footerIn, { dy: 10 }),
        }}
      >
        من جهاز صانع المحتوى إلى منصة يوتيوب
      </div>
    </div>
  );
};
