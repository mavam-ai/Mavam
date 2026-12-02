"use client";
import { PageHeader, Badge } from "@mavam/design-system";
export default function Example() {
  return (
    <PageHeader
      title="Orders"
      description="Sales for the selected period."
      badge={<Badge variant="secondary">May 2026</Badge>}
    />
  );
}
