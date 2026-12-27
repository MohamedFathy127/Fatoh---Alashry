# خريطة المستودع — إيه ده ولإيه

**Orientation (English):** a map of the repo by purpose, one line per significant file and folder: what it is for, and when to read it. Read the row you need, not the whole repo.

## من فوق

| المسار | إيه ده | امتى تقراه |
|---|---|---|
| `AGENTS.md` | دستور الوكلاء: الوضع الافتراضي، الأسئلة المسموح بها، القواعد اللي ما تتغيرش | أول ملف في أي جولة، قبل أي كود |
| `README.md` | نظرة عامة: الهوية، خريطة المجلدات، أوامر المشروع، أدوار ملفات الفيديو | بعد `AGENTS.md`، وقبل إنشاء فيديو جديد |
| `STYLE.md` | الهوية البصرية بالأرقام: الألوان، الخطوط، المسرح، النطاقات، الكارت، الحركة، RTL | قبل ما ترسم أي مشهد |
| `LAYOUT.md` | إحداثيات المسرح والنطاقات المحجوزة (العنوان، المحتوى، الـcaption) وقاعدة `y + h ≤ 560` | قبل ما تحط أي عنصر في مساحة |
| `DEFINITION_OF_DONE.md` | قائمة القبول: كل بند إما pass أو fail، وبعضها ليه أمر فحص | قبل أي تسليم، بند بند |
| `docs/VOICE.md` | عقد الصوت: Charon فقط، اسم الملف، سلم البديل، قياس المدة | قبل توليد الصوت أو استلامه |
| `docs/SCRIPT_TO_TIMING.md` | من السكريبت للـbeats للتوقيتات: حدود الـbeats، الساعتان، جدول التحويل | قبل كتابة `script.ts` و`timings.ts` |
| `docs/HOW_A_VIDEO_GETS_MADE.md` | الترتيب الكامل من السكريبت للتسليم، ومخرَج كل خطوة وملفها | أول ما تبدأ فيديو جديد |
| `docs/REPO_MAP.md` | الملف ده: خريطة المستودع بالغرض | لما تلاقي ملف ومش عارف تقراه ولا لأ |
| `.agents/skills/explainer-shorts/SKILL.md` | سبيك الريل والشورتس بس (9:16): السينك على الصوت، الستوري بورد، الهوية، الحركة، وقواعد الحركة المقاسة من ريل مرجعي (§5b) | أي ريل أو شورت، وقبل أي كود. مش للفيديوهات الطويلة |
| `VIDEO_PRODUCTION_WORKFLOW.md` و`VIDEO_BRIEF_TEMPLATE.md` | وضع المراجعة المُشرف عليها (storyboard قبل التنفيذ) | فقط لو المالك طلب مراجعة قبل التنفيذ |
| `remotion.config.ts` | إعدادات الإخراج الافتراضية: H.264، CRF 18، yuv420p، AAC 320k، premount | قبل أي render، أو لما تغيّر جودة الإخراج |
| `package.json` | الاعتماديات والأوامر: `dev`، `lint`، `render`، `still`، `build` | قبل تشغيل أي أمر |
| `eslint.config.mjs` و`.prettierrc` و`tsconfig.json` | قواعد اللينت والتنسيق والـTypeScript (strict) | لما اللينت يشتكي |
| `.agents/skills/` و`skills-lock.json` | مراجع Remotion المساعدة وقفل نسخها | لما تحتاج مرجع تقني لـRemotion |

## الهوية المشتركة — `src/brand`

| المسار | إيه ده | امتى تقراه |
|---|---|---|
| `src/brand/tokens.ts` | المصدر الوحيد للألوان والخطوط ومقاس المسرح | أي مشهد بيحتاج لون أو خط |
| `src/brand/Stage.tsx` | الخلفية والشبكة و`scale: 1.5` وتحميل Cairo وIBM Plex Mono | قبل ما تفهم ليه الأرقام 1280×720 |
| `src/brand/Caption.tsx` | الكابشن: نص عادي من غير صندوق، مثبت على `top: 604`، وبدخول 8 إطارات (المواصفة في `STYLE.md`) | قبل أي شغل على الكابشن |
| `src/brand/BrandedVideo.tsx` | التركيب: `Stage` + شريط العنوان + `Caption` | أول ما تبني `Video.tsx` |
| `src/brand/MessageBubble.tsx` | فقاعة رسالة جاهزة | لو المشهد محتاج فقاعة نص |
| `src/brand/scene/Motion.tsx` | مساعدات الحركة: `prog`، `progOut`، `loopPhase`، `easeOutCubic`، `MotionLayer`، `enterStyle`، `FlowPath`، `breathe` | أول ما تحرّك أي عنصر |
| `src/brand/scene/Shared.tsx` | عناصر المشهد المشتركة: `SceneCard`، `SceneLabel`، `SceneArrow`، `sceneProgress`، `VideoGlyph`، `CountryCard` | قبل ما ترسم كارت أو ليبل أو سهم |

## الفيديوهات — `src/videos`

| المسار | إيه ده | امتى تقراه |
|---|---|---|
| `src/videos/video-03/` | **المثال المرجعي الحالي:** أصغر فيديو كامل (18.4 ثانية، 5 beats، 5 مشاهد) على مستوى الجودة المطلوب | أول حاجة تفتحها في أي فيديو جديد |
| `src/videos/video-03/script.ts` | عنوان الفيديو والـbeats (نص الـcaption مربوط بمعرّف المشهد) | قبل كتابة سكريبت جديد |
| `src/videos/video-03/timings.ts` | `FPS`، مدة الصوت، عدد الإطارات، وحدود المشاهد على ساعة الصوت | قبل أي رقم زمني |
| `src/videos/video-03/Video.tsx` | `<Audio>` + `BrandedVideo` + `ScenePlaylist`، واختيار الـcaption النشط | قبل بناء تركيب فيديو |
| `src/videos/video-03/ScenePlaylist.tsx` | ترتيب المشاهد و`sceneOpacity` (crossfade 0.28) | قبل ترتيب مشاهدك |
| `src/videos/video-03/layout.ts` | إحداثيات المشاهد بأسماء، من غير ألوان ولا خطوط | قبل رسم أي مشهد |
| `src/videos/video-03/parts.tsx` | قطع مشهدية مشتركة بين مشاهد الفيديو: `QualityBox`، `SignalBars`، `SegmentStrip` واللوحات | لما مشهدين يحتاجوا نفس القطعة |
| `src/videos/video-03/scenes/*.tsx` | الخمس مشاهد، كل واحد فكرة واحدة | كمثال على التنفيذ |
| `src/videos/video-03/reference/` | الفيديو المُنتَج (mp4) وثلاث لقطات منه — الكود بيعمل التصميم ده بالظبط | للمقارنة البصرية عند إعادة بناء تصميم |
| `src/videos/video-02/` | **مكتبة الأنماط:** 8 فصول و38 مشهداً على مستوى الجودة، بأنواع بصرية كتير | بعد video-03، لما تحتاج نوع مشهد معيّن |
| `src/videos/video-02/script.ts` و`timings.ts` | الـbeats على ساعة الصوت، والفصول وخرائط المشاهد وجدول الـanchors على ساعة المصدر | كمثال على فيديو طويل بصوت أطول من الخط الزمني المرسوم |
| `src/videos/video-02/ChapterNN/*Scene.tsx` | مشاهد video-02: كارت مركزي ومسارات، خط معالجة، أصل بيتفرّع، تحوّل حالة، كشف | كأنماط جاهزة للنوع اللي تحتاجه |
| `src/videos/video-02/ChapterPlaylist.tsx` و`ChapterNN.tsx` | ترتيب الفصول وحساب شفافية كل مشهد جوّه الفصل | لما فيديوك يبقى طويل ويحتاج فصول |

**تنبيه:** تقسيم `video-02` لفصول (Chapter01…Chapter08) هو تنظيم **الفيديو ده** للسكريبت بتاعه، مش قالب. عدد الفصول والمشاهد بيتبع السكريبت الجديد، وممكن يكون فيديو من غير فصول خالص زي `video-03`.

## الأصول والتسجيل

| المسار | إيه ده | امتى تقراه |
|---|---|---|
| `public/` | الأصول الثابتة: صوت كل فيديو (`public/video-XX/voice.mp3`) وأي صور | قبل ما تكتب مسار صوت في `Video.tsx` |
| `src/Root.tsx` | تسجيل الـcompositions الموجودة بمعرّفاتها ودقتها | قبل إضافة فيديو جديد |
| `src/index.ts` | نقطة الدخول: `registerRoot` | نادراً |
| `out/` | مخرَج الـrender (مستثنى من Git) | بعد الـrender، مش قبل |

## قاعدة القراءة

مش كل صف هنا محتاج تقراه في كل جولة. اقرأ: `AGENTS.md`، `docs/HOW_A_VIDEO_GETS_MADE.md`، `STYLE.md`، `LAYOUT.md`، `DEFINITION_OF_DONE.md`، وبعدها الملف اللي بتحتاجه من الجدول. الأمثلة (`video-03` و`video-02`) مصادر **للتركيب والبنية فقط**: كل لون وخط ومسافة وقاعدة caption بتيجي من `src/brand`، مش منسوخة من مثال.
