"use client";
import { PageShell } from "@mavam/design-system";
export default function Example() {
  return (
    <PageShell
      active="#page-shell"
      groups={[
        {
          label: "Workspace",
          items: [
            { label: "Overview", href: "#page-shell" },
            { label: "Reports", href: "#chart" },
          ],
        },
      ]}
    >
      <h2>Overview</h2>
    </PageShell>
  );
}
