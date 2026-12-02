"use client";
import { AccessLog } from "@mavam/design-system";
export default function Example() {
  return (
    <AccessLog
      label="Access history"
      rows={[{ id: "event-1", event: "Signed in" }]}
      getRowId={(r) => r.id}
      columns={[{ id: "event", label: "Event", render: (r) => r.event }]}
    />
  );
}
