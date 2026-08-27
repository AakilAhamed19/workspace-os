"use client";

import { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import OtpInput from "@/components/auth/OtpInput";
import Button from "@/components/ui/Button";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

export default function VerifyOtpForm() {
  const router = useRouter();
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [isLoading, setIsLoading] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (secondsLeft === 0) return;
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const isComplete = otp.every((digit) => digit !== "");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const code = otp.join("");
    console.log("Verifying OTP:", code);

    setTimeout(() => {
      setIsLoading(false);
      router.push("/auth/reset-password");
    }, 1000);
  };

  const handleResend = () => {
    setSecondsLeft(RESEND_SECONDS);
    setOtp(Array(OTP_LENGTH).fill(""));
  };

  return (
    <AuthShell>
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">
          Verify your email
        </h1>
        <p className="mt-1.5 text-sm text-ink-500">
          We sent a {OTP_LENGTH}-digit code to your email. Enter it below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <OtpInput length={OTP_LENGTH} value={otp} onChange={setOtp} />
        <Button type="submit" fullWidth isLoading={isLoading} disabled={!isComplete}>
          Verify code
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-500">
        {secondsLeft > 0 ? (
          <>Resend code in <span className="font-semibold text-ink-700">{secondsLeft}s</span></>
        ) : (
          <button onClick={handleResend} className="font-semibold text-indigo-600 hover:underline">
            Resend code
          </button>
        )}
      </p>

      <p className="mt-3 text-center text-sm text-ink-500">
        <Link href="/login" className="hover:underline">Back to login</Link>
      </p>
    </AuthShell>
  );
}