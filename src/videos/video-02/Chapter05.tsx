import { SceneGraph } from "./SceneGraph";
import { CHAPTERS } from "./timings";
import type { SceneSpec } from "./sceneTypes";


export const scene: SceneSpec = {
        eyebrow: "Load Balancing",
        headline: "الطلبات لا تتكدس على خادم واحد",
        nodes: [
            { title: "طلبات المشاهدة", detail: "تدفق مستمر", x: 1000, y: 318, tag: "REQUESTS", keywords: ["طلبات", "الزباين", "كشير", "كاشير"] },
            { title: "توزيع الحمل", detail: "حسب السعة والحالة", x: 700, y: 318, tag: "ROUTING", keywords: ["Load Balancing", "توزيع", "الشغل", "يوزع", "السعة"] },
            { title: "خادم A", detail: "يخدم جزءًا من الطلبات", x: 380, y: 214, tag: "ACTIVE", keywords: ["سيرفر", "خادم", "مورد", "الحالة"] },
            { title: "خادم B", detail: "يخدم جزءًا من الطلبات", x: 380, y: 422, tag: "ACTIVE", keywords: ["موارد مختلفة", "مجموعة سيرفرات", "السيرفرات"] },
            { title: "خادم C", detail: "سعة متاحة", x: 60, y: 318, tag: "READY", keywords: ["باقي", "فاضية", "سعة متاحة", "نقطة واحدة"] },
        ],
        links: [[0, 1], [1, 2], [1, 3], [1, 4]],
    };

export const Chapter05: React.FC = () => (
    <SceneGraph scene={scene} start={CHAPTERS[4].start} end={CHAPTERS[4].end} />
);
