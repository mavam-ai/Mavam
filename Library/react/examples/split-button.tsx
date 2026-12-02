"use client";
import { useState } from "react";
import { SplitButton } from "@mavam/design-system";
export default function Example() {
  const [result, setResult] = useState("");
  return (
    <>
      <SplitButton
        primary={{ label: "Make owner", run: () => setResult("Owner") }}
        items={[{ label: "Make admin", run: () => setResult("Admin") }]}
      />
      <output>{result}</output>
    </>
  );
}
