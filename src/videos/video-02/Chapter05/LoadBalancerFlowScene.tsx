import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const LoadBalancerFlowScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const requests = sceneProgress(localSeconds, 0.3, 1.8);
  const route = sceneProgress(localSeconds, 1.5, 3.5);
  const titleIn = prog(localSeconds, 0, 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 116, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>نوزّع الطلبات بدل ما نكدّسها</div>
      </div>

      <MotionLayer
        progress={requests}
        dx={26}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 990, y: 380 }}
      >
        <SceneCard x={865} y={306} width={250} height={148}>
          <SceneLabel>INCOMING</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center" }}>طلبات المشاهدة</div>
          <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 13, textAlign: "center", marginTop: 8 }}>REQUESTS</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath
          x1={855}
          y1={380}
          x2={700}
          y2={380}
          curve={-16}
          progress={sceneProgress(localSeconds, 1.2, 2.8)}
          seconds={localSeconds}
          packets={2}
          speed={1.1}
        />
        {[0, 1, 2].map((n) => (
          <FlowPath
            key={n}
            x1={430}
            y1={380}
            x2={262}
            y2={240 + n * 140}
            progress={sceneProgress(localSeconds, 2.7 + n * 0.22, 4.5 + n * 0.22)}
            seconds={localSeconds + n * 0.18}
            color={BRAND.success}
            packets={2}
            speed={0.95}
          />
        ))}
      </StageSvg>

      <MotionLayer
        progress={route}
        dy={16}
        scaleFrom={0.92}
        origin={{ x: 562, y: 380 }}
      >
        <SceneCard x={440} y={300} width={245} height={160} accent>
          <SceneLabel color={BRAND.accent}>LOAD BALANCER</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center", marginTop: 16 }}>توزيع الحمل</div>
          <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 9 }}>اختيار وجهة مناسبة</div>
        </SceneCard>
      </MotionLayer>

      {[0, 1, 2].map((n) => {
        const serverIn = sceneProgress(localSeconds, 3 + n * 0.28, 4.6 + n * 0.28);
        return (
          <MotionLayer
            key={n}
            progress={serverIn}
            dx={-18}
            dy={8}
            scaleFrom={0.9}
            origin={{ x: 160, y: 240 + n * 140 }}
          >
            <SceneCard x={65} y={174 + n * 140} width={190} height={132}>
              <SceneLabel color={BRAND.success}>SERVER 0{n + 1}</SceneLabel>
              <div style={{ color: BRAND.text, fontSize: 21, fontWeight: 900, textAlign: "center" }}>خادم {String.fromCharCode(65 + n)}</div>
              <div style={{ color: BRAND.muted, fontSize: 13, textAlign: "center", marginTop: 4 }}>جزء من الطلبات</div>
            </SceneCard>
          </MotionLayer>
        );
      })}
    </div>
  );
};
