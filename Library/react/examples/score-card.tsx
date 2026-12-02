"use client";
import { ScoreCard } from "@mavam/design-system";
export default function Example() {
  return (
    <ScoreCard label="Health" score={6} max={10} details="Computed by portal" />
  );
}
