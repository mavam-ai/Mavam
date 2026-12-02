"use client";
import { Breadcrumbs } from "@mavam/design-system";
export default function Example() {
  return (
    <Breadcrumbs
      items={[
        { label: "Design system", href: "#button" },
        { label: "Breadcrumbs" },
      ]}
    />
  );
}
