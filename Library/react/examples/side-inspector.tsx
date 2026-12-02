"use client";
import { useState } from "react";
import { SideInspector, Button } from "@mavam/design-system";
export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Inspect</Button>
      <SideInspector title="Details" open={open} onOpenChange={setOpen}>
        Account information
      </SideInspector>
    </>
  );
}
