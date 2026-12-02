import * as React from "react";
import { ChartNoAxesCombined } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Button } from "./ui/button";
import { Modal, InfoTip } from "./presentation";
import { SegmentedTabs } from "./controls";

export type Series = { key: string; name: string; color?: string };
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
export function ChartCard({
  title,
  data,
  series,
  kind,
  onKindChange,
  controls,
  description,
  height = 300,
}: ChartProps) {
  const [local, setLocal] = React.useState<ChartKind>("line");
  const shape = kind ?? local,
    horizontal = shape === "bar",
    Chart = shape === "line" ? LineChart : BarChart;
  return (
    <section className="mv-chart">
      <div className="mv-toolbar">
        {controls}
        {(!kind || onKindChange) && (
          <SegmentedTabs
            label="Chart type"
            value={shape}
            onValueChange={(v) => {
              setLocal(v as ChartKind);
              onKindChange?.(v as ChartKind);
            }}
            options={["line", "column", "bar"].map((v) => ({
              value: v,
              label: v[0].toUpperCase() + v.slice(1),
            }))}
          />
        )}
      </div>
      <div className="mv-panel">
        <h3>
          {title}{" "}
          {description && (
            <InfoTip label={"About " + title}>{description}</InfoTip>
          )}
        </h3>
        {data.length && series.length ? (
          <div style={{ height, minWidth: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <Chart
                data={data}
                layout={horizontal ? "vertical" : "horizontal"}
                accessibilityLayer
                margin={{ top: 12, right: 16, bottom: 4, left: 16 }}
              >
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis
                  type={horizontal ? "number" : "category"}
                  dataKey={horizontal ? undefined : "label"}
                  tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                />
                <YAxis
                  width="auto"
                  type={horizontal ? "category" : "number"}
                  dataKey={horizontal ? "label" : undefined}
                  tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    borderColor: "var(--border)",
                    color: "var(--foreground)",
                  }}
                />
                <Legend />
                {series.map((s, i) => {
                  const color =
                    s.color ?? "var(--viz-series-" + ((i % 8) + 1) + ")";
                  return shape === "line" ? (
                    <Line
                      key={s.key}
                      dataKey={s.key}
                      name={s.name}
                      stroke={color}
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  ) : (
                    <Bar
                      key={s.key}
                      dataKey={s.key}
                      name={s.name}
                      fill={color}
                      maxBarSize={32}
                      isAnimationActive={false}
                    />
                  );
                })}
              </Chart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p role="status">No data for this selection</p>
        )}
      </div>
    </section>
  );
}
export function KpiTile({
  label,
  value,
  help,
  trend,
  footnote,
  plot,
}: {
  label: string;
  value: React.ReactNode;
  help?: string;
  trend?: React.ReactNode;
  footnote?: React.ReactNode;
  plot?: ChartProps;
}) {
  const values =
    plot?.data
      .map((p) => p[plot.series[0]?.key])
      .filter(
        (n): n is number => typeof n === "number" && Number.isFinite(n),
      ) ?? [];
  const low = Math.min(...values),
    span = Math.max(...values) - low || 1;
  return (
    <article className="mv-panel mv-kpi" data-expanded={values.length > 1}>
      <div className="mv-kpi-head">
        <span>{label}</span>
        {help && <InfoTip label={"About " + label}>{help}</InfoTip>}
      </div>
      <strong>{value}</strong>
      {trend}
      <div className="mv-between mv-kpi-foot">
        <span>{footnote}</span>
        {plot && (
          <Modal
            className="mv-full-dialog"
            title={plot.title}
            trigger={
              <Button variant="link" size={24}>
                <ChartNoAxesCombined />
                Plot
              </Button>
            }
          >
            <ChartCard {...plot} />
          </Modal>
        )}
      </div>
      {values.length > 1 && (
        <svg
          aria-hidden
          className="mv-spark"
          viewBox="0 0 100 20"
          preserveAspectRatio="none"
        >
          <polyline
            fill="none"
            stroke="var(--viz-series-1)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            points={values
              .map((n, i) =>
                [
                  (100 * i) / (values.length - 1),
                  18 - (16 * (n - low)) / span,
                ].join(","),
              )
              .join(" ")}
          />
        </svg>
      )}
    </article>
  );
}
export function TableSummary({
  items,
}: {
  items: readonly { label: string; value: React.ReactNode }[];
}) {
  return (
    <dl className="mv-summary">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd>{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}
export function ScoreCard({
  label,
  score,
  max = 10,
  help,
  details,
}: {
  label: string;
  score: number;
  max?: number;
  help?: string;
  details?: React.ReactNode;
}) {
  return (
    <KpiTile
      label={label}
      value={
        <>
          {score}
          <small>/{max}</small>
        </>
      }
      help={help}
      footnote={details}
    />
  );
}
