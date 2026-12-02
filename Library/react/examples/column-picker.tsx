"use client";
import { useState } from "react";
import { ColumnPicker } from "@mavam/design-system";
export default function Example() {
  const [visible, setVisible] = useState(["name", "spend"]);
  return (
    <ColumnPicker
      columns={[
        { label: "Name", value: "name", required: true },
        { label: "Spend", value: "spend" },
      ]}
      visible={visible}
      onChange={setVisible}
    />
  );
}
