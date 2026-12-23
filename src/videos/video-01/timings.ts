export const FPS = 30;
export const AUDIO_DURATION_SECONDS = 19.148;
export const DURATION_IN_FRAMES = Math.ceil(AUDIO_DURATION_SECONDS * FPS);

export const TIMINGS = {
    hook: { end: 3.5 },
    sendPress: { start: 0.5, end: 0.75 },
    hookFlight: { start: 0.9, end: 2.3 },
    senderShift: { start: 3.5, duration: 0.55 },
    question: {
        start: 3.5,
        end: 5.5,
        enterDuration: 0.45,
        exitStart: 5.3,
        exitDuration: 0.35,
    },
    server: { start: 5.5 },
    sendToServer: { start: 6.4, duration: 0.75 },
    routing: {
        start: 9.6,
        end: 13.7,
        entranceDuration: 0.4,
        checks: [10.2, 10.7, 11.1],
    },
    recipientDelivery: {
        start: 11.7,
        duration: 0.75,
        friendBounceStart: 12.4,
        friendBounceEnd: 12.9,
    },
    offline: { start: 13.7, strikeStart: 14.05, strikeDuration: 0.45 },
    retry: { start: 15.1, duration: 0.5, end: 16.1 },
    queue: { start: 16 },
    wifiBack: 18.3,
    captions: {
        question: 3.5,
        server: 5.5,
        routing: 9.6,
        offline: 13.7,
    },
} as const;
