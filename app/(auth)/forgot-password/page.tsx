"use client";

import Link from "next/link";
import { useState } from "react";
import { ShieldCheck, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { apiFetch } from "@/lib/client/api";
import { useToast } from "@/components/ui/Toast";

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Call forgot password API
      await apiFetch<{ message: string }>("/api/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
      });

      // 2. Show success state + toast
      setSent(true);
      toast({
        title: "Reset link sent",
        description: "Check your email for the reset link.",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Request failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      <div className="w-full max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 rounded-2xl bg-background p-7 shadow-sm ring-1 ring-black/5">
          {/* ================= LEFT ================= */}
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-xl bg-muted">
                  <ShieldCheck className="size-6 text-blue-600" />
                </div>
                <div className="leading-tight">
                  <div className="text-lg font-semibold tracking-tight">
                    SkillProof
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Developer portfolios
                  </div>
                </div>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight">
                Reset your password
              </h1>
              <p className="mt-2 text-base text-muted-foreground">
                We'll email you a secure link to reset your password.
              </p>
            </div>
          </div>

          {/* ================= RIGHT ================= */}
          <div className="flex flex-col justify-center">
            {!sent ? (
              /* -------- FORM -------- */
              <form className="space-y-5" onSubmit={handleSubmit}>
                <Input
                  label="Email address"
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Sending link..." : "Send reset link"}
                </Button>
              </form>
            ) : (
              /* -------- SUCCESS STATE -------- */
              <div className="rounded-xl bg-muted p-6 text-center">
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-blue-50">
                  <Mail className="size-6 text-blue-600" />
                </div>

                <h2 className="text-lg font-semibold">Check your email</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  If an account exists for that email, we've sent a password
                  reset link. Please check your inbox.
                </p>
              </div>
            )}

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Remembered your password?{" "}
              <Link
                href="/login"
                className="font-medium text-blue-600 hover:underline"
              >
                Back to sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
