"use client";
import { useState } from "react";
import { Slider } from "@mavam/design-system";
export default function Example() {
  const [value, setValue] = useState(35);
  return (
    <>
      <Slider
        aria-label="Budget"
        value={[value]}
        onValueChange={(v) => setValue(v[0])}
      />
      <output>{value}%</output>
    </>
  );
}
