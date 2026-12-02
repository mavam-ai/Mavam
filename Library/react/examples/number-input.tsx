"use client";
import { useState } from "react";
import { NumberInput } from "@mavam/design-system";
export default function Example() {
  const [value, setValue] = useState<number | "">(50);
  return (
    <NumberInput
      label="Budget"
      min={0}
      value={value}
      onValueChange={setValue}
    />
  );
}
