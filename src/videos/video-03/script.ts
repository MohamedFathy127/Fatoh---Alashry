import type { SceneId } from "./timings";

/**
 * The spoken lines, one per scene.
 *
 * Each beat names its scene instead of repeating start/end: the scene range in
 * timings.ts is the single source of those numbers, so a caption can never
 * drift away from the picture it belongs to. Captions are the narration text.
 *
 * Captions stay in the video: they are burned into the picture, never removed
 * and never exported as an external SRT (STYLE.md, «الكابشن — المواصفة الكاملة»).
 */
export const SCRIPT = {
  title: "إزاي يوتيوب بيختار جودة الفيديو؟",
  beats: [
    {
      scene: "qualityLadder",
      caption: "الفيديو بتاعك بيتخزن على يوتيوب بأكتر من جودة واحدة.",
    },
    {
      scene: "networkMeter",
      caption: "عشان كده يوتيوب بيختار الجودة على حسب سرعة النت عندك.",
    },
    {
      scene: "weakSignal",
      caption: "نت ضعيف؟ ينزل الجودة بدل ما الفيديو يقف.",
    },
    {
      scene: "strongSignal",
      caption: "نت سريع؟ يشغّل أعلى جودة على طول.",
    },
    {
      scene: "adaptiveBitrate",
      caption: "واسمه adaptive bitrate.",
    },
  ],
} as const satisfies {
  title: string;
  beats: readonly { scene: SceneId; caption: string }[];
};

export type Beat = (typeof SCRIPT.beats)[number];
