"use client";
import { useState } from "react";
import { ScopeBar } from "@mavam/design-system";
export default function Example() {
  const options = [
    { value: "google", label: "Google Ads" },
    { value: "meta", label: "Meta Ads" },
  ];
  const [value, setValue] = useState("google");
  return (
    <ScopeBar
      label="Provider"
      options={options}
      value={value}
      onValueChange={setValue}
    />
  );
}
