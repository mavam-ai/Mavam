"use client";
import { useState } from "react";
import { ChoosePreviewApply } from "@mavam/design-system";
export default function Example() {
  const options = [
    { value: "google", label: "Google Ads" },
    { value: "meta", label: "Meta Ads" },
  ];
  const [result, setResult] = useState("");
  return (
    <>
      <ChoosePreviewApply
        label="Account"
        options={options}
        permissions={["Read campaign reports"]}
        preview={(v) => <p>Selected account: {v}</p>}
        onApply={setResult}
      />
      <output>{result}</output>
    </>
  );
}
