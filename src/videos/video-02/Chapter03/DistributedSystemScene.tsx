import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

const PARTS = [
  { x: 160, title: "أجهزة", sub: "موارد مستقلة", tag: "COMPUTE" },
  { x: 500, title: "مراكز بيانات", sub: "أماكن متعددة", tag: "DATA CENTERS" },
  { x: 840, title: "شبكات", sub: "اتصال وتبادل", tag: "NETWORKS" },
];

export const DistributedSystemScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const flow = sceneProgress(localSeconds, 2, 7);
  const explain = sceneProgress(localSeconds, 8, 15);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 140, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>DISTRIBUTED SYSTEMS</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>بدل مكان واحد.. أجزاء بتشتغل مع بعض</div>
      </div>
      {PARTS.map((part, i) => {
        const p = sceneProgress(localSeconds, 1 + i * 1.1, 3.2 + i * 1.1);
        return <SceneCard key={part.tag} x={part.x} y={280} width={260} height={150} opacity={p} accent={i === 1}>
          <SceneLabel>{part.tag}</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center", marginTop: 8 }}>{part.title}</div>
          <div style={{ color: BRAND.muted, fontSize: 15, textAlign: "center", marginTop: 8 }}>{part.sub}</div>
        </SceneCard>;
      })}
      <SceneArrow x1={420} y1={350} x2={500} y2={350} progress={flow} />
      <SceneArrow x1={760} y1={350} x2={840} y2={350} progress={flow} />
      <div style={{ position: "absolute", left: 260, right: 260, top: 500, textAlign: "center", color: BRAND.text, fontSize: 20, fontWeight: 800, opacity: explain }}>
        كل جزء يساهم في تنفيذ الخدمة
      </div>
      <div style={{ position: "absolute", left: 250, right: 250, top: 550, textAlign: "center", color: BRAND.muted, fontSize: 15, opacity: explain }}>
        توزيع النظام نفسه ≠ تقريب المحتوى للمشاهد
      </div>
    </div>
  );
};
