"use client";
import { useId } from "react";
import { FieldLegend, FieldSet, RadioGroup, RadioGroupItem } from "@mavam/design-system";

export default function Example() {
  const legendId = useId();
  return (
    <FieldSet>
      <FieldLegend variant="label" id={legendId}>Frequency</FieldLegend>
      <RadioGroup defaultValue="daily" aria-labelledby={legendId}>
        {["daily", "weekly"].map((value) => (
          <label key={value}>
            <RadioGroupItem value={value} /> {value}
          </label>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}
