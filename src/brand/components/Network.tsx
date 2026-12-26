import React from "react";
import { BRAND } from "../tokens";
import { GRAMMAR, buildPlan, birthStyle, DrawConnector, PulseAlongPath } from "../scene/Grammar";
import { ComponentFrame } from "./Frame";

export type NetworkNode = { id: string; label: string; column?: number };
export type NetworkEdge = { from: string; to: string };

const NODE_WIDTH = 96;
const NODE_HEIGHT = 46;

/**
 * Network: boxes and the links between them, laid out by column. Give it nodes
 * and edges; it places the columns right to left, draws every link, and sends
 * one pulse along each link once the link exists.
 */
export const Network: React.FC<{
    seconds: number;
    start: number;
    x: number;
    y: number;
    width: number;
    height: number;
    title: string;
    nodes: NetworkNode[];
    edges: NetworkEdge[];
    accentIds?: string[];
}> = ({ seconds, start, x, y, width, height, title, nodes, edges, accentIds = [] }) => {
    const columns: NetworkNode[][] = [];
    nodes.forEach((node, index) => {
        const column = node.column ?? index;
        columns[column] = columns[column] ?? [];
        columns[column].push(node);
    });
    const usedColumns = columns.filter((column) => column && column.length);
    const bodyTop = 84;
    const columnGap = (width - 44 - NODE_WIDTH) / Math.max(1, usedColumns.length - 1);
    const place = (node: NetworkNode) => {
        const columnIndex = columns.findIndex((column) => column && column.includes(node));
        const within = columns[columnIndex];
        const rowIndex = within.indexOf(node);
        const rowGap = (height - bodyTop - 24) / Math.max(1, within.length);
        return {
            cx: width - 22 - NODE_WIDTH / 2 - columnIndex * columnGap,
            cy: bodyTop + rowGap * (rowIndex + 0.5) + 10,
        };
    };
    const position = new Map(nodes.map((node) => [node.id, place(node)]));

    const nodeSlots = nodes.map(() => "container" as const);
    const edgeSlots = edges.map(() => "connector" as const);
    const plan = buildPlan(start, ["container", ...nodeSlots, ...edgeSlots, "label"]);

    return (
        <ComponentFrame
            seconds={seconds}
            at={plan.at[0]}
            labelAt={plan.at[2 + nodes.length + edges.length - 1]}
            x={x}
            y={y}
            width={width}
            height={height}
            title={title}
        >
            <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
                {edges.map((edge, index) => {
                    const from = position.get(edge.from);
                    const to = position.get(edge.to);
                    if (!from || !to) {
                        return null;
                    }
                    const at = plan.at[2 + nodes.length + index];
                    const x1 = from.cx - NODE_WIDTH / 2;
                    const y1 = from.cy;
                    const x2 = to.cx + NODE_WIDTH / 2;
                    const y2 = to.cy;
                    return (
                        <React.Fragment key={`${edge.from}-${edge.to}`}>
                            <DrawConnector
                                seconds={seconds}
                                at={at}
                                x1={x1}
                                y1={y1}
                                x2={x2}
                                y2={y2}
                                curve={-16}
                                width={2.5}
                            />
                            <PulseAlongPath
                                seconds={seconds}
                                at={at + GRAMMAR.connector}
                                x1={x1}
                                y1={y1}
                                x2={x2}
                                y2={y2}
                                curve={-16}
                            />
                        </React.Fragment>
                    );
                })}
            </svg>
            {nodes.map((node, index) => {
                const at = plan.at[2 + index];
                const pos = position.get(node.id)!;
                const accent = accentIds.includes(node.id);
                return (
                    <div
                        key={node.id}
                        style={{
                            position: "absolute",
                            left: pos.cx - NODE_WIDTH / 2,
                            top: pos.cy - NODE_HEIGHT / 2,
                            width: NODE_WIDTH,
                            height: NODE_HEIGHT,
                            borderRadius: 12,
                            border: `1.5px solid ${accent ? BRAND.accent : BRAND.border}`,
                            background: BRAND.background,
                            boxSizing: "border-box",
                            display: "grid",
                            placeItems: "center",
                            color: accent ? BRAND.accent : BRAND.text,
                            fontSize: 15,
                            fontWeight: 800,
                            textAlign: "center",
                            ...birthStyle(seconds, at),
                        }}
                    >
                        {node.label}
                    </div>
                );
            })}
        </ComponentFrame>
    );
};
