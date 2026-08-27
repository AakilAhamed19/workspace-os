"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function SignupForm() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
    });

    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        setIsLoading(true);

        console.log("Signup attempt:", formData);

        // Frontend-only simulation
        setTimeout(() => {
            setIsLoading(false);
            router.push("/auth/verify-otp");
        }, 1200);
    };

    return (
        <AuthShell>
            <div className="mb-8">
                <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">
                    Create your account
                </h1>

                <p className="mt-1.5 text-sm text-ink-500">
                    Start collaborating with your team on Workspace OS.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
            >
                <Input
                    id="fullName"
                    name="fullName"
                    label="Full name"
                    placeholder="Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                />

                <Input
                    id="email"
                    name="email"
                    type="email"
                    label="Work email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <Input
                    id="password"
                    name="password"
                    type="password"
                    label="Password"
                    placeholder="At least 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={8}
                    required
                />

                <Button
                    type="submit"
                    fullWidth
                    isLoading={isLoading}
                    className="mt-2"
                >
                    Create account
                </Button>
            </form>

            <p className="mt-6 text-center text-sm text-ink-500">
                Already have an account?{" "}

                <Link
                    href="/auth/login"
                    className="font-semibold text-indigo-600 hover:underline"
                >
                    Log in
                </Link>
            </p>
        </AuthShell>
    );
}





