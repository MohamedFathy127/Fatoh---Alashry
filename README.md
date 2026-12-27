# فيديوهات Vedok

**Orientation (English):** This repo renders the "Vedok" explainer videos with Remotion. An AI agent's hand-off here is a script, and its output is a finished MP4. The default mode is autonomous production (see `AGENTS.md`): the agent analyses the script, generates the narration with the voice Charon, decides every scene and every motion, and renders the video without asking anything. The videos already here are the minimum quality bar, not the ceiling.

## ابدأ من هنا

1. `AGENTS.md` — القواعد الإلزامية، والوضع الافتراضي: إنتاج مستقل من سكريبت فقط.
2. `docs/SCRIPT_TO_TIMING.md` — من السكريبت إلى الـbeats ثم التوقيتات والمشاهد، وساعتا الزمن.
3. `docs/VOICE.md` — عقد الصوت: Charon فقط، اسم الملف، وسلم البديل.
4. `LAYOUT.md` — إحداثيات المسرح والنطاقات المحجوزة (العنوان، المحتوى، الـcaption).
5. `DEFINITION_OF_DONE.md` — قائمة القبول قبل أي تسليم.
6. `VIDEO_PRODUCTION_WORKFLOW.md` و`VIDEO_BRIEF_TEMPLATE.md` — للوضع المُشرف فقط، أي عندما يطلب المالك مراجعة قبل التنفيذ.

### أنهي ملف تقرأ؟ — على حسب نوع الفيديو

| نوع الفيديو | اقرأ إيه |
|---|---|
| ريل / شورت (9:16) | `.agents/skills/explainer-shorts/SKILL.md` بس — السبيك كامل + قواعد الحركة المقاسة من الريل المرجعي (§5b). الملف ده مستقل، ومش بياخد من `STYLE.md` ولا من قواعد الفيديو الطويل. |
| فيديو طويل (16:9) | `AGENTS.md` ثم `STYLE.md` ومشاهد `src/videos/video-02/` — زي ما هو. متاخدش أي قاعدة من مهارة الريل. |

## الهوية الرسمية

الهوية الداكنة في `src/brand/tokens.ts` هي المرجع:
- Background `#0E0E11` · Surface `#18181D` · Border `#2E2E37`
- Text `#E8E4DC` · Muted `#9A958C` · Accent `#E5242F`
- Arabic: Cairo · Technical/code: IBM Plex Mono
- مسرح التأليف 1280×720 ويُعرض بـ`scale: 1.5` داخل إعدادات العرض الحالية 1920×1080.

لا تغيّر tokens أو مكونات `src/brand` لتناسب فيديو منفردًا. طوّر المشهد داخل مجلد الفيديو المستهدف.

## خريطة المشروع

- `src/brand/`: الألوان والخطوط والمسرح والـcaption والعناصر المشتركة.
- `src/videos/video-XX/`: ملفات كل فيديو ومشاهده وبياناته.
- `src/Root.tsx`: تسجيل الـcompositions الموجودة.
- `public/`: الصوت والصور والأصول الثابتة.
- `docs/`: مراجع الإنتاج (التوقيتات والصوت).

راجع البنية الفعلية قبل التعديل؛ لا تفترض أن كل فيديو له نفس أسماء الملفات أو نفس التقسيم.

## ملفات الفيديو الجديد

هذه هي الأدوار التي يحتاجها أي فيديو جديد. الأدوار ثابتة، والتقسيم ليس كذلك: عدد الفصول والمشاهد يتبع السكريبت نفسه (انظر قاعدة البنية في `AGENTS.md`).

| الملف | الدور |
|---|---|
| `src/videos/video-XX/script.ts` | عنوان الفيديو وbeats الـcaption بتوقيتاتها على ساعة الصوت |
| `src/videos/video-XX/timings.ts` | `FPS`، `AUDIO_DURATION_SECONDS`، `DURATION_IN_FRAMES`، جدول التحويل الزمني، `CHAPTERS`، وحدود مشاهد كل فصل |
| `src/videos/video-XX/Video.tsx` | تركيب الفيديو: `<Audio>` لملف الصوت + `BrandedVideo` + `ChapterPlaylist` |
| `src/videos/video-XX/ChapterPlaylist.tsx` | ترتيب الفصول |
| `src/videos/video-XX/ChapterNN.tsx` | الفصل: يحسب شفافية كل مشهد من `timings.ts` ويركّب مشاهده |
| `src/videos/video-XX/ChapterNN/<Scene>Scene.tsx` | مشهد واحد، فكرة بصرية واحدة |
| `public/voice-XX.mp3` | التعليق الصوتي بصوت Charon |
| `src/Root.tsx` | تسجيل composition جديد بـ`id` مستقل ودقة 1920×1080 |

`video-02` هو المرجع الكامل في النمط: 8 فصول، 38 مشهدًا، 171 beat، ومدة صوت 594.552 ثانية على 30fps. هذه أرقامه هو، لا قالبًا لفيديو جديد.

## أوامر المشروع

```console
npm run dev      # Remotion Studio
npm run lint     # eslint src && tsc
npm run render   # mp4 نهائي إلى out/
npm run still    # صورة واحدة من إطار محدد
npm run build    # bundle
```

### الإخراج (render)

إعدادات الفيديو والصوت مضبوطة في `remotion.config.ts`، فأي render عادي يخرج صحيحًا بلا أعلام إضافية:
H.264 · CRF 18 · `yuv420p` · AAC 320k.

```console
npm run render
# أو لأي composition بمعرّف آخر:
npx remotion render <CompositionId> out/video-<XX>-<slug>.mp4
```

**اتفاقية التسمية:** `out/video-<رقم الفيديو>-<slug>.mp4`، مثل `out/video-02-youtube-infrastructure.mp4`. مجلد `out/` مستثنى من Git.

## إنتاج فيديو

- الافتراضي: اقرأ السكريبت، نفّذ، وسلّم فيديو نهائيًا. لا تسأل عن الحركة أو التصميم.
- الفيديوهات الحالية هي الحد الأدنى للجودة، لا السقف.
- ضع النصوص في `script.ts` والتوقيتات في `timings.ts` وفق نمط الفيديو الحالي، واكتب `script.ts` أولًا.
- الصوت بصوت Charon دائمًا، وباسم ملف صريح داخل `public/`. انظر `docs/VOICE.md`.
- كل timestamps مبنية على الصوت الفعلي؛ لا تخترعها من طول الجملة أو سرعة القراءة.
- اجعل كل مشهد مستقلًا قدر الإمكان، وأعد استخدام مكونات `src/brand`.
- اجعل الحركة مرتبطة بمعنى الجملة، مع فكرة واحدة واضحة وتغيير بصري هادف كل 3–5 ثوانٍ عندما يسمح التوقيت.
- قبل التسليم: مرّ على `DEFINITION_OF_DONE.md` بندًا بندًا، ولا تدّع اختبارًا لم تشغّله.
