"use client";
import { useState } from "react";
import { DateRange } from "@mavam/design-system";
export default function Example() {
  const [range, setRange] = useState(["2026-05-01", "2026-05-31"]);
  return (
    <DateRange
      start={range[0]}
      end={range[1]}
      onApply={(s, e) => setRange([s, e])}
    />
  );
}
