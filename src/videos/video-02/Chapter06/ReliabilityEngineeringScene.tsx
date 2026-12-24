import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const ReliabilityEngineeringScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const monitor = sceneProgress(localSeconds, 0.3, 3);
  const detect = sceneProgress(localSeconds, 3, 6);
  const respond = sceneProgress(localSeconds, 6, 10);
  const repeat = sceneProgress(localSeconds, 10, 14);
  const titleIn = prog(localSeconds, 0, 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 125, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>الاعتمادية شغل مستمر.. مش إعداد مرة واحدة</div>
      </div>

      <MotionLayer
        progress={monitor}
        dx={26}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 975, y: 372 }}
      >
        <SceneCard x={850} y={300} width={250} height={145} accent>
          <SceneLabel color={BRAND.accent}>01 · OBSERVE</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center" }}>مراقبة الأداء</div>
          <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 9 }}>Metrics & Signals</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath x1={840} y1={370} x2={735} y2={370} curve={-14} progress={sceneProgress(localSeconds, 2.8, 4.8)} seconds={localSeconds} packets={2} speed={0.85} />
        <FlowPath x1={475} y1={370} x2={370} y2={370} curve={-14} progress={sceneProgress(localSeconds, 5.8, 8.2)} seconds={localSeconds} packets={2} speed={0.85} color={BRAND.success} />
      </StageSvg>

      <MotionLayer
        progress={detect}
        dy={14}
        scaleFrom={0.92}
        origin={{ x: 610, y: 372 }}
      >
        <SceneCard x={485} y={300} width={250} height={145}>
          <SceneLabel color={BRAND.warning}>02 · DETECT</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center" }}>اكتشاف المشكلة</div>
          <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 9 }}>Alerts & Diagnosis</div>
        </SceneCard>
      </MotionLayer>

      <MotionLayer
        progress={respond}
        dx={-26}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 245, y: 372 }}
      >
        <SceneCard x={120} y={300} width={250} height={145}>
          <SceneLabel color={BRAND.success}>03 · IMPROVE</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center" }}>استجابة واختبار</div>
          <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 9 }}>Response & Testing</div>
        </SceneCard>
      </MotionLayer>

      <div style={{ position: "absolute", left: 0, right: 0, top: 515, textAlign: "center", color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 17, fontWeight: 800, ...enterStyle(repeat, { dy: 10, scaleFrom: 0.94 }) }}>
        OBSERVE → DETECT → RESPOND → LEARN ↻
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 565, textAlign: "center", color: BRAND.text, fontSize: 20, fontWeight: 900, ...enterStyle(prog(localSeconds, 10.4, 11.6), { dy: 12 }) }}>
        نراقب، نختبر، نتعلم.. ونحسّن باستمرار
      </div>
    </div>
  );
};
