export const FPS = 30;

/** Measured with ffprobe on public/video-03/voice.mp3. */
export const AUDIO_DURATION_SECONDS = 18.4;
export const DURATION_IN_FRAMES = Math.ceil(AUDIO_DURATION_SECONDS * FPS);

/**
 * One clock for the whole video.
 *
 * The narration was recorded first, so the scenes and the beats are both read
 * straight from the audio file's seconds; there is no second "source" timeline
 * to warp (video-02 needed one because its scenes were authored before its
 * voice). Every scene boundary sits inside the silence between two spoken
 * lines, so each scene owns exactly one caption.
 */
export const SCENES = {
  qualityLadder: { start: 0, end: 3.98 },
  networkMeter: { start: 3.98, end: 8.05 },
  weakSignal: { start: 8.05, end: 12.25 },
  strongSignal: { start: 12.25, end: 15.75 },
  adaptiveBitrate: { start: 15.75, end: 18.4 },
} as const;

export type SceneId = keyof typeof SCENES;

/** Playback order. The scenes are a sequence, not chapters: five beats, five scenes. */
export const SCENE_ORDER: SceneId[] = [
  "qualityLadder",
  "networkMeter",
  "weakSignal",
  "strongSignal",
  "adaptiveBitrate",
];

export const sceneRange = (id: SceneId) => SCENES[id];
