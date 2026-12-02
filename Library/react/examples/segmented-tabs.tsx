"use client";
import { useState } from "react";
import { SegmentedTabs } from "@mavam/design-system";
export default function Example() {
  const options = [
    { value: "google", label: "Google Ads" },
    { value: "meta", label: "Meta Ads" },
  ];
  const [value, setValue] = useState("google");
  return (
    <SegmentedTabs
      label="Provider"
      options={options}
      value={value}
      onValueChange={setValue}
      panels={{ google: "Google campaigns", meta: "Meta campaigns" }}
    />
  );
}
