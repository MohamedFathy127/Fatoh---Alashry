import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../Chapter01/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

const COPIES: Array<[number, number]> = [
  [180, 260],
  [900, 260],
  [540, 465],
];

export const DistributedDeliveryRecapScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const origin = sceneProgress(localSeconds, 0.1, 1.4);
  const copies = sceneProgress(localSeconds, 1.4, 3.2);
  const titleIn = prog(localSeconds, 0, 0.5);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 145, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>المحتوى بيتوزع ويتقرب من المشاهد</div>
      </div>

      <MotionLayer
        progress={origin}
        dy={-16}
        scaleFrom={0.92}
        origin={{ x: 640, y: 340 }}
      >
        <SceneCard x={490} y={275} width={300} height={130} accent>
          <SceneLabel color={BRAND.accent}>CONTENT</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center", marginTop: 18 }}>المحتوى الأصلي</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        {COPIES.map(([x, y], i) => (
          <FlowPath
            key={i}
            x1={640}
            y1={410}
            x2={x + 80}
            y2={y + 20}
            curve={-18}
            color={BRAND.success}
            progress={sceneProgress(localSeconds, 1.1 + i * 0.22, 2.4 + i * 0.22)}
            seconds={localSeconds + i * 0.2}
            packets={2}
            speed={1}
          />
        ))}
      </StageSvg>

      {COPIES.map(([x, y], i) => {
        const copyIn = sceneProgress(localSeconds, 1.4 + i * 0.26, 2.3 + i * 0.26);
        return (
          <MotionLayer
            key={i}
            progress={Math.min(copies, copyIn)}
            dy={14}
            scaleFrom={0.84}
            origin={{ x: x + 80, y: y + 47.5 }}
          >
            <SceneCard x={x} y={y} width={160} height={95}>
              <div style={{ color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 12, textAlign: "center" }}>EDGE / CACHE</div>
              <div style={{ color: BRAND.text, fontSize: 19, fontWeight: 900, textAlign: "center", marginTop: 12 }}>نسخة قريبة</div>
            </SceneCard>
          </MotionLayer>
        );
      })}

      <div style={{ position: "absolute", left: 0, right: 0, top: 590, color: BRAND.muted, textAlign: "center", fontSize: 17, ...enterStyle(copies, { dy: 12 }) }}>
        CDN · GGC · مراكز وشبكات موزعة
      </div>
    </div>
  );
};
