"use client";
import { useState } from "react";
import { RequestApprovalCard } from "@mavam/design-system";
export default function Example() {
  const [status, setStatus] = useState<"open" | "approved" | "dismissed">(
    "open",
  );
  return (
    <RequestApprovalCard
      title="Review budget change"
      status={status}
      onApprove={() => setStatus("approved")}
      onDismiss={() => setStatus("dismissed")}
    >
      Shift $15/day to Meta.
    </RequestApprovalCard>
  );
}
