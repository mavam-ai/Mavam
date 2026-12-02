"use client";
import { ChartCard } from "@mavam/design-system";
export default function Example() {
  const chart = {
    title: "Weekly spend",
    series: [{ key: "spend", name: "Spend" }],
    data: [
      { label: "Week 1", spend: 110 },
      { label: "Week 2", spend: 182 },
      { label: "Week 3", spend: 145 },
    ],
  };
  return <ChartCard {...chart} />;
}
