"use client";
import { useState } from "react";
import { SearchInput } from "@mavam/design-system";
export default function Example() {
  const [value, setValue] = useState("");
  return <SearchInput value={value} onValueChange={setValue} />;
}
