"use client";
import { useState } from "react";
import { OrganizationChooser } from "@mavam/design-system";
export default function Example() {
  const options = [
    { value: "google", label: "Rina’s Glow" },
    { value: "meta", label: "North Studio" },
  ];
  const [value, setValue] = useState("google");
  return (
    <OrganizationChooser
      organizations={options}
      value={value}
      onSelect={setValue}
    />
  );
}
