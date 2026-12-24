import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

const PARTS = [
  { x: 160, title: "أجهزة", sub: "موارد مستقلة", tag: "COMPUTE" },
  { x: 500, title: "مراكز بيانات", sub: "أماكن متعددة", tag: "DATA CENTERS" },
  { x: 840, title: "شبكات", sub: "اتصال وتبادل", tag: "NETWORKS" },
];

export const DistributedSystemScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const explain = sceneProgress(localSeconds, 8, 15);
  const titleIn = prog(localSeconds, 0, 0.6);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 140, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>بدل مكان واحد.. أجزاء بتشتغل مع بعض</div>
      </div>

      <StageSvg>
        <FlowPath
          x1={420}
          y1={350}
          x2={500}
          y2={350}
          curve={-14}
          progress={sceneProgress(localSeconds, 2.2, 4.2)}
          seconds={localSeconds}
          packets={2}
          speed={0.8}
        />
        <FlowPath
          x1={760}
          y1={350}
          x2={840}
          y2={350}
          curve={-14}
          progress={sceneProgress(localSeconds, 2.8, 4.8)}
          seconds={localSeconds}
          packets={2}
          speed={0.8}
        />
      </StageSvg>

      {PARTS.map((part, i) => {
        const p = sceneProgress(localSeconds, 1 + i * 1.1, 3.2 + i * 1.1);
        return (
          <MotionLayer
            key={part.tag}
            progress={p}
            dy={20}
            scaleFrom={0.92}
            origin={{ x: part.x + 130, y: 355 }}
          >
            <SceneCard x={part.x} y={280} width={260} height={150} accent={i === 1}>
              <SceneLabel>{part.tag}</SceneLabel>
              <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center", marginTop: 8 }}>{part.title}</div>
              <div style={{ color: BRAND.muted, fontSize: 15, textAlign: "center", marginTop: 8 }}>{part.sub}</div>
            </SceneCard>
          </MotionLayer>
        );
      })}

      <div style={{ position: "absolute", left: 260, right: 260, top: 500, textAlign: "center", color: BRAND.text, fontSize: 20, fontWeight: 800, ...enterStyle(explain, { dy: 14 }) }}>
        كل جزء يساهم في تنفيذ الخدمة
      </div>
      <div style={{ position: "absolute", left: 250, right: 250, top: 550, textAlign: "center", color: BRAND.muted, fontSize: 15, ...enterStyle(prog(localSeconds, 8.4, 10.2), { dy: 12 }) }}>
        توزيع النظام نفسه ≠ تقريب المحتوى للمشاهد
      </div>
    </div>
  );
};
