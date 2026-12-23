import { SceneGraph } from "./SceneGraph";
import { CHAPTERS } from "./timings";
import type { SceneSpec } from "./sceneTypes";


export const scene: SceneSpec = {
        eyebrow: "Redundancy · Failover · SRE",
        headline: "تعطل جزء لا يعني توقف الكل",
        nodes: [
            { title: "المورد الأساسي", detail: "مراقبة مستمرة", x: 1000, y: 318, tag: "PRIMARY", keywords: ["أساسي", "مورد", "تعطل", "عطل"] },
            { title: "اكتشاف المشكلة", detail: "صحة وأداء الخدمة", x: 700, y: 318, tag: "MONITOR", keywords: ["مراقبة", "اكتشاف", "أداء", "SRE", "اختبار"] },
            { title: "نسخة بديلة", detail: "جاهزة لتولي العمل", x: 380, y: 214, tag: "REPLICA", keywords: ["Redundancy", "مكررة", "بديلة", "تكرار"] },
            { title: "تحويل المسار", detail: "Failover عند الحاجة", x: 380, y: 422, tag: "FAILOVER", keywords: ["Failover", "الانتقال", "يتغير", "مسار"] },
            { title: "استمرار الخدمة", detail: "قد تتأثر الجودة مؤقتًا", x: 60, y: 318, tag: "DEGRADE", keywords: ["Graceful", "ينهار", "بطء", "تأخير", "خطأ", "الجودة"] },
        ],
        links: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4]],
    };

export const Chapter06: React.FC = () => (
    <SceneGraph scene={scene} start={CHAPTERS[5].start} end={CHAPTERS[5].end} />
);
