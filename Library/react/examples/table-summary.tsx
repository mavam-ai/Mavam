"use client";
import { TableSummary } from "@mavam/design-system";
export default function Example() {
  return (
    <TableSummary
      items={[
        { label: "Orders", value: 218 },
        { label: "Gross", value: "$23,261" },
      ]}
    />
  );
}
