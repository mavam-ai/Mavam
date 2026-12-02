"use client";
import { useState } from "react";
import { Button, SelectField, Switch } from "@mavam/design-system";
import type { ControlSize } from "@mavam/design-system";
import { LoaderCircle, SquareDashed } from "lucide-react";

const variants = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const;
const options = (values: string[]) =>
  values.map((value) => ({ label: value, value }));

export default function Example() {
  const [size, setSize] = useState<ControlSize>(32);
  const [state, setState] = useState("Default");
  const [left, setLeft] = useState(false);
  const [right, setRight] = useState(false);
  const [spinner, setSpinner] = useState(false);
  const icon = <SquareDashed aria-hidden="true" />;
  return (
    <div className="mv-button-showcase">
      <div className="mv-row">
        <SelectField
          label="Size"
          prepend
          options={options(["32", "36", "28", "24"])}
          value={String(size)}
          onValueChange={(value) => setSize(Number(value) as ControlSize)}
        />
        <SelectField
          label="State"
          prepend
          options={options([
            "Default",
            "Hover & Active",
            "Focus",
            "Disabled",
            "Invalid",
          ])}
          value={state}
          onValueChange={setState}
        />
        <label>
          <Switch checked={left} onCheckedChange={setLeft} /> Left icon
        </label>
        <label>
          <Switch checked={right} onCheckedChange={setRight} /> Right icon
        </label>
        <label>
          <Switch checked={spinner} onCheckedChange={setSpinner} /> Spinner
        </label>
      </div>
      <div className="mv-row">
        {variants.map((variant) => (
          <Button
            key={variant}
            size={size}
            variant={variant}
            disabled={state === "Disabled"}
            aria-invalid={state === "Invalid" || undefined}
            data-demo-state={state}
          >
            {spinner && (
              <LoaderCircle aria-hidden="true" className="animate-spin" />
            )}
            {left && icon}
            {variant[0].toUpperCase() + variant.slice(1)}
            {right && icon}
          </Button>
        ))}
      </div>
    </div>
  );
}
