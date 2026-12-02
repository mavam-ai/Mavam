"use client";
import { useState } from "react";
import { InviteDialog, Button } from "@mavam/design-system";
export default function Example() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState("");
  return (
    <>
      <Button onClick={() => setOpen(true)}>Invite</Button>
      <InviteDialog
        open={open}
        onOpenChange={setOpen}
        modules={[{ label: "Ads", value: "ads" }]}
        onApply={(v) => setResult(v.email)}
      />
      <output>{result}</output>
    </>
  );
}
