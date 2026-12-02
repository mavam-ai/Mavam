"use client";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  Button,
} from "@mavam/design-system";
export default function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary">Details</Button>
      </PopoverTrigger>
      <PopoverContent>Last synced today.</PopoverContent>
    </Popover>
  );
}
