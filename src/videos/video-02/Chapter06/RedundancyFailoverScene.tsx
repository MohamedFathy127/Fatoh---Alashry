import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const RedundancyFailoverScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const primary = sceneProgress(localSeconds, 0.3, 3);
  const backup = sceneProgress(localSeconds, 4, 9);
  const detect = sceneProgress(localSeconds, 9, 14);
  const switchPath = sceneProgress(localSeconds, 14, 20);
  const serving = sceneProgress(localSeconds, 20, 26);
  const titleIn = prog(localSeconds, 0, 0.55);
  const failPulse = 0.55 + 0.45 * Math.abs(Math.sin(localSeconds * 4));
  const backupGlow = 0.5 + 0.5 * Math.abs(Math.sin(localSeconds * 2.6));

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>لو مورد وقع.. فيه بديل يقدر يكمل</div>
      </div>

      <MotionLayer
        progress={primary}
        dx={26}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 980, y: 352 }}
      >
        <SceneCard x={830} y={285} width={300} height={135} accent>
          <div
            style={{
              position: "absolute",
              inset: -1,
              borderRadius: 22,
              border: `1.5px solid ${BRAND.accent}`,
              boxShadow: `0 0 18px ${BRAND.accent}`,
              opacity: detect * failPulse,
            }}
          />
          <SceneLabel color={BRAND.accent}>PRIMARY</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center" }}>المورد الأساسي</div>
          <div style={{ color: detect > 0.6 ? BRAND.accent : BRAND.success, fontSize: 14, textAlign: "center", marginTop: 8 }}>ACTIVE</div>
        </SceneCard>
      </MotionLayer>

      <MotionLayer
        progress={backup}
        dx={-26}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 300, y: 352 }}
      >
        <SceneCard x={150} y={285} width={300} height={135}>
          <div
            style={{
              position: "absolute",
              inset: -1,
              borderRadius: 22,
              border: `1.5px solid ${BRAND.success}`,
              boxShadow: `0 0 20px ${BRAND.success}`,
              opacity: serving * backupGlow,
            }}
          />
          <SceneLabel color={BRAND.success}>REDUNDANT RESOURCE</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center" }}>مورد بديل</div>
          <div style={{ color: serving > 0.3 ? BRAND.success : BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 8 }}>READY</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath x1={820} y1={350} x2={465} y2={350} curve={-14} progress={detect} seconds={localSeconds} packets={2} speed={0.85} />
        <FlowPath x1={300} y1={428} x2={300} y2={460} curve={0} progress={switchPath} seconds={localSeconds} packets={2} speed={0.85} color={BRAND.success} />
      </StageSvg>

      <MotionLayer
        progress={detect}
        dy={14}
        scaleFrom={0.86}
        origin={{ x: 640, y: 340 }}
      >
        <div style={{ position: "absolute", left: 510, top: 285, width: 260, height: 110, borderRadius: 20, border: `1px solid ${BRAND.border}`, background: BRAND.surface, display: "grid", placeItems: "center" }}>
          <div>
            <SceneLabel>HEALTH CHECK</SceneLabel>
            <div style={{ color: BRAND.text, fontSize: 22, fontWeight: 900, textAlign: "center" }}>اكتشاف العطل</div>
          </div>
        </div>
      </MotionLayer>

      <MotionLayer
        progress={serving}
        dy={16}
        scaleFrom={0.88}
        origin={{ x: 300, y: 512 }}
      >
        <div style={{ position: "absolute", left: 150, top: 468, width: 300, height: 88, borderRadius: 18, border: `1px solid ${BRAND.success}`, background: BRAND.success + "12", boxShadow: `0 0 22px ${BRAND.success}22`, display: "grid", placeItems: "center" }}>
          <div>
            <div style={{ color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 12, textAlign: "center", marginBottom: 4 }}>FAILOVER</div>
            <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center" }}>تحويل الخدمة للبديل</div>
          </div>
        </div>
      </MotionLayer>

      <div style={{ position: "absolute", left: 0, right: 0, top: 570, textAlign: "center", color: BRAND.muted, fontSize: 16, ...enterStyle(prog(localSeconds, 20.4, 21.6), { dy: 12 }) }}>
        وجود بديل يقلل احتمال توقف الخدمة بالكامل
      </div>
    </div>
  );
};
