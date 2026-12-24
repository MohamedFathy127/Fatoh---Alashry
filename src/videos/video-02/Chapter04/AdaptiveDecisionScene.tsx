import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const AdaptiveDecisionScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const high = sceneProgress(localSeconds, 3, 5.5);
  const low = sceneProgress(localSeconds, 5.5, 8);
  const titleIn = prog(localSeconds, 0, 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 138, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>المشغل بيختار الجودة حسب الظروف</div>
      </div>

      <MotionLayer
        progress={prog(localSeconds, 0.15, 0.85)}
        dy={18}
        scaleFrom={0.92}
        origin={{ x: 640, y: 290 }}
      >
        <SceneCard x={430} y={204} width={420} height={172} accent>
          <SceneLabel color={BRAND.accent}>PLAYER DECISION</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center", marginTop: 10 }}>سرعة الاتصال + حالة التشغيل</div>
          <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 8 }}>تقدير مستمر للظروف المتاحة</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath x1={640} y1={384} x2={340} y2={422} curve={-8} color={BRAND.success} progress={high} seconds={localSeconds} packets={2} speed={0.85} />
        <FlowPath x1={640} y1={384} x2={940} y2={422} curve={-8} color={BRAND.warning} progress={low} seconds={localSeconds} packets={2} speed={0.85} />
      </StageSvg>

      <MotionLayer
        progress={high}
        dx={-22}
        dy={10}
        scaleFrom={0.92}
        origin={{ x: 270, y: 506 }}
      >
        <SceneCard x={130} y={430} width={280} height={152}>
          <SceneLabel color={BRAND.success}>FAST CONNECTION</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center" }}>جودة أعلى</div>
          <div style={{ color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 15, textAlign: "center", marginTop: 7 }}>1080p</div>
        </SceneCard>
      </MotionLayer>

      <MotionLayer
        progress={low}
        dx={22}
        dy={10}
        scaleFrom={0.92}
        origin={{ x: 1010, y: 506 }}
      >
        <SceneCard x={870} y={430} width={280} height={152}>
          <SceneLabel color={BRAND.warning}>SLOW CONNECTION</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center" }}>جودة أقل</div>
          <div style={{ color: BRAND.warning, fontFamily: BRAND.fontMono, fontSize: 15, textAlign: "center", marginTop: 7 }}>360p</div>
        </SceneCard>
      </MotionLayer>
    </div>
  );
};
