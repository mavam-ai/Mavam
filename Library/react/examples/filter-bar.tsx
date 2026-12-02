"use client";
import { useState } from "react";
import { FilterBar, Button } from "@mavam/design-system";
export default function Example() {
  const [enabled, setEnabled] = useState(false);
  return (
    <FilterBar
      filters={
        enabled
          ? [{ id: "active", label: "Active", remove: () => setEnabled(false) }]
          : []
      }
      onClear={() => setEnabled(false)}
    >
      <Button variant="secondary" onClick={() => setEnabled(true)}>
        Add filter
      </Button>
    </FilterBar>
  );
}
