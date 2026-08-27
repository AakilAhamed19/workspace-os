"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ResetPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);
    console.log("Resetting password");

    setTimeout(() => {
      setIsLoading(false);
      router.push("/auth/login");
    }, 1000);
  };

  return (
    <AuthShell>
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">
          Set a new password
        </h1>
        <p className="mt-1.5 text-sm text-ink-500">
          Choose a strong password you haven&apos;t used before.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input id="password" type="password" label="New password" placeholder="At least 8 characters" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required />
        <Input id="confirmPassword" type="password" label="Confirm new password" placeholder="Re-enter your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} minLength={8} required error={error} />

        <Button type="submit" fullWidth isLoading={isLoading} className="mt-2">
          Reset password
        </Button>
      </form>
    </AuthShell>
  );
}