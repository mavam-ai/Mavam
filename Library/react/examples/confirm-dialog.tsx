"use client";
import { useState } from "react";
import { ConfirmationDialog, Button } from "@mavam/design-system";
export default function Example() {
  const [result, setResult] = useState("");
  return (
    <>
      <ConfirmationDialog
        title="Remove this item?"
        destructive
        trigger={<Button>Review</Button>}
        onConfirm={() => setResult("Removed")}
      />
      <output>{result}</output>
    </>
  );
}
