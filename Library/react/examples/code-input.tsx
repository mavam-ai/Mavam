"use client";
import { useState } from "react";
import { CodeInput } from "@mavam/design-system";
export default function Example() {
  const [value, setValue] = useState("");
  return <CodeInput value={value} onChange={setValue} />;
}
