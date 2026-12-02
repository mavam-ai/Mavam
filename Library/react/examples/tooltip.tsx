"use client";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  Button,
} from "@mavam/design-system";
export default function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="secondary">Budget</Button>
        </TooltipTrigger>
        <TooltipContent>Monthly spending limit</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
