import * as React from "react";
export type Series = {
    key: string;
    name: string;
    color?: string;
};
export type ChartKind = "line" | "column" | "bar";
export type ChartData = {
    label: string;
    [key: string]: string | number | null;
};
export type ChartProps = {
    title: string;
    data: ChartData[];
    series: Series[];
    kind?: ChartKind;
    onKindChange?: (k: ChartKind) => void;
    controls?: React.ReactNode;
    description?: string;
    height?: number;
};
export declare function ChartCard({ title, data, series, kind, onKindChange, controls, description, height, }: ChartProps): React.JSX.Element;
export declare function KpiTile({ label, value, help, trend, footnote, plot, }: {
    label: string;
    value: React.ReactNode;
    help?: string;
    trend?: React.ReactNode;
    footnote?: React.ReactNode;
    plot?: ChartProps;
}): React.JSX.Element;
export declare function TableSummary({ items, }: {
    items: readonly {
        label: string;
        value: React.ReactNode;
    }[];
}): React.JSX.Element;
export declare function ScoreCard({ label, score, max, help, details, }: {
    label: string;
    score: number;
    max?: number;
    help?: string;
    details?: React.ReactNode;
}): React.JSX.Element;
