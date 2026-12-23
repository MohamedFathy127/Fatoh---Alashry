import { interpolate, spring, useCurrentFrame } from "remotion";
import { MessageBubble } from "../../brand/MessageBubble";
import { BRAND } from "../../brand/tokens";
import { SCRIPT } from "./script";
import { FPS, toTimelineSeconds } from "./timings";
import type { SceneSpec } from "./sceneTypes";

export const SceneGraph: React.FC<{
    scene: SceneSpec;
    start: number;
    end: number;
}> = ({ scene, start, end }) => {
    const frame = useCurrentFrame();
    const seconds = frame / FPS;
    const foundBeatIndex = SCRIPT.beats.findIndex(
        (beat) => seconds < toTimelineSeconds(beat.end),
    );
    const activeBeatIndex = foundBeatIndex < 0 ? SCRIPT.beats.length - 1 : foundBeatIndex;
    const activeBeat = SCRIPT.beats[activeBeatIndex];
    const activeCaption = activeBeat.caption;
    const activeBeatStart = activeBeat.start;
    const startFrame = toTimelineSeconds(start) * FPS;
    const endFrame = toTimelineSeconds(end) * FPS;
    const phaseIndex = start;
    const fadeFrames = 14;
    const enter =
        start === 0
            ? 1
            : interpolate(frame, [startFrame, startFrame + fadeFrames], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
            });
    const exit = interpolate(
        frame,
        [endFrame - fadeFrames, endFrame],
        [1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    const opacity = enter * exit;
    const isActive = seconds >= toTimelineSeconds(start) && seconds < toTimelineSeconds(end);
    const keywordMatches = scene.nodes.map((node) =>
        (node.keywords ?? []).reduce(
            (score, keyword) => score + (activeCaption.includes(keyword) ? keyword.length : 0),
            0,
        ),
    );
    const bestKeywordScore = Math.max(...keywordMatches);
    const matchedNodeIndex = bestKeywordScore > 0
        ? keywordMatches.indexOf(bestKeywordScore)
        : -1;
    // Give every narrated line a visual focal point, including lines that do
    // not contain one of the scene's exact keyword spellings.
    const focusedNodeIndex =
        matchedNodeIndex >= 0
            ? matchedNodeIndex
            : activeBeatIndex % scene.nodes.length;
    const focusedNode = scene.nodes[focusedNodeIndex];
    const activeLink = scene.links.find(([from]) => from === focusedNodeIndex)
        ?? scene.links.find(([, to]) => to === focusedNodeIndex);
    const routeFrom = activeLink?.[0] ?? focusedNodeIndex;
    const routeTo = activeLink?.[1] ?? focusedNodeIndex;
    const routeStart = scene.nodes[routeFrom];
    const routeEnd = scene.nodes[routeTo];
    const routeStartX = routeStart.x > routeEnd.x
        ? routeStart.x
        : routeStart.x + (routeStart.width ?? 204);
    const routeEndX = routeStart.x > routeEnd.x
        ? routeEnd.x + (routeEnd.width ?? 204)
        : routeEnd.x;
    const routeStartY = routeStart.y + 58;
    const routeEndY = routeEnd.y + 58;
    const routeMidX = (routeStartX + routeEndX) / 2;
    const packetProgress = interpolate(
        frame,
        [toTimelineSeconds(activeBeatStart + 0.15) * FPS, toTimelineSeconds(activeBeatStart + 1.05) * FPS],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    const packetOpacity = interpolate(
        frame,
        [toTimelineSeconds(activeBeatStart) * FPS, toTimelineSeconds(activeBeatStart + 0.12) * FPS,
            toTimelineSeconds(activeBeatStart + 1.05) * FPS, toTimelineSeconds(activeBeatStart + 1.35) * FPS],
        [0, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    const packetX = (1 - packetProgress) * (1 - packetProgress) * routeStartX
        + 2 * (1 - packetProgress) * packetProgress * routeMidX
        + packetProgress * packetProgress * routeEndX;
    const packetY = (1 - packetProgress) * (1 - packetProgress) * routeStartY
        + 2 * (1 - packetProgress) * packetProgress * ((routeStartY + routeEndY) / 2 - 48)
        + packetProgress * packetProgress * routeEndY;
    const ambientDrift = Math.sin(frame * 0.025 + phaseIndex * 0.01) * 18;
    const sectionEntrance = spring({
        frame: Math.max(0, frame - startFrame),
        fps: FPS,
        config: { damping: 16, stiffness: 120 },
    });

    return (
        <div
            style={{
                position: "absolute",
                inset: 0,
                opacity,
                translate: `0 ${(1 - sectionEntrance) * 18}px`,
                pointerEvents: "none",
            }}
        >
            <div style={{
                position: "absolute",
                left: 360 + ambientDrift,
                top: 320,
                width: 560,
                height: 250,
                borderRadius: "50%",
                background: `radial-gradient(ellipse, ${BRAND.accent}12 0%, ${BRAND.accent}05 45%, transparent 72%)`,
                filter: "blur(18px)",
                transform: `scale(${1 + Math.sin(frame * 0.04) * 0.04})`,
            }} />
            <div
                style={{
                    position: "absolute",
                    top: 94,
                    left: 180,
                    right: 180,
                    textAlign: "center",
                }}
            >
                <div
                    style={{
                        color: BRAND.accent,
                        fontSize: 16,
                        letterSpacing: 0.2,
                        fontWeight: 800,
                        marginBottom: 8,
                    }}
                >
                    {scene.eyebrow}
                </div>
                <div style={{ fontSize: 34, fontWeight: 800, color: BRAND.text }}>
                    {scene.headline}
                </div>
                <div style={{
                    margin: "16px auto 0",
                    width: 86,
                    height: 3,
                    borderRadius: 99,
                    background: `linear-gradient(90deg, transparent, ${BRAND.accent}, transparent)`,
                    opacity: sectionEntrance,
                }} />
            </div>

            {scene.metric ? (
                <div
                    style={{
                        position: "absolute",
                    top: 202,
                        left: 530,
                        padding: "8px 18px",
                        border: `1px solid ${BRAND.border}`,
                        borderRadius: 999,
                        color: BRAND.success,
                        backgroundColor: BRAND.surface,
                        fontFamily: BRAND.fontMono,
                        fontSize: 14,
                        direction: "ltr",
                    }}
                >
                    {scene.metric}
                </div>
            ) : null}

            <svg
                viewBox="0 0 1280 720"
                style={{
                    position: "absolute",
                    inset: 0,
                    width: 1280,
                    height: 720,
                    overflow: "visible",
                }}
            >
                {scene.links.map(([fromIndex, toIndex], linkIndex) => {
                    const from = scene.nodes[fromIndex];
                    const to = scene.nodes[toIndex];
                    const fromWidth = from.width ?? 204;
                    const toWidth = to.width ?? 204;
                    const rightToLeft = from.x > to.x;
                    const x1 = rightToLeft ? from.x : from.x + fromWidth;
                    const x2 = rightToLeft ? to.x + toWidth : to.x;
                    const y1 = from.y + 58;
                    const y2 = to.y + 58;
                    const curve = (x1 + x2) / 2;
                    const isRoute = activeLink === scene.links[linkIndex];
                    const routeDraw = isActive && isRoute
                        ? interpolate(
                            frame,
                            [toTimelineSeconds(activeBeatStart) * FPS,
                                toTimelineSeconds(activeBeatStart + 0.55) * FPS],
                            [0, 1],
                            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                        )
                        : 0;
                    const flowProgress = (frame * 0.009 + linkIndex * 0.23) % 1;
                    const flowProgress2 = (flowProgress + 0.5) % 1;
                    const pointOnRoute = (t: number) => {
                        const oneMinusT = 1 - t;
                        return {
                            x: oneMinusT * oneMinusT * oneMinusT * x1
                                + 3 * oneMinusT * oneMinusT * t * curve
                                + 3 * oneMinusT * t * t * curve
                                + t * t * t * x2,
                            y: oneMinusT * oneMinusT * oneMinusT * y1
                                + 3 * oneMinusT * oneMinusT * t * y1
                                + 3 * oneMinusT * t * t * y2
                                + t * t * t * y2,
                        };
                    };
                    const particleA = pointOnRoute(flowProgress);
                    const particleB = pointOnRoute(flowProgress2);
                    return (
                        <g key={`${fromIndex}-${toIndex}`}>
                            <path
                                d={`M${x1},${y1} C${curve},${y1} ${curve},${y2} ${x2},${y2}`}
                                fill="none"
                                stroke={BRAND.border}
                                strokeWidth={2.5}
                                strokeDasharray="6 10"
                                strokeDashoffset={-(frame * 0.45 + linkIndex * 12) % 32}
                                opacity={0.9}
                            />
                            <path
                                d={`M${x1},${y1} C${curve},${y1} ${curve},${y2} ${x2},${y2}`}
                                fill="none"
                                stroke={isRoute ? BRAND.accent : BRAND.success}
                                strokeWidth={isRoute ? 4 : 2}
                                strokeLinecap="round"
                                strokeDasharray={620}
                                strokeDashoffset={620 * (1 - routeDraw)}
                                opacity={isActive ? (isRoute ? 1 : 0.48) : 0.16}
                            />
                            <circle
                                cx={particleA.x}
                                cy={particleA.y}
                                r={isRoute && isActive ? 5 : 3.5}
                                fill={isRoute && isActive ? BRAND.text : BRAND.accent}
                                opacity={isActive ? 0.92 : 0.4}
                            />
                            <circle
                                cx={particleB.x}
                                cy={particleB.y}
                                r={3}
                                fill={BRAND.success}
                                opacity={isActive ? 0.72 : 0.28}
                            />
                            {isRoute && isActive ? <path
                                d={`M${x2 - (x1 > x2 ? -12 : 12)},${y2 - 7} L${x2},${y2} L${x2 - (x1 > x2 ? -12 : 12)},${y2 + 7}`}
                                fill="none"
                                stroke={BRAND.accent}
                                strokeWidth={3}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                opacity={routeDraw}
                            /> : null}
                        </g>
                    );
                })}
            </svg>

            {scene.nodes.map((node, nodeIndex) => {
                const focused = isActive && nodeIndex === focusedNodeIndex;
                const pulse = focused
                    ? 0.98 + (Math.sin(frame * 0.14 + activeBeatIndex) + 1) * 0.018
                    : 1 + Math.sin(frame * 0.035 + nodeIndex * 1.7) * 0.008;
                const floatY = Math.sin(frame * 0.055 + nodeIndex * 1.35) * (focused ? 6 : 3);
                const nodeEntrance = spring({
                    frame: Math.max(0, frame - startFrame - nodeIndex * 3),
                    fps: FPS,
                    config: { damping: 16, stiffness: 120 },
                });
                return (
                    <div
                        key={`${phaseIndex}-${node.tag}`}
                        style={{
                            position: "absolute",
                            left: node.x,
                            top: node.y,
                            width: node.width ?? 204,
                            minHeight: 126,
                            boxSizing: "border-box",
                            padding: "16px 17px",
                            borderRadius: 20,
                            border: `1.5px solid ${focused ? BRAND.accent : BRAND.border}`,
                            background: focused
                                ? `linear-gradient(145deg, #202026 0%, ${BRAND.surface} 70%)`
                                : `linear-gradient(145deg, #1C1C22 0%, ${BRAND.surface} 75%)`,
                            color: BRAND.text,
                            opacity: nodeEntrance,
                            scale: pulse,
                            translate: `0 ${floatY}px`,
                            zIndex: focused ? 3 : 2,
                            boxShadow: focused
                                ? `0 0 38px ${BRAND.accent}24, 0 16px 34px #00000035`
                                : "none",
                        }}
                    >
                        <div style={{
                            position: "absolute",
                            top: 16,
                            left: 16,
                            width: 8,
                            height: 8,
                            borderRadius: 99,
                            backgroundColor: focused ? BRAND.success : BRAND.border,
                            boxShadow: focused ? `0 0 12px ${BRAND.success}90` : "none",
                        }} />
                        <div
                            style={{
                                color: focused ? BRAND.accent : BRAND.muted,
                                fontFamily: BRAND.fontMono,
                                fontSize: 12,
                                marginBottom: 11,
                                direction: "ltr",
                            }}
                        >
                            {node.tag}
                        </div>
                        <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 7 }}>
                            {node.title}
                        </div>
                        <div style={{ fontSize: 13, color: BRAND.muted, lineHeight: 1.5 }}>
                            {node.detail}
                        </div>
                        <div style={{
                            height: 3,
                            marginTop: 12,
                            borderRadius: 99,
                            backgroundColor: BRAND.border,
                            overflow: "hidden",
                        }}>
                            <div style={{
                                height: "100%",
                                width: focused
                                    ? `${Math.round(52 + Math.sin(frame * 0.11 + activeBeatIndex) * 40)}%`
                                    : `${20 + Math.round((Math.sin(frame * 0.045 + nodeIndex) + 1) * 9)}%`,
                                backgroundColor: focused ? BRAND.accent : BRAND.border,
                                borderRadius: 99,
                            }} />
                        </div>
                    </div>
                );
            })}
            {isActive ? (
                <div style={{ position: "absolute", left: 60, right: 60, top: 574, height: 1,
                    background: `linear-gradient(90deg, transparent, ${BRAND.border}, transparent)`, opacity: 0.75 }} />
            ) : null}
            {isActive && activeLink ? (
                <div style={{ position: "absolute", opacity: packetOpacity, pointerEvents: "none" }}>
                    <MessageBubble x={packetX - 44} y={packetY - 18}>
                        {focusedNode.tag ?? "DATA"}
                    </MessageBubble>
                </div>
            ) : null}
        </div>
    );
};

