import { SceneGraph } from "./SceneGraph";
import { CHAPTERS } from "./timings";
import type { SceneSpec } from "./sceneTypes";


export const scene: SceneSpec = {
        eyebrow: "Adaptive Bitrate Streaming",
        headline: "الجودة تتبع حالة الاتصال",
        nodes: [
            { title: "سرعة الإنترنت", detail: "تتغير أثناء المشاهدة", x: 1000, y: 318, tag: "NETWORK", keywords: ["الإنترنت", "الاتصال", "سرعته", "اتصال"] },
            { title: "مشغل الفيديو", detail: "يختار المستوى المناسب", x: 680, y: 318, tag: "PLAYER", keywords: ["Adaptive", "المشغل", "يختار", "مستوى جودة", "يتغير"] },
            { title: "أجزاء بجودة عالية", detail: "اتصال سريع · 1080p", x: 350, y: 214, tag: "HIGH", keywords: ["أجزاء صغيرة", "نسخ", "جودة أعلى", "سريع", "1080"] },
            { title: "أجزاء بجودة أقل", detail: "اتصال أبطأ · 360p", x: 350, y: 422, tag: "LOW", keywords: ["جودة أقل", "السرعة قلت", "360p", "تقل"] },
            { title: "تشغيل مستمر", detail: "تقليل الانتظار والتقطيع", x: 60, y: 318, tag: "PLAY", keywords: ["تقطيع", "استمرار", "يكمل", "انتظار"] },
        ],
        links: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4]],
    };

export const Chapter04: React.FC = () => (
    <SceneGraph scene={scene} start={CHAPTERS[3].start} end={CHAPTERS[3].end} />
);
