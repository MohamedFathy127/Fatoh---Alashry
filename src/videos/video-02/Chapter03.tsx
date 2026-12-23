import { SceneGraph } from "./SceneGraph";
import { CHAPTER_03_PHASES } from "./timings";
import type { SceneSpec } from "./sceneTypes";


export const distributedScene: SceneSpec = {
        eyebrow: "بدل نقطة واحدة.. موارد متعددة",
        headline: "أجزاء من الخدمة تعمل معًا",
        nodes: [
            { title: "مركز بيانات", detail: "معالجة وتخزين", x: 1000, y: 318, tag: "SITE 01", keywords: ["مركز بيانات", "مكتبة واحدة", "مكان واحد", "جهاز واحد"] },
            { title: "مركز بيانات", detail: "موارد مستقلة", x: 710, y: 318, tag: "SITE 02", keywords: ["أجهزة", "مراكز بيانات", "موارد", "تعطل"] },
            { title: "شبكة موزعة", detail: "تبادل الطلبات والبيانات", x: 420, y: 318, tag: "NETWORK", keywords: ["Distributed", "موزعة", "مسافات", "تأخير", "الشبكات"] },
            { title: "المستخدمون", detail: "مناطق واتصالات مختلفة", x: 130, y: 318, tag: "GLOBAL", keywords: ["الناس", "الطلبات", "الزوار", "مستخدم"] },
        ],
        links: [[0, 1], [1, 2], [2, 3], [0, 2], [1, 3]],
    };

export const cdnScene: SceneSpec = {
        eyebrow: "Content Delivery Network",
        headline: "المحتوى الشائع أقرب للمشاهد",
        metric: "GGC · 70–90%",
        nodes: [
            { title: "مركز المحتوى", detail: "المصدر الأساسي", x: 1000, y: 318, tag: "ORIGIN", keywords: ["مركز بيانات بعيد", "المكتبة الرئيسية", "المصدر"] },
            { title: "شبكة مزود الخدمة", detail: "كاش داخل الشبكة", x: 670, y: 318, tag: "GGC", keywords: ["GGC", "جوجل", "مزودي", "مزود الخدمة", "70 و90"] },
            { title: "فيديوهات شائعة", detail: "نسخ مخزنة حسب الطلب", x: 330, y: 214, tag: "CACHE", keywords: ["CDN", "كاش", "مخزنة", "نسخ", "شائعة", "قريب"] },
            { title: "مشاهدون قريبون", detail: "زمن استجابة أقل", x: 330, y: 422, tag: "VIEWERS", keywords: ["المستخدم", "مصر", "الناس", "أقرب", "الأداء", "الطلب"] },
            { title: "فيديو جديد", detail: "قد يأتي من موقع آخر", x: 40, y: 318, tag: "MISS", keywords: ["فيديو جديد", "مش بيتشاف", "مكان تاني", "مش كل فيديو"] },
        ],
        links: [[0, 1], [1, 2], [2, 3], [1, 4]],
    };

export const Chapter03: React.FC = () => (
    <>
        <SceneGraph scene={distributedScene} start={CHAPTER_03_PHASES[0].start} end={CHAPTER_03_PHASES[0].end} />
        <SceneGraph scene={cdnScene} start={CHAPTER_03_PHASES[1].start} end={CHAPTER_03_PHASES[1].end} />
    </>
);
