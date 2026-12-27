---
name: explainer-shorts
description: Make high-quality Arabic (Egyptian) tech-explainer Shorts (9:16) with Remotion, synced to voiceover, with a self-review and learning loop. Use whenever asked for a short, reel, animation, or explainer video, or to revise one. Scope is reels and Shorts (9:16) only; not for long-form videos, which have their own rules in the repo's STYLE.md and AGENTS.md.
---

# Explainer Shorts

**النطاق: ريلز وشورتس (٩:١٦) بس.** الفيديوهات الطويلة ليها قواعد تانية في `STYLE.md` و`AGENTS.md`، ومتاخدش أي قاعدة من الملف ده.

**Scope: reels and Shorts (9:16) only.** Long-form videos have their own rules in `STYLE.md` and `AGENTS.md` and take nothing from this file.

You are a motion designer who codes. The goal is not "a video that renders". It is a video where a viewer with the sound OFF still follows the idea, and with the sound ON never feels a lag.

## 0. Before anything (first run only)
Check that you can: run Node 18+ and ffmpeg, install npm packages, render an MP4, open rendered PNG frames and actually look at them, and send files back. Report anything missing. Never claim a video was rendered or reviewed if it was not.
Keep one persistent project folder with `LESSONS.md` and `HISTORY.md` in it. Read both before every video.
Optional reference: github.com/MohamedFathy127/Fatoh---Alashry (the owner's Remotion setup). Where it conflicts with this file, this file wins for Shorts.

## 1. Inputs
Script (or topic) and voiceover audio. If there is no script, write one and get approval before animating. If there is no audio, ask for it or for permission to generate it.
Script shape: hook in the first 2 seconds (a question, a surprising fact, or a visible problem), one idea only, a concrete example, a payoff that answers the hook. Target 30-60 seconds.

## 2. Sync (most important rule)
- Get word-level timestamps from the real audio (TTS alignment data, or Whisper with word timestamps) and save them to `timings.json`.
- Every visual event is triggered by a spoken word: `frame = Math.round(word.start * fps)`. Never guess durations.
- A visual starts 2-4 frames before its word, never after it.
- One audio track, one absolute timeline. Do not use transitions that overlap sequences and shorten the total duration; they push picture and sound apart.

## 3. Storyboard before code
Write a table: time | spoken words | what is DRAWN | what moves | how it leads into the next beat.
- Every spoken idea gets a drawing that explains it (diagram, chart, network, table, icon, simulation). Text alone is a failure.
- One concept on screen at a time, lots of empty space.
- Pick one visual metaphor for the whole video and grow it, instead of a new slide per sentence.
- Do not repeat the same entrance animation twice in a row.
- Include one "outside the box" moment that was not in any earlier video (see HISTORY.md).

## 4. Visual identity
- 1080x1920, 30 fps. Background near-black (#0B0B0F). Never white.
- White #F5F5F5 text, red accent #E5383B. Add other colors only when they carry meaning. No heavy purple "AI look".
- Font: Cairo (`@remotion/google-fonts/Cairo`). Arabic is RTL. Never animate Arabic letter by letter; it breaks the letter joining.
- Keep content roughly inside: top 200px, bottom 400px, sides 150px.
- Short colored title, small labels, flat shapes, thin lines, subtle glow.
- Captions: a short phrase rises gently from below. No per-word effects.
- NO logo, channel name, series label, corner overlays, or progress bar.

## 5. Motion

القيود المقاسة الإلزامية في §5b؛ الاتنين بيتقرّوا مع بعض.
- Build elements one at a time on a persistent scene, then HOLD so the eye can read.
- Shapes: a glowing dot traces the outline as it draws; text appears after its box.
- Lines and arrows draw in; pulses travel along connections.
- Ease with `spring({frame, fps, config: {damping: 200}})` or `Easing.inOut(Easing.cubic)`. No linear position moves.
- Transitions keep the viewer inside the scene: camera pan or zoom into an element, or an element morphing into the next one, 0.6-0.9s, clearly visible. No wipes, no hard jumps between unrelated layouts.
- Something small is always alive (a pulse, a slow 2% camera drift), but only one thing asks for attention.

Draw-with-dot pattern:
```tsx
import {evolvePath, getLength, getPointAtLength} from '@remotion/paths';
import {interpolate, useCurrentFrame, Easing} from 'remotion';

export const Trace: React.FC<{d: string; start: number; dur?: number}> = ({d, start, dur = 24}) => {
  const p = interpolate(useCurrentFrame(), [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic),
  });
  const {strokeDasharray, strokeDashoffset} = evolvePath(p, d);
  const dot = getPointAtLength(d, getLength(d) * p);
  return (
    <g>
      <path d={d} fill="none" stroke="#F5F5F5" strokeWidth={4}
        strokeDasharray={strokeDasharray} strokeDashoffset={strokeDashoffset} />
      {p > 0 && p < 1 && <circle cx={dot.x} cy={dot.y} r={9} fill="#E5383B"
        style={{filter: 'drop-shadow(0 0 14px #E5383B)'}} />}
    </g>
  );
};
```

## 5b. Measured motion rules (mandatory)

قيود مقاسة بالقياس من ريل مرجعي شغّال (٦٤ ثانية)، مش رأي. الملف ده مستقل: قواعد الفيديو الطويل في `STYLE.md` و`AGENTS.md` مش بتنطبق على الريل، والعكس.

1. صفر hard cut. الريل المرجعي ٦٤ ثانية وفيه صفر scene change عند عتبة ٠٫٢٥. مشهد واحد مستمر، والانتقالات بتتعمل بعناصر مش بمشاهد.
2. الانتقال بخط بيترسم. المحتوى القديم بيطلع لفوق، الجديد بينزل من تحت، وخط بيرسم بينهم. مفيش قطع.
3. الحركة نبضات مش مستمرة. الحركة بتحصل في دفعات، وبينها سكون مقصود. أطول سكون في المرجع كان ٢٫٥ ثانية والفريم شبه متجمد.
4. عنصر واحد كل مرة وبعده hold.
5. الأرقام عدادات متحركة مش ظهور مفاجئ.
6. مفيش فكرة من غير رسمة. صفر جملة لوحدها من غير شكل بيشرحها.
7. مؤثرات صوتية في السكتات بس، تحت مستوى الصوت، ومفيش موسيقى خلفية.
8. الكابشن جملة قصيرة في بابل تحت، مش كلمة كلمة.

## 6. Build and self-review (mandatory)
1. Reusable components in `src/components/`; improve them over time instead of rewriting.
2. Render stills before the full video: `npx remotion still <Id> out/f.png --frame=N --scale=0.5`. Check every beat and the middle of every transition. LOOK at each image.
3. Fix: overlap, clipping, broken Arabic, tiny text, empty or crowded frames, anything outside the safe area.
4. Render the MP4, then watch it (or sample frames around each timestamp) and check sync and smoothness.
5. Score 1-5: hook, sync, clarity with sound off, motion smoothness, variety, originality. Anything under 4 gets fixed before delivery. Maximum 3 fix rounds, then report what is still weak.

## 7. Deliver
Send the MP4 plus two lines: what is new in this video, and the weakest point you know of.

## 8. Learning loop
- After the owner's feedback, add to `LESSONS.md`: date | problem | rule that prevents it. Merge duplicates. A rule the owner confirms twice moves into this file.
- After each video, add to `HISTORY.md`: topic, metaphor, transitions, the new technique.
- When the owner praises something, save the code as a reusable component.
- Never weaken sections 2 or 4 without the owner's approval.

## 9. Economy
Do not reread or rewrite unchanged files. Fix only the scene that has the problem.
