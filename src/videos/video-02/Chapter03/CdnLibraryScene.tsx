import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

const BRANCHES = [
  { x: 160, label: "فرع قريب 01", tag: "EDGE CACHE" },
  { x: 500, label: "فرع قريب 02", tag: "EDGE CACHE" },
  { x: 840, label: "فرع قريب 03", tag: "EDGE CACHE" },
];

export const CdnLibraryScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const branches = sceneProgress(localSeconds, 5, 15);
  const close = sceneProgress(localSeconds, 16, 27);
  const titleIn = prog(localSeconds, 0, 0.6);
  const originIn = prog(localSeconds, 0.15, 0.85);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>بدل ما كل الناس تروح للمكتبة الرئيسية</div>
      </div>

      <MotionLayer
        progress={originIn}
        dy={-18}
        scaleFrom={0.92}
        origin={{ x: 640, y: 263 }}
      >
        <SceneCard x={505} y={194} width={270} height={138} accent>
          <SceneLabel>ORIGIN</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center" }}>المكتبة الرئيسية</div>
          <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 7 }}>المصدر الأساسي للمحتوى</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        {BRANCHES.map((item, i) => (
          <FlowPath
            key={item.tag + i}
            x1={640}
            y1={338}
            x2={item.x + 140}
            y2={414}
            curve={i === 1 ? 0 : -22}
            progress={sceneProgress(localSeconds, 4.6 + i * 0.3, 7.2 + i * 0.3)}
            seconds={localSeconds}
            packets={2}
            speed={0.55}
          />
        ))}
      </StageSvg>

      {BRANCHES.map((item, i) => {
        const p = sceneProgress(localSeconds, 7 + i * 1.1, 11 + i * 1.1);
        const enter = Math.min(branches, p);
        return (
          <MotionLayer
            key={item.label}
            progress={enter}
            dy={22}
            scaleFrom={0.9}
            origin={{ x: item.x + 140, y: 495 }}
          >
            <SceneCard x={item.x} y={422} width={280} height={146}>
              <SceneLabel>{item.tag}</SceneLabel>
              <div style={{ color: BRAND.text, fontSize: 21, fontWeight: 900, textAlign: "center" }}>{item.label}</div>
              <div style={{ color: BRAND.success, fontSize: 13, textAlign: "center", marginTop: 7, opacity: close }}>نسخ من المحتوى الشائع</div>
            </SceneCard>
          </MotionLayer>
        );
      })}

      <div style={{ position: "absolute", left: 250, right: 250, top: 578, textAlign: "center", color: BRAND.muted, fontSize: 14, ...enterStyle(close, { dy: 10 }) }}>
        المحتوى الأقرب في الشبكة المناسبة = نقل أكثر كفاءة
      </div>
    </div>
  );
};
