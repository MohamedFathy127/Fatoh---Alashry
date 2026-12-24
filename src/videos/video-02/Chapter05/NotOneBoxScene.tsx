import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const NotOneBoxScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const first = sceneProgress(localSeconds, 0.3, 2);
  const second = sceneProgress(localSeconds, 2, 4);
  const third = sceneProgress(localSeconds, 4, 6.5);
  const titleIn = prog(localSeconds, 0, 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>مش لازم يكون جهاز واحد في مكان واحد</div>
      </div>

      <MotionLayer
        progress={first}
        dx={26}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 940, y: 345 }}
      >
        <SceneCard x={790} y={295} width={300} height={100} accent>
          <SceneLabel color={BRAND.accent}>ENTRY LAYER</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 22, fontWeight: 900, textAlign: "center" }}>استقبال الطلب</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath x1={780} y1={345} x2={690} y2={345} curve={-14} progress={sceneProgress(localSeconds, 1.7, 3.2)} seconds={localSeconds} packets={2} speed={0.95} />
        <FlowPath x1={430} y1={345} x2={330} y2={345} curve={-14} progress={sceneProgress(localSeconds, 3.6, 5.2)} seconds={localSeconds} packets={2} speed={0.95} color={BRAND.success} />
      </StageSvg>

      <MotionLayer
        progress={second}
        dy={14}
        scaleFrom={0.92}
        origin={{ x: 575, y: 345 }}
      >
        <SceneCard x={440} y={295} width={270} height={100}>
          <SceneLabel>APPLICATION LAYER</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 22, fontWeight: 900, textAlign: "center" }}>توجيه داخلي</div>
        </SceneCard>
      </MotionLayer>

      <MotionLayer
        progress={third}
        dx={-26}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 205, y: 345 }}
      >
        <SceneCard x={75} y={245} width={260} height={200}>
          <SceneLabel color={BRAND.success}>SERVICE LAYER</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 21, fontWeight: 900, textAlign: "center", marginTop: 12 }}>مجموعة موارد</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 9, marginTop: 20, direction: "ltr" }}>
            {[0, 1, 2].map((n) => {
              const chipIn = prog(localSeconds, 4.3 + n * 0.14, 4.85 + n * 0.14);
              return (
                <div
                  key={n}
                  style={{
                    width: 48,
                    height: 44,
                    borderRadius: 10,
                    border: `1px solid ${BRAND.border}`,
                    background: BRAND.background,
                    display: "grid",
                    placeItems: "center",
                    color: BRAND.success,
                    fontFamily: BRAND.fontMono,
                    fontSize: 13,
                    ...enterStyle(chipIn, { dy: 10, scaleFrom: 0.7 }),
                  }}
                >
                  S{n + 1}
                </div>
              );
            })}
          </div>
        </SceneCard>
      </MotionLayer>

      <div style={{ position: "absolute", left: 130, right: 130, top: 520, textAlign: "center", color: BRAND.muted, fontSize: 18, ...enterStyle(prog(localSeconds, 4.4, 5.6), { dy: 12 }) }}>
        توزيع الحمل ممكن يحصل على مستويات مختلفة داخل بنية الخدمة
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 585, textAlign: "center", color: BRAND.text, fontSize: 22, fontWeight: 900, ...enterStyle(prog(localSeconds, 5.2, 6.4), { dy: 12, scaleFrom: 0.96 }) }}>
        النتيجة: تقليل اختناق نقطة واحدة
      </div>
    </div>
  );
};
