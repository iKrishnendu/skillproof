"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { apiFetch } from "@/lib/client/api";
import { setAuthToken } from "@/lib/client/auth";
import { useToast } from "@/components/ui/Toast";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  const router = useRouter();
  const { toast } = useToast();

  function validate() {
    const newErrors: typeof errors = {};

    // Name validation
    if (!name.trim()) {
      newErrors.name = "Full name is required.";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }

    // Email validation
    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!email.includes("@")) {
      newErrors.email = "Enter a valid email address.";
    }

    // Password validation
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
      // 1. Call register API
      const data = await apiFetch<{ token: string; message: string }>(
        "/api/auth/register",
        {
          method: "POST",
          body: JSON.stringify({ name, email, password }),
        },
      );

      // 2. Store token
      setAuthToken(data.token);

      // 3. Toast + redirect
      toast({
        title: "Account created",
        description: "Welcome to SkillProof.",
        variant: "success",
      });
      router.push("/dashboard");
    } catch (err) {
      toast({
        title: "Registration failed",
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
                Create your account
              </h1>
              <p className="mt-2 text-base text-muted-foreground">
                Start building your SkillProof profile.
              </p>
            </div>

            {/* Social signup */}
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-center gap-3">
                <GoogleIcon />
                Continue with Google
              </Button>

              <Button variant="outline" className="w-full justify-center gap-3">
                <Github className="h-5 w-5" />
                Continue with GitHub
              </Button>

              <Button variant="outline" className="w-full justify-center gap-3">
                <Linkedin className="h-5 w-5 text-[#0A66C2]" />
                Continue with LinkedIn
              </Button>
            </div>
          </div>

          {/* ================= RIGHT ================= */}
          <div className="flex flex-col justify-center">
            {/* Divider */}
            <div className="mb-5 flex items-center gap-4">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Or sign up with email
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={handleSubmit}>
              <Input
                label="Full name"
                placeholder="Your name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                error={errors.name}
              />

              <Input
                label="Email address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                error={errors.email}
              />

              <Input
                label="Password"
                type="password"
                placeholder="Create a password"
                helperText="Use at least 8 characters."
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                error={errors.password}
              />

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Creating account..." : "Create account"}
              </Button>
            </form>

            {/* Footer link */}
            <p className="mt-5 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-blue-600 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= GOOGLE ICON ================= */

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.6 32.5 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c10.5 0 19-8.5 19-20 0-1.3-.1-2.7-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.6 16.1 18.9 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.5 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5 0 9.7-1.9 13.2-5.1l-6.1-5.2C29.2 36 26.7 37 24 37c-5.2 0-9.6-3.5-11.2-8.3l-6.5 5C9.4 39.8 16.1 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-1.1 3-3.4 5.5-6.3 7.1l6.1 5.2C38.7 37 43 30.9 43 24c0-1.3-.1-2.7-.4-3.5z"
      />
    </svg>
  );
}
