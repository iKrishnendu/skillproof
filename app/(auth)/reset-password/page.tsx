"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ShieldCheck, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { apiFetch } from "@/lib/client/api";
import { useToast } from "@/components/ui/Toast";

function ResetPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const { toast } = useToast();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    if (!token) {
      toast({
        title: "Missing token",
        description: "Reset token is missing.",
        variant: "error",
      });
      setLoading(false);
      return;
    }

    if (password !== confirm) {
      toast({
        title: "Password mismatch",
        description: "Passwords do not match.",
        variant: "error",
      });
      setLoading(false);
      return;
    }

    try {
      await apiFetch<{ message: string }>("/api/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password }),
      });

      toast({
        title: "Password updated",
        description: "You can now sign in with your new password.",
        variant: "success",
      });
      router.push("/login");
    } catch (err) {
      toast({
        title: "Reset failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <Input
        label="New password"
        type="password"
        placeholder="Enter a new password"
        helperText="Use at least 8 characters."
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Input
        label="Confirm password"
        type="password"
        placeholder="Re-enter the new password"
        required
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Updating password..." : "Reset password"}
      </Button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="w-full">
      <div className="w-full max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 rounded-2xl bg-background p-7 shadow-sm ring-1 ring-black/5">
          {/* ================= LEFT ================= */}
          <div className="flex flex-col justify-center">
            {/* Brand */}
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
                Create a new password
              </h1>
              <p className="mt-2 text-base text-muted-foreground">
                Choose a strong password you have not used before.
              </p>
            </div>
          </div>

          {/* ================= RIGHT ================= */}
          <div className="flex flex-col justify-center">
            <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
              <ResetPasswordForm />
            </Suspense>

            <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
              <Lock className="size-4" />
              <span>For your security, this link will expire shortly.</span>
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Changed your mind?{" "}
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
