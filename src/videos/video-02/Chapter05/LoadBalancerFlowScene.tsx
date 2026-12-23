import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const LoadBalancerFlowScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const requests = sceneProgress(localSeconds, 0.3, 1.8);
  const route = sceneProgress(localSeconds, 1.5, 3.5);
  const servers = sceneProgress(localSeconds, 3, 6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 132, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>LOAD BALANCING</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900 }}>نوزّع الطلبات بدل ما نكدّسها</div>
      </div>
      <SceneCard x={870} y={320} width={245} height={120} opacity={requests}>
        <SceneLabel>INCOMING</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center" }}>طلبات المشاهدة</div>
        <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 13, textAlign: "center", marginTop: 8 }}>REQUESTS</div>
      </SceneCard>
      <SceneArrow x1={860} y1={380} x2={700} y2={380} progress={route} />
      <SceneCard x={440} y={300} width={245} height={160} accent opacity={route}>
        <SceneLabel color={BRAND.accent}>LOAD BALANCER</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center", marginTop: 16 }}>توزيع الحمل</div>
        <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 9 }}>اختيار وجهة مناسبة</div>
      </SceneCard>
      {[0, 1, 2].map((n) => (
        <React.Fragment key={n}>
          <SceneArrow x1={430} y1={380} x2={250} y2={235 + n * 145} progress={servers} color={BRAND.success} />
          <SceneCard x={65} y={185 + n * 145} width={190} height={100} opacity={servers}>
            <SceneLabel color={BRAND.success}>SERVER 0{n + 1}</SceneLabel>
            <div style={{ color: BRAND.text, fontSize: 22, fontWeight: 900, textAlign: "center" }}>خادم {String.fromCharCode(65 + n)}</div>
            <div style={{ color: BRAND.muted, fontSize: 13, textAlign: "center", marginTop: 6 }}>جزء من الطلبات</div>
          </SceneCard>
        </React.Fragment>
      ))}
    </div>
  );
};
