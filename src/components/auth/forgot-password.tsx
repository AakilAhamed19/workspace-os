"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    console.log("Password reset requested for:", email);

    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
      setTimeout(() => router.push("/auth/verify-otp"), 1500);
    }, 1000);
  };

  return (
    <AuthShell>
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">
          Forgot password?
        </h1>
        <p className="mt-1.5 text-sm text-ink-500">
          Enter your work email and we&apos;ll send you a code to reset it.
        </p>
      </div>

      {isSent ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-emerald-100 bg-emerald-50 px-5 py-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="text-sm font-medium text-ink-900">Code sent to {email}</p>
          <p className="text-xs text-ink-500">Redirecting you to verification...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input id="email" type="email" label="Work email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Button type="submit" fullWidth isLoading={isLoading} className="mt-2">
            Send reset code
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-ink-500">
        Remembered your password?{" "}
        <Link href="/login" className="font-semibold text-indigo-600 hover:underline">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}