import { SceneGraph } from "./SceneGraph";
import { CHAPTERS } from "./timings";
import type { SceneSpec } from "./sceneTypes";


export const scene: SceneSpec = {
        eyebrow: "من الرفع إلى شاشة المشاهد",
        headline: "منظومة كاملة.. لا سيرفر واحد",
        nodes: [
            { title: "رفع", detail: "4K أصلية", x: 38, y: 326, tag: "01", width: 150 },
            { title: "معالجة", detail: "نسخ وجودات", x: 214, y: 326, tag: "02", width: 150 },
            { title: "توزيع", detail: "مراكز متعددة", x: 390, y: 326, tag: "03", width: 150 },
            { title: "كاش قريب", detail: "CDN / GGC", x: 566, y: 326, tag: "04", width: 150 },
            { title: "بث متكيف", detail: "أجزاء وجودة", x: 742, y: 326, tag: "05", width: 150 },
            { title: "اعتمادية", detail: "بدائل ومراقبة", x: 918, y: 326, tag: "06", width: 150 },
            { title: "توسع", detail: "سعة حسب الطلب", x: 1094, y: 326, tag: "07", width: 150 },
        ],
        links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]],
    };

export const Chapter08: React.FC = () => (
    <SceneGraph scene={scene} start={CHAPTERS[7].start} end={CHAPTERS[7].end} />
);
