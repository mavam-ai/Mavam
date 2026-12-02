"use client";
import { useState } from "react";
import { ConsentPanel } from "@mavam/design-system";
export default function Example() {
  const [accepted, setAccepted] = useState(false);
  return (
    <ConsentPanel
      permissions={["Read account reports"]}
      accepted={accepted}
      onChange={setAccepted}
    />
  );
}
