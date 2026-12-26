import React from "react";
import { Title } from "../../brand/components/Title";
import { Chart } from "../../brand/components/Chart";
import { Network } from "../../brand/components/Network";
import { ScatterPlot } from "../../brand/components/ScatterPlot";
import { panelColumns, panelRows } from "../../brand/components/Frame";
import { STARTS } from "./timings";

/**
 * The demo lays its panels out with panelColumns / panelRows, never by writing
 * x and width by hand: the two columns share one gutter, and their outer edges
 * line up top and bottom.
 */
const PANEL_AREA = { x: 60, y: 120, width: 1160, height: 430 };
const [scatterPanel, rightColumn] = panelColumns(PANEL_AREA, [580, 560]);
const [networkPanel, chartPanel] = panelRows(rightColumn, [190, 220]);

/**
 * One scene that uses the four content components with plausible data. The
 * scene only passes words, numbers and a start time; every box, link, bar and
 * point is placed and timed by the component.
 */
export const ComponentsScene: React.FC<{ seconds: number }> = ({ seconds }) => (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <Title
            seconds={seconds}
            start={STARTS.title}
            text="المكتبة بتكبر مع كل فيديو"
        />

        <Network
            seconds={seconds}
            start={STARTS.network}
            {...networkPanel}
            title="خط الإنتاج"
            nodes={[
                { id: "script", label: "سكريبت", column: 0 },
                { id: "voice", label: "صوت", column: 1 },
                { id: "scenes", label: "مشاهد", column: 2 },
                { id: "render", label: "رندر", column: 3 },
            ]}
            edges={[
                { from: "script", to: "voice" },
                { from: "voice", to: "scenes" },
                { from: "scenes", to: "render" },
            ]}
            accentIds={["render"]}
        />

        <Chart
            seconds={seconds}
            start={STARTS.chart}
            {...chartPanel}
            title="نسبة الإكمال لكل جزء"
            unit="%"
            accentIndex={0}
            data={[
                { label: "افتتاحية", value: 84 },
                { label: "شرح", value: 66 },
                { label: "مثال", value: 73 },
                { label: "خاتمة", value: 41 },
            ]}
        />

        <ScatterPlot
            seconds={seconds}
            start={STARTS.scatter}
            {...scatterPanel}
            title="طول الفيديو ضد نسبة الإكمال"
            xMax={13}
            yMax={100}
            xLabel="طول الفيديو (دقايق)"
            yLabel="الإكمال %"
            accentIndex={2}
            points={[
                { x: 2, y: 89 },
                { x: 4, y: 80 },
                { x: 6, y: 72, label: "6 MIN" },
                { x: 8, y: 64 },
                { x: 10, y: 55 },
                { x: 12, y: 46 },
            ]}
        />
    </div>
);
