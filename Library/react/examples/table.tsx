"use client";
import { useState } from "react";
import { DataTable } from "@mavam/design-system";
export default function Example() {
  const [rows, setRows] = useState([
    { id: "a", name: "Search", clicks: 12 },
    { id: "b", name: "Brand", clicks: 8 },
  ]);
  return (
    <>
      <DataTable
        label="Campaigns"
        rows={rows}
        getRowId={(r) => r.id}
        resize
        showTotals
        columns={[
          {
            id: "name",
            label: "Name",
            render: (r) => r.name,
            sortValue: (r) => r.name,
          },
          {
            id: "clicks",
            label: "Clicks",
            numeric: true,
            render: (r) => r.clicks,
            sortValue: (r) => r.clicks,
            total: (list) => list.reduce((sum, r) => sum + r.clicks, 0),
          },
        ]}
        actions={[
          {
            label: "Archive",
            run: (batch) => setRows(rows.filter((r) => !batch.includes(r))),
          },
        ]}
      />
    </>
  );
}
