import { SceneGraph } from "./SceneGraph";
import { CHAPTERS } from "./timings";
import type { SceneSpec } from "./sceneTypes";


export const scene: SceneSpec = {
        eyebrow: "بعد الرفع يبدأ تجهيز النسخ",
        headline: "ملف واحد.. اختيارات تشغيل مختلفة",
        nodes: [
            { title: "الفيديو الأصلي", detail: "10 دقائق · 4K", x: 1000, y: 318, tag: "SOURCE", keywords: ["4K", "صانع محتوى", "رفعت", "الملف الكبير", "نفس الملف"] },
            { title: "Video Processing", detail: "تحويل وتجهيز المحتوى", x: 680, y: 318, tag: "ENCODE", keywords: ["Processing", "يجهز", "يتجهز", "تجهيز", "تحويل"] },
            { title: "جودات متعددة", detail: "360p · 720p · 1080p · 4K", x: 340, y: 214, tag: "QUALITY", keywords: ["جودة", "جودات", "360p", "720p", "1080", "أجهزة", "مشاهدة"] },
            { title: "Video Codec", detail: "H.264 · VP9 · AV1", x: 340, y: 422, tag: "CODEC", keywords: ["Codec", "الكوديك", "H.264", "VP9", "AV1", "بيضغط", "شنطة"] },
            { title: "ملفات أصغر", detail: "نقل وتشغيل بكفاءة", x: 60, y: 318, tag: "READY", keywords: ["مساحة أقل", "بيانات", "كفاءة", "ينقل"] },
        ],
        links: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4]],
    };

export const Chapter02: React.FC = () => (
    <SceneGraph scene={scene} start={CHAPTERS[1].start} end={CHAPTERS[1].end} />
);
