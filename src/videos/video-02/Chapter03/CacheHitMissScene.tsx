import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../Chapter01/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

export const CacheHitMissScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const hit = sceneProgress(localSeconds, 2, 8);
  const miss = sceneProgress(localSeconds, 9, 16);
  const note = sceneProgress(localSeconds, 17, 21);
  const titleIn = prog(localSeconds, 0, 0.6);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>مش كل فيديو موجود في كل كاش</div>
      </div>

      <MotionLayer
        progress={prog(localSeconds, 0.15, 0.85)}
        dx={26}
        dy={10}
        scaleFrom={0.93}
        origin={{ x: 885, y: 335 }}
      >
        <SceneCard x={690} y={260} width={390} height={150} accent>
          <SceneLabel color={BRAND.success}>POPULAR CONTENT</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center" }}>فيديو مشهور</div>
          <div style={{ color: BRAND.success, fontSize: 17, fontWeight: 800, textAlign: "center", marginTop: 12, ...enterStyle(hit, { dy: 10 }) }}>موجود في الكاش المناسب</div>
        </SceneCard>
      </MotionLayer>

      <MotionLayer
        progress={prog(localSeconds, 0.4, 1.1)}
        dx={-26}
        dy={10}
        scaleFrom={0.93}
        origin={{ x: 395, y: 335 }}
      >
        <SceneCard x={200} y={260} width={390} height={150}>
          <SceneLabel color={BRAND.warning}>LESS REQUESTED / NEW</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center" }}>فيديو جديد أو نادر</div>
          <div style={{ color: BRAND.warning, fontSize: 17, fontWeight: 800, textAlign: "center", marginTop: 12, ...enterStyle(miss, { dy: 10 }) }}>ممكن ييجي من مكان تاني</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath
          x1={885}
          y1={420}
          x2={885}
          y2={505}
          curve={0}
          color={BRAND.success}
          progress={hit}
          seconds={localSeconds}
          packets={2}
          speed={0.8}
        />
        <FlowPath
          x1={395}
          y1={420}
          x2={395}
          y2={505}
          curve={0}
          color={BRAND.warning}
          progress={miss}
          seconds={localSeconds}
          packets={2}
          speed={0.8}
        />
      </StageSvg>

      <div style={{ position: "absolute", left: 200, right: 200, top: 525, textAlign: "center", ...enterStyle(note, { dy: 14 }) }}>
        <div style={{ color: BRAND.text, fontSize: 19, fontWeight: 800 }}>اختيار مكان التقديم مش جغرافيًا وبس</div>
        <div style={{ color: BRAND.muted, fontSize: 15, marginTop: 8 }}>الطلب · الأداء · التوافر · السعة المتاحة</div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 635,
          textAlign: "center",
          color: BRAND.accent,
          fontSize: 17,
          fontWeight: 800,
          ...enterStyle(prog(localSeconds, 17.6, 19.0), { dy: 12, scaleFrom: 0.96 }),
        }}
      >
        المسافة والضغط على الشبكة بقوا أقل
      </div>
    </div>
  );
};
