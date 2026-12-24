import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, breathe, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const GgcCacheScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const metric = sceneProgress(localSeconds, 14, 23);
  const titleIn = prog(localSeconds, 0, 0.6);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>الكاش ممكن يكون جوه شبكة مزود الإنترنت</div>
      </div>

      <MotionLayer
        progress={prog(localSeconds, 0.15, 0.85)}
        dx={26}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 980, y: 352 }}
      >
        <SceneCard x={850} y={280} width={260} height={145}>
          <SceneLabel>GOOGLE CONTENT</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center" }}>محتوى جوجل</div>
          <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 8 }}>المصدر</div>
        </SceneCard>
      </MotionLayer>

      <MotionLayer
        progress={prog(localSeconds, 0.55, 1.25)}
        dy={18}
        scaleFrom={0.92}
        origin={{ x: 625, y: 352 }}
      >
        <SceneCard x={490} y={280} width={270} height={145} accent>
          <SceneLabel color={BRAND.accent}>GGC CACHE</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center" }}>كاش داخل الشبكة</div>
          <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 8 }}>يستضيفه مزود الخدمة</div>
        </SceneCard>
      </MotionLayer>

      <MotionLayer
        progress={prog(localSeconds, 1.0, 1.7)}
        dx={-24}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 265, y: 352 }}
      >
        <SceneCard x={130} y={280} width={270} height={145}>
          <SceneLabel>ISP NETWORK</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center" }}>مشاهدون</div>
          <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 8 }}>داخل شبكة المزود</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath
          x1={850}
          y1={350}
          x2={760}
          y2={350}
          curve={-18}
          progress={sceneProgress(localSeconds, 5, 8.5)}
          seconds={localSeconds}
          packets={2}
          speed={0.75}
        />
        <FlowPath
          x1={490}
          y1={350}
          x2={400}
          y2={350}
          curve={-18}
          progress={sceneProgress(localSeconds, 7.5, 11.5)}
          seconds={localSeconds}
          packets={2}
          speed={0.7}
          color={BRAND.success}
        />
      </StageSvg>

      <MotionLayer
        progress={metric}
        dy={20}
        scaleFrom={0.92}
        origin={{ x: 640, y: 518 }}
      >
        <SceneCard x={390} y={448} width={500} height={140} accent>
          <div
            style={{
              color: BRAND.success,
              fontFamily: BRAND.fontMono,
              fontSize: 27,
              fontWeight: 800,
              textAlign: "center",
              direction: "ltr",
              transform: `scale(${breathe(localSeconds, 2.2, 0.02)})`,
              textShadow: `0 0 14px ${BRAND.success}45`,
            }}
          >
            70–90%
          </div>
          <div style={{ color: BRAND.text, fontSize: 16, fontWeight: 800, textAlign: "center", marginTop: 5 }}>من الترافيك القابل للتخزين — عادةً</div>
          <div style={{ color: BRAND.muted, fontSize: 12, textAlign: "center", marginTop: 4 }}>النسبة بتختلف من شبكة للتانية</div>
        </SceneCard>
      </MotionLayer>
    </div>
  );
};
