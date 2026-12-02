"use client";
import { ActionList } from "@mavam/design-system";
export default function Example() {
  return (
    <ActionList
      title="Actions"
      items={[
        {
          id: "budget",
          title: "Review budget",
          details: "Spend is close to the monthly cap.",
        },
      ]}
    />
  );
}
