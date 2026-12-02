"use client";
import { ActivityTimeline } from "@mavam/design-system";
export default function Example() {
  return (
    <ActivityTimeline
      events={[
        {
          id: "sync",
          title: "Account synced",
          description: "May 31, 2026",
          details: "Campaign reports imported.",
        },
      ]}
    />
  );
}
