"use client";
import { Checkbox, FieldLegend, FieldSet } from "@mavam/design-system";

export default function Example() {
  return (
    <FieldSet>
      <FieldLegend variant="label">Campaigns to include</FieldLegend>
      <label><Checkbox defaultChecked /> Include archived campaigns</label>
      <label><Checkbox /> Include paused campaigns</label>
    </FieldSet>
  );
}
