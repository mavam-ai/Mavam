"use client";
import { AlertBanner } from "@mavam/design-system";
export default function Example() {
  return (
    <AlertBanner title="Reading the counts" tone="neutral">
      A dash means no measurement was reported.
    </AlertBanner>
  );
}
