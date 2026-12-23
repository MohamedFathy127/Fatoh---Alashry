import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
} from "remotion";

import { BRAND } from "../../brand/tokens";
import {
  AUDIO_DURATION_SECONDS,
  CHAPTERS,
  FPS,
  SOURCE_TIMELINE_END_SECONDS,
  toTimelineSeconds,
} from "./timings";
import type { SceneSpec } from "./sceneTypes";

import {
  CLAMP,
  entrance,
  progress,
  stageOpacity,
} from "./Chapter01/Animations";

import {
  Arrow,
  Card,
  Country,
  Label,
  RevealLens,
  VideoThumbnail,
} from "./Chapter01/Visuals";

const FONT_AR = BRAND.fontArabic;
const FONT_MONO = BRAND.fontMono;

export const scene: SceneSpec = {
  eyebrow: "فيديو واحد · ملايين المشاهدين",
  headline: "ملايين المشاهدين.. وفيديو واحد",
  nodes: [
    {
      title: "صانع المحتوى",
      detail: "يرفع الفيديو الأصلي · 4K",
      x: 1040,
      y: 318,
      tag: "UPLOAD",
      keywords: ["صوّرت", "نزلت فيديو", "رفعت الفيديو"],
    },
    {
      title: "منظومة يوتيوب",
      detail: "تدير رحلة الفيديو",
      x: 670,
      y: 318,
      tag: "YOUTUBE",
      keywords: ["يوتيوب", "المنظومة", "سيرفر"],
    },
    {
      title: "مصر",
      detail: "مشاهد من الموبايل",
      x: 280,
      y: 182,
      tag: "EG",
      keywords: ["مصر"],
    },
    {
      title: "أمريكا",
      detail: "مشاهدة بجودة عالية",
      x: 280,
      y: 318,
      tag: "US",
      keywords: ["أمريكا"],
    },
    {
      title: "اليابان",
      detail: "تشغيل بدون تقطيع",
      x: 280,
      y: 454,
      tag: "JP",
      keywords: ["اليابان", "تقطيع"],
    },
  ],
  links: [
    [0, 1],
    [1, 2],
    [1, 3],
    [1, 4],
  ],
};

const STAGE_WIDTH = BRAND.stageWidth;
const STAGE_HEIGHT = BRAND.stageHeight;

const chapter = CHAPTERS[0];
const chapterStart = chapter.start;
const chapterEnd = chapter.end;
const chapterStartTimeline = toTimelineSeconds(chapterStart);
const chapterEndTimeline = toTimelineSeconds(chapterEnd);

const Stage: React.FC<{
  opacity: number;
  children: React.ReactNode;
}> = ({ opacity, children }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      opacity,
      pointerEvents: "none",
    }}
  >
    {children}
  </div>
);

const Heading: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      position: "absolute",
      top: 58,
      left: 100,
      right: 100,
      textAlign: "center",
      opacity,
      fontFamily: FONT_AR,
    }}
  >
    <div
      style={{
        color: BRAND.accent,
        fontWeight: 800,
        fontSize: 15,
        marginBottom: 7,
      }}
    >
      {scene.eyebrow}
    </div>

    <div
      style={{
        color: BRAND.text,
        fontSize: 34,
        fontWeight: 900,
      }}
    >
      {scene.headline}
    </div>

    <div
      style={{
        width: 70,
        height: 3,
        borderRadius: 99,
        background: BRAND.accent,
        margin: "13px auto 0",
      }}
    />
  </div>
);

const UploadScene: React.FC<{
  opacity: number;
  localSeconds: number;
  frame: number;
}> = ({ opacity, localSeconds, frame }) => {
  const uploadProgress = progress(localSeconds, 0.5, 3.5);
  const cardEnter = entrance(frame);

  return (
    <Stage opacity={opacity}>
      <Card
        x={440}
        y={260}
        width={400}
        height={190}
        accent
        scale={0.96 + cardEnter * 0.04}
      >
        <Label>VIDEO UPLOAD</Label>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 15,
          }}
        >
          <VideoThumbnail size={78} />

          <div>
            <div
              style={{
                fontSize: 23,
                fontWeight: 900,
                color: BRAND.text,
              }}
            >
              الفيديو الأصلي
            </div>

            <div
              style={{
                color: BRAND.muted,
                fontFamily: FONT_MONO,
                fontSize: 12,
                direction: "ltr",
                marginTop: 5,
              }}
            >
              ORIGINAL_FILE_4K.MP4
            </div>
          </div>
        </div>

        <div
          style={{
            height: 8,
            borderRadius: 99,
            background: BRAND.border,
            marginTop: 24,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${uploadProgress * 100}%`,
              borderRadius: 99,
              background: BRAND.accent,
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 8,
            fontSize: 12,
            color: BRAND.muted,
          }}
        >
          <span>جاري رفع الفيديو</span>
          <span style={{ fontFamily: FONT_MONO }}>
            {Math.round(uploadProgress * 100)}%
          </span>
        </div>
      </Card>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 475,
          textAlign: "center",
          fontSize: 14,
          color: BRAND.muted,
          opacity: progress(localSeconds, 1.5, 2.5),
          fontFamily: FONT_AR,
        }}
      >
        من جهاز صانع المحتوى إلى يوتيوب
      </div>
    </Stage>
  );
};

const ViewersCounterScene: React.FC<{
  opacity: number;
  localSeconds: number;
  frame: number;
}> = ({ opacity, localSeconds, frame }) => {
  const counterProgress = progress(localSeconds, 4, 6.7);
  const pulse = 1 + Math.sin(frame * 0.12) * 0.018;

  return (
    <Stage opacity={opacity}>
      <div
        style={{
          position: "absolute",
          left: 350,
          top: 220,
          width: 580,
          textAlign: "center",
          transform: `scale(${0.96 + entrance(frame) * 0.04})`,
        }}
      >
        <Label color={BRAND.accent}>LIVE VIEWERS</Label>

        <div
          style={{
            fontFamily: FONT_AR,
            fontSize: 76,
            fontWeight: 900,
            color: BRAND.accent,
            transform: `scale(${pulse})`,
          }}
        >
          ملايين
        </div>

        <div
          style={{
            fontSize: 23,
            fontWeight: 800,
            marginTop: 4,
            color: BRAND.text,
            fontFamily: FONT_AR,
          }}
        >
          فتحوا نفس الفيديو في لحظة واحدة
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 9,
            marginTop: 25,
          }}
        >
          {Array.from({ length: 18 }, (_, index) => {
            const lit = index < Math.round(counterProgress * 18);

            return (
              <div
                key={index}
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  background: lit ? BRAND.accent : BRAND.border,
                  transform: `scale(${lit ? 1 : 0.78})`,
                }}
              />
            );
          })}
        </div>
      </div>
    </Stage>
  );
};

const WorldScene: React.FC<{
  opacity: number;
  localSeconds: number;
  frame: number;
}> = ({ opacity, localSeconds, frame }) => {
  const lineProgress = progress(localSeconds, 7, 11.5);
  const qualityOpacity = stageOpacity(localSeconds, 12, 16);

  return (
    <Stage opacity={opacity}>
      <div
        style={{
          position: "absolute",
          left: 480,
          top: 175,
          width: 320,
          textAlign: "center",
          fontFamily: FONT_AR,
        }}
      >
        <div
          style={{
            width: 118,
            height: 76,
            margin: "0 auto 12px",
            borderRadius: 16,
            background: BRAND.surface,
            border: `1px solid ${BRAND.border}`,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0 12px 30px #00000030",
          }}
        >
          <VideoThumbnail size={75} />
        </div>

        <div
          style={{
            fontSize: 20,
            fontWeight: 900,
            color: BRAND.text,
          }}
        >
          نفس الفيديو
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            color: BRAND.muted,
            fontSize: 11,
            marginTop: 5,
            direction: "ltr",
          }}
        >
          ONE VIDEO · MULTIPLE LOCATIONS
        </div>
      </div>

      <Arrow
        x1={640}
        y1={280}
        x2={285}
        y2={385}
        progress={lineProgress}
        opacity={opacity}
      />
      <Arrow
        x1={640}
        y1={280}
        x2={640}
        y2={385}
        progress={lineProgress}
        opacity={opacity}
        curved={false}
      />
      <Arrow
        x1={640}
        y1={280}
        x2={995}
        y2={385}
        progress={lineProgress}
        opacity={opacity}
      />

      <Country
        x={175}
        y={395}
        code="EG"
        name="مصر"
        detail="مشاهد من الموبايل"
        device="MOBILE"
        opacity={opacity}
        frame={Math.max(0, frame - 7 * FPS)}
      />

      <Country
        x={530}
        y={395}
        code="US"
        name="أمريكا"
        detail="مشاهدة بجودة عالية"
        device="LAPTOP"
        opacity={opacity}
        frame={Math.max(0, frame - 7 * FPS - 5)}
      />

      <Country
        x={885}
        y={395}
        code="JP"
        name="اليابان"
        detail="تشغيل بدون تقطيع"
        device="SMART TV"
        opacity={opacity}
        frame={Math.max(0, frame - 7 * FPS - 10)}
      />

      <div
        style={{
          position: "absolute",
          left: 380,
          top: 535,
          width: 520,
          textAlign: "center",
          opacity: qualityOpacity,
          fontFamily: FONT_AR,
        }}
      >
        <div
          style={{
            fontSize: 17,
            fontWeight: 800,
            color: BRAND.text,
          }}
        >
          وكل واحد عايز نفس التجربة
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 10,
            marginTop: 12,
          }}
        >
          {["4K", "1080p", "NO BUFFERING"].map((item) => (
            <div
              key={item}
              style={{
                padding: "7px 14px",
                border: `1px solid ${BRAND.border}`,
                borderRadius: 99,
                background: BRAND.surface,
                fontFamily: FONT_MONO,
                fontSize: 11,
                color:
                  item === "NO BUFFERING"
                    ? BRAND.accent
                    : BRAND.text,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
};

const BigQuestionScene: React.FC<{
  opacity: number;
  localSeconds: number;
}> = ({ opacity, localSeconds }) => {
  const truthOpacity = stageOpacity(localSeconds, 20, 25);

  return (
    <Stage opacity={opacity}>
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 190,
          textAlign: "center",
          fontFamily: FONT_AR,
        }}
      >
        <div
          style={{
            fontSize: 25,
            fontWeight: 900,
            marginBottom: 36,
            color: BRAND.text,
          }}
        >
          إزاي كل الطلبات دي تتخدم في نفس الوقت؟
        </div>
      </div>

      <Card x={260} y={300} width={300} height={170} accent>
        <Label>ONE GIANT COMPUTER?</Label>

        <div style={{ textAlign: "center", marginTop: 7 }}>
          <svg width="74" height="66" viewBox="0 0 74 66">
            <rect
              x="8"
              y="5"
              width="58"
              height="40"
              rx="6"
              fill="none"
              stroke={BRAND.text}
              strokeWidth="3"
            />
            <path
              d="M22 55H52M37 45V55"
              stroke={BRAND.text}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M25 18H49M25 27H42"
              stroke={BRAND.accent}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div
            style={{
              fontSize: 18,
              fontWeight: 900,
              color: BRAND.text,
            }}
          >
            كمبيوتر عملاق؟
          </div>
        </div>
      </Card>

      <Card x={720} y={300} width={300} height={170}>
        <Label>ONE SERVER PER USER?</Label>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 9,
            marginTop: 12,
          }}
        >
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              style={{
                width: 42,
                height: 55,
                borderRadius: 8,
                border: `2px solid ${
                  index === 0 ? BRAND.accent : BRAND.border
                }`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_MONO,
                fontSize: 10,
                color: BRAND.text,
                background: BRAND.background,
              }}
            >
              S{index + 1}
            </div>
          ))}
        </div>

        <div
          style={{
            fontSize: 18,
            fontWeight: 900,
            textAlign: "center",
            marginTop: 12,
            color: BRAND.text,
            fontFamily: FONT_AR,
          }}
        >
          سيرفر لكل مستخدم؟
        </div>
      </Card>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 510,
          fontSize: 16,
          color: BRAND.accent,
          fontWeight: 800,
          textAlign: "center",
          opacity: truthOpacity,
          fontFamily: FONT_AR,
        }}
      >
        الحقيقة أعقد وأذكى من كده
      </div>
    </Stage>
  );
};

const RevealScene: React.FC<{
  opacity: number;
  localSeconds: number;
}> = ({ opacity, localSeconds }) => (
  <Stage opacity={opacity}>
    <RevealLens
      frame={Math.max(0, (localSeconds - 25) * FPS)}
      progress={opacity}
    />
  </Stage>
);

const JourneyScene: React.FC<{
  opacity: number;
  localSeconds: number;
}> = ({ opacity, localSeconds }) => {
  const items = [
    { tag: "UPLOAD", title: "رفع الفيديو", sub: "ORIGINAL 4K" },
    { tag: "PROCESS", title: "تجهيز المحتوى", sub: "PROCESSING" },
    { tag: "DELIVERY", title: "توزيع المحتوى", sub: "DISTRIBUTION" },
    { tag: "PLAYBACK", title: "مشاهدة الفيديو", sub: "PLAY" },
  ];

  return (
    <Stage opacity={opacity}>
      <div
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          top: 185,
          textAlign: "center",
          fontFamily: FONT_AR,
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 900,
            color: BRAND.text,
          }}
        >
          رحلة الفيديو من الرفع لحد شاشتك
        </div>

        <div
          style={{
            color: BRAND.muted,
            fontSize: 14,
            marginTop: 8,
          }}
        >
          كل مرحلة بتجهز اللي بعدها
        </div>
      </div>

      {items.map((item, index) => {
        const itemProgress = progress(
          localSeconds,
          28 + index * 1.6,
          29.2 + index * 1.6,
        );

        const x = 100 + index * 280;

        return (
          <React.Fragment key={item.tag}>
            <Card
              x={x}
              y={330}
              width={190}
              height={132}
              opacity={itemProgress}
              scale={0.94 + itemProgress * 0.06}
              accent={itemProgress > 0.5}
              padding={15}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  color: BRAND.accent,
                  fontSize: 11,
                  marginBottom: 13,
                  direction: "ltr",
                  textAlign: "center",
                }}
              >
                {item.tag}
              </div>

              <div
                style={{
                  fontSize: 17,
                  fontWeight: 900,
                  color: BRAND.text,
                  textAlign: "center",
                }}
              >
                {item.title}
              </div>

              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 10,
                  color: BRAND.muted,
                  marginTop: 8,
                  textAlign: "center",
                  direction: "ltr",
                }}
              >
                {item.sub}
              </div>
            </Card>

            {index < 3 && (
              <Arrow
                x1={x + 190}
                y1={396}
                x2={x + 270}
                y2={396}
                progress={progress(
                  localSeconds,
                  28.2 + index * 1.6,
                  29.4 + index * 1.6,
                )}
                opacity={opacity}
                curved={false}
              />
            )}
          </React.Fragment>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: 220,
          right: 220,
          top: 520,
          textAlign: "center",
          fontSize: 16,
          color: BRAND.muted,
          opacity: stageOpacity(localSeconds, 33, 39),
          fontFamily: FONT_AR,
        }}
      >
        وهنبدأ نفهم تفاصيل الرحلة دي في الفصل الجاي
      </div>
    </Stage>
  );
};

export const Chapter01: React.FC = () => {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  const sourceSeconds =
    (seconds / AUDIO_DURATION_SECONDS) * SOURCE_TIMELINE_END_SECONDS;

  const localSeconds = sourceSeconds - chapterStart;
  const localFrame = Math.max(
    0,
    frame - chapterStartTimeline * FPS,
  );

  const chapterIn = spring({
    frame: localFrame,
    fps: FPS,
    config: { damping: 18, stiffness: 100 },
  });

  const chapterOut = interpolate(
    seconds,
    [chapterEndTimeline - 0.35, chapterEndTimeline],
    [1, 0],
    CLAMP,
  );


  const uploadOpacity = stageOpacity(localSeconds, 0, 4);
  const counterOpacity = stageOpacity(localSeconds, 4, 7);
  const worldOpacity = stageOpacity(localSeconds, 7, 16);
  const questionOpacity = stageOpacity(localSeconds, 16, 25);
  const revealOpacity = stageOpacity(localSeconds, 25, 28);
  const journeyOpacity = stageOpacity(localSeconds, 28, 39);

  const headingOpacity = Math.max(
    uploadOpacity,
    counterOpacity,
    worldOpacity,
    questionOpacity,
    journeyOpacity,
  );


  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width: STAGE_WIDTH,
        height: STAGE_HEIGHT,
        overflow: "hidden",
        background: BRAND.background,
        color: BRAND.text,
        opacity: chapterOut,
        transform: `translateY(${(1 - chapterIn) * 14}px)`,
        fontFamily: FONT_AR,
        direction: "rtl",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${BRAND.accent}12, transparent 68%)`,
          left: 360,
          top: 100,
          pointerEvents: "none",
        }}
      />

      {/* Subtle background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.18,
          backgroundImage: `radial-gradient(${BRAND.pattern} 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
          pointerEvents: "none",
        }}
      />

      <Heading opacity={headingOpacity} />

      <UploadScene
        opacity={uploadOpacity}
        localSeconds={localSeconds}
        frame={localFrame}
      />

      <ViewersCounterScene
        opacity={counterOpacity}
        localSeconds={localSeconds}
        frame={localFrame}
      />

      <WorldScene
        opacity={worldOpacity}
        localSeconds={localSeconds}
        frame={localFrame}
      />

      <BigQuestionScene
        opacity={questionOpacity}
        localSeconds={localSeconds}
      />

      <RevealScene
        opacity={revealOpacity}
        localSeconds={localSeconds}
      />

      <JourneyScene
        opacity={journeyOpacity}
        localSeconds={localSeconds}
      />

    </div>
  );
};