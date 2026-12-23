import {
    Audio,
    Easing,
    interpolate,
    spring,
    staticFile,
    useCurrentFrame,
} from "remotion";
import { Arrow, BlockedCross } from "../../brand/Arrow";
import { BrandedVideo } from "../../brand/BrandedVideo";
import { MessageBubble } from "../../brand/MessageBubble";
import { Phone, Server } from "../../brand/NetworkNodes";
import { BRAND } from "../../brand/tokens";
import { FPS, TIMINGS } from "./timings";
import { SCRIPT } from "./script";

const progress = (frame: number, startSeconds: number, durationSeconds = 0.5) =>
    interpolate(
        frame,
        [startSeconds * FPS, (startSeconds + durationSeconds) * FPS],
        [0, 1],
        {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
        },
    );

export const TestVideo: React.FC = () => {
    const frame = useCurrentFrame();
    const seconds = frame / FPS;
    const inHook = seconds < TIMINGS.hook.end;
    const inQuestion =
        seconds >= TIMINGS.question.start && seconds < TIMINGS.question.end;
    const serverActive = seconds >= TIMINGS.server.start;
    const inRouting =
        seconds >= TIMINGS.routing.start && seconds < TIMINGS.routing.end;
    const isOffline = seconds >= TIMINGS.offline.start;
    const wifiBack = seconds >= TIMINGS.wifiBack;

    const slideOut = progress(
        frame,
        TIMINGS.senderShift.start,
        TIMINGS.senderShift.duration,
    );
    const senderX = interpolate(slideOut, [0, 1], [860, 1020]);
    const friendX = interpolate(slideOut, [0, 1], [210, 60]);

    const sendPress =
        seconds >= TIMINGS.sendPress.start && seconds < TIMINGS.sendPress.end
            ? 0.88
            : 1;
    const arcProgress = progress(
        frame,
        TIMINGS.hookFlight.start,
        TIMINGS.hookFlight.end - TIMINGS.hookFlight.start,
    );
    const arcX = interpolate(arcProgress, [0, 1], [930, 320]);
    const arcY = 390 - Math.sin(arcProgress * Math.PI) * 145;
    const hookDelivered = seconds >= TIMINGS.hookFlight.end;

    const questionIn = progress(
        frame,
        TIMINGS.question.start,
        TIMINGS.question.enterDuration,
    );
    const questionOut = progress(
        frame,
        TIMINGS.question.exitStart,
        TIMINGS.question.exitDuration,
    );
    const questionPulse = 1 + Math.sin(frame * 0.16) * 0.06;

    const serverEntrance = spring({
        frame: Math.max(0, frame - TIMINGS.server.start * FPS),
        fps: FPS,
        config: { damping: 16, stiffness: 120 },
    });
    const serverToMessage = progress(
        frame,
        TIMINGS.sendToServer.start,
        TIMINGS.sendToServer.duration,
    );
    const routeEntrance = progress(
        frame,
        TIMINGS.routing.start,
        TIMINGS.routing.entranceDuration,
    );
    const deliveryProgress = progress(
        frame,
        TIMINGS.recipientDelivery.start,
        TIMINGS.recipientDelivery.duration,
    );
    const friendBounce =
        seconds >= TIMINGS.recipientDelivery.friendBounceStart &&
        seconds < TIMINGS.recipientDelivery.friendBounceEnd
            ? 1 +
              Math.sin(
                  (seconds - TIMINGS.recipientDelivery.friendBounceStart) *
                      Math.PI *
                      2,
              ) *
                  0.06
            : 1;
    const strikeProgress = progress(
        frame,
        TIMINGS.offline.strikeStart,
        TIMINGS.offline.strikeDuration,
    );
    const retryProgress = interpolate(
        frame,
        [
            TIMINGS.retry.start * FPS,
            (TIMINGS.retry.start + TIMINGS.retry.duration) * FPS,
            TIMINGS.retry.end * FPS,
        ],
        [0, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    const queueEntrance = spring({
        frame: Math.max(0, frame - TIMINGS.queue.start * FPS),
        fps: FPS,
        config: { damping: 16, stiffness: 120 },
    });

    let caption: string = SCRIPT.captions.opening;
    if (seconds >= TIMINGS.captions.question) {
        caption = SCRIPT.captions.question;
    }
    if (seconds >= TIMINGS.captions.server) {
        caption = SCRIPT.captions.server;
    }
    if (seconds >= TIMINGS.captions.routing) {
        caption = SCRIPT.captions.routing;
    }
    if (seconds >= TIMINGS.captions.offline) {
        caption = SCRIPT.captions.offline;
    }

    const recipientMessageOpacity =
        (hookDelivered && inHook) ||
        seconds >= TIMINGS.recipientDelivery.friendBounceStart
            ? 1
            : 0.15;
    const offlineNow = isOffline && !wifiBack;
    const showServerMessage =
        seconds >= TIMINGS.sendToServer.start &&
        seconds < TIMINGS.sendToServer.start + TIMINGS.sendToServer.duration;
    const showDeliveryMessage =
        seconds >= TIMINGS.recipientDelivery.start &&
        seconds <
            TIMINGS.recipientDelivery.start +
                TIMINGS.recipientDelivery.duration +
                0.05;
    const showRetryMessage =
        seconds >= TIMINGS.retry.start && seconds < TIMINGS.retry.end;
    const message = SCRIPT.message;

    return (
        <>
            <Audio src={staticFile("voice.mp3")} />
            <BrandedVideo title={SCRIPT.title} caption={caption}>
                <Arrow
                    path="M930,360 Q625,180 320,360"
                    length={680}
                    progress={arcProgress}
                    opacity={inHook ? 1 : 0}
                />
                {serverActive ? (
                    <Arrow
                        path="M1016,370 L772,370"
                        length={260}
                        progress={serverToMessage}
                    />
                ) : null}
                {seconds >= TIMINGS.recipientDelivery.start ? (
                    <Arrow
                        path="M508,370 L276,370"
                        length={250}
                        progress={deliveryProgress}
                        color={offlineNow ? BRAND.accent : BRAND.success}
                        dashed={offlineNow}
                    />
                ) : null}
                {isOffline ? (
                    <BlockedCross opacity={strikeProgress} />
                ) : null}

                <Phone
                    label={SCRIPT.senderLabel}
                    role="sender"
                    messageText={SCRIPT.message}
                    sendText={SCRIPT.sendButton}
                    onlineText={SCRIPT.onlineStatus}
                    offlineText={SCRIPT.offlineStatus}
                    x={senderX}
                    y={210}
                    sendScale={sendPress}
                />
                <Phone
                    label={SCRIPT.recipientLabel}
                    role="recipient"
                    messageText={SCRIPT.message}
                    sendText={SCRIPT.sendButton}
                    onlineText={SCRIPT.onlineStatus}
                    offlineText={SCRIPT.offlineStatus}
                    x={friendX}
                    y={210}
                    offline={offlineNow}
                    messageOpacity={recipientMessageOpacity}
                    scale={friendBounce}
                />
                <Server
                    visible={serverActive}
                    entrance={serverEntrance}
                    offline={isOffline}
                    queueOpacity={queueEntrance}
                    spinDegrees={(frame * 6) % 360}
                    label={SCRIPT.serverLabel}
                    queueText={SCRIPT.queueMessage}
                />

                {inQuestion ? (
                    <div
                        style={{
                            position: "absolute",
                            left: 310,
                            right: 310,
                            top: 290,
                            opacity: questionIn * (1 - questionOut),
                            textAlign: "center",
                            zIndex: 5,
                            color: BRAND.text,
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                fontSize: 16,
                                color: BRAND.muted,
                                direction: "ltr",
                                fontFamily: BRAND.fontMono,
                                marginBottom: 14,
                            }}
                        >
                            <span>0.0s</span>
                            <span>1.0s</span>
                        </div>
                        <div
                            style={{
                                height: 4,
                                backgroundColor: BRAND.border,
                                borderRadius: 4,
                                position: "relative",
                            }}
                        >
                            <div
                                style={{
                                    position: "absolute",
                                    left: "50%",
                                    top: -48,
                                    translate: "-50% 0",
                                    scale: questionPulse,
                                    width: 96,
                                    height: 96,
                                    borderRadius: 24,
                                    backgroundColor: BRAND.surface,
                                    border: `2px solid ${BRAND.accent}`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 52,
                                    fontWeight: 800,
                                }}
                            >
                                ?
                            </div>
                        </div>
                    </div>
                ) : null}

                {inRouting ? (
                    <div
                        style={{
                            position: "absolute",
                            left: 440,
                            right: 440,
                            top: 120,
                            display: "flex",
                            justifyContent: "center",
                            gap: 12,
                            opacity: routeEntrance,
                            zIndex: 5,
                        }}
                    >
                        {SCRIPT.routingCandidates.map((name, index) => {
                            const checked =
                                seconds >= TIMINGS.routing.checks[index];
                            const target = index === 2;
                            const color = checked
                                ? target
                                    ? BRAND.success
                                    : BRAND.accent
                                : BRAND.border;

                            return (
                                <div
                                    key={name}
                                    style={{
                                        padding: "8px 18px",
                                        borderRadius: 999,
                                        backgroundColor: BRAND.surface,
                                        border: `1.5px solid ${color}`,
                                        fontSize: 16,
                                        fontWeight: 700,
                                        opacity: checked && !target ? 0.35 : 1,
                                        textDecoration:
                                            checked && !target
                                                ? "line-through"
                                                : "none",
                                    }}
                                >
                                    {name}{" "}
                                    {checked ? (target ? "✓" : "✗") : ""}
                                </div>
                            );
                        })}
                    </div>
                ) : null}

                {inHook && arcProgress > 0 && arcProgress < 1 ? (
                    <MessageBubble x={arcX - 55} y={arcY - 22}>
                        {message}
                    </MessageBubble>
                ) : null}
                {showServerMessage ? (
                    <MessageBubble
                        x={interpolate(serverToMessage, [0, 1], [960, 710])}
                        y={348}
                    >
                        {message}
                    </MessageBubble>
                ) : null}
                {showDeliveryMessage ? (
                    <MessageBubble
                        x={interpolate(deliveryProgress, [0, 1], [500, 250])}
                        y={348}
                        color={BRAND.success}
                    >
                        {message}
                    </MessageBubble>
                ) : null}
                {showRetryMessage ? (
                    <MessageBubble
                        x={interpolate(retryProgress, [0, 1], [505, 405])}
                        y={348}
                        color={BRAND.warning}
                    >
                        {message}
                    </MessageBubble>
                ) : null}

            </BrandedVideo>
        </>
    );
};
