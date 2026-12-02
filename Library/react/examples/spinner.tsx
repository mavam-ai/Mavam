"use client";
import { Spinner, Button } from "@mavam/design-system";
export default function Example() {
  return (
    <Button disabled>
      <Spinner label="Saving" />
      Saving
    </Button>
  );
}
