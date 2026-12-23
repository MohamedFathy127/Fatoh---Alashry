import { SceneGraph } from "./SceneGraph";
import { CHAPTERS } from "./timings";
import type { SceneSpec } from "./sceneTypes";


export const scene: SceneSpec = {
        eyebrow: "Scalability · Horizontal · Auto-scaling",
        headline: "الموارد تكبر مع الطلب",
        nodes: [
            { title: "الطلب يرتفع", detail: "مشاهدات أكثر", x: 1000, y: 318, tag: "DEMAND", keywords: ["يزيد", "زيادة", "الزيادة", "الزباين", "مشاهدات"] },
            { title: "توسّع تلقائي", detail: "إضافة أو تقليل موارد", x: 700, y: 318, tag: "AUTOSCALE", keywords: ["Auto-scaling", "تلقائياً", "تزيد أو تقل", "الموارد"] },
            { title: "مجموعة خوادم", detail: "الشغل موزع أفقيًا", x: 400, y: 318, tag: "POOL", keywords: ["Scalability", "قابلية التوسع", "Horizontal Scaling", "الأجهزة", "سيرفرات"] },
            { title: "نسخة إضافية", detail: "سعة جديدة", x: 100, y: 214, tag: "NODE +", keywords: ["مطابخ إضافية", "خطوط شغل", "إضافة سيرفرات", "أجهزة إضافية"] },
            { title: "اختبار ومراقبة", detail: "منع اختناق جزء آخر", x: 100, y: 422, tag: "HEALTH", keywords: ["تختبر", "ضغط", "تخنق", "تخطيط", "مراقبة"] },
        ],
        links: [[0, 1], [1, 2], [2, 3], [2, 4]],
    };

export const Chapter07: React.FC = () => (
    <SceneGraph scene={scene} start={CHAPTERS[6].start} end={CHAPTERS[6].end} />
);
