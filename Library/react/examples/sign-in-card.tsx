"use client";
import { useState } from "react";
import { SignInCard } from "@mavam/design-system";
export default function Example() {
  const [step, setStep] = useState<"email" | "code" | "success">("email");
  return (
    <SignInCard
      step={step}
      onSubmit={() => setStep(step === "email" ? "code" : "success")}
      onResend={() => setStep("code")}
    />
  );
}
