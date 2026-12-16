"use client";
import { ApiError } from "@/app/lib/api/client";
import { register } from "@/app/lib/api/auth";
import { authEnabled } from "@/app/lib/api/config";
import type { SignUpValues } from "@/app/lib/utils/zodAuthSchemas";
import { AnimatePresence } from "motion/react";
import React, { useState } from "react";
import OtpStep from "./components/OtpStep";
import SignupForm from "./components/SignupForm";
import SuccessStep from "./components/SuccessStep";

function fullNameFromEmail(email: string): string {
  const local = email.split("@")[0] ?? "Kasu user";
  return local.replace(/[._-]+/g, " ").trim() || "Kasu user";
}

const Page = () => {
  const [step, setStep] = useState<"form" | "otp" | "success">("form");
  const [apiError, setApiError] = useState<string | null>(null);

  const onSubmit = async (values: SignUpValues) => {
    setApiError(null);
    if (!authEnabled()) {
      setStep("otp");
      return;
    }
    try {
      // Backend has no email OTP yet; register immediately and skip the OTP UI.
      await register({
        email: values.email,
        password: values.password,
        full_name: fullNameFromEmail(values.email),
      });
      setStep("success");
    } catch (err) {
      setApiError(
        err instanceof ApiError ? err.message : "Could not create the account. Try again.",
      );
    }
  };

  return (
    <AnimatePresence mode="wait">
      {step === "form" ? (
        <SignupForm key="form" onSubmit={onSubmit} apiError={apiError} />
      ) : step === "otp" ? (
        <OtpStep key="otp" onVerify={() => setStep("success")} />
      ) : (
        <SuccessStep key="success" />
      )}
    </AnimatePresence>
  );
};

export default Page;
