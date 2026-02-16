"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { apiFetch } from "@/lib/client/api";
import { useToast } from "@/components/ui/Toast";

type ProfileForm = {
  name: string;
  username: string;
  headline: string;
  email: string;
  location: string;
  website: string;
  isPublic: boolean;
};

export default function SettingsPage() {
  const [form, setForm] = useState<ProfileForm>({
    name: "",
    username: "",
    headline: "",
    email: "",
    location: "",
    website: "",
    isPublic: true,
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        // 1. Load profile
        const data = await apiFetch<{ profile: ProfileForm }>(
          "/api/profile/me"
        );

        if (!active) return;
        setForm({
          name: data.profile.name || "",
          username: data.profile.username || "",
          headline: data.profile.headline || "",
          email: data.profile.email || "",
          location: data.profile.location || "",
          website: data.profile.website || "",
          isPublic: data.profile.isPublic ?? true,
        });
      } catch (err) {
        if (!active) return;
        toast({
          title: "Load failed",
          description: err instanceof Error ? err.message : "Please try again.",
          variant: "error",
        });
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [toast]);

  async function handleSave() {
    setLoading(true);

    try {
      // 1. Update profile API
      const data = await apiFetch<{ profile: ProfileForm }>(
        "/api/profile",
        {
          method: "PATCH",
          body: JSON.stringify({
            name: form.name,
            username: form.username,
            headline: form.headline,
            email: form.email,
            location: form.location,
            website: form.website,
          }),
        }
      );

      // 2. Sync state + toast
      setForm((prev) => ({ ...prev, ...data.profile }));
      toast({
        title: "Profile updated",
        description: "Your changes were saved.",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Update failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleToggle() {
    const next = !form.isPublic;
    setForm((prev) => ({ ...prev, isPublic: next }));

    try {
      // 1. Update visibility
      await apiFetch("/api/profile", {
        method: "PATCH",
        body: JSON.stringify({ isPublic: next }),
      });
      toast({
        title: next ? "Profile is public" : "Profile is private",
        description: next
          ? "Anyone with your link can view your profile."
          : "Only you can view your profile.",
        variant: "success",
      });
    } catch (err) {
      setForm((prev) => ({ ...prev, isPublic: !next }));
      toast({
        title: "Update failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Manage your public profile and account preferences.
        </p>
      </div>

      {/* Profile settings */}
      <Section title="Profile">
        <div className="grid max-w-xl gap-6">
          <Input
            label="Display name"
            value={form.name}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, name: e.target.value }))
            }
          />
          <Input
            label="Username"
            value={form.username}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, username: e.target.value }))
            }
          />
          <Input
            label="Primary focus"
            value={form.headline}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, headline: e.target.value }))
            }
          />
          <Input
            label="Location"
            value={form.location}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, location: e.target.value }))
            }
          />
          <Input
            label="Website"
            value={form.website}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, website: e.target.value }))
            }
          />

          <Button className="w-fit" onClick={handleSave} disabled={loading}>
            {loading ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </Section>

      {/* Visibility */}
      <Section title="Profile visibility">
        <div className="flex max-w-xl items-center justify-between gap-6">
          <div>
            <p className="font-medium">Public profile</p>
            <p className="mt-1 text-base text-muted-foreground">
              When enabled, anyone with your link can view your profile.
            </p>
          </div>

          <Toggle enabled={form.isPublic} onChange={handleToggle} />
        </div>
      </Section>

      {/* Account */}
      <Section title="Account">
        <div className="grid max-w-xl gap-6">
          <Input
            label="Email address"
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, email: e.target.value }))
            }
          />

          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline">Change password</Button>

            <Button variant="ghost" className="text-red-600 hover:bg-red-50">
              Delete account
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}

function Toggle({
  enabled,
  onChange,
}: {
  enabled: boolean;
  onChange: () => void;
}) {
  return (
    <button
      onClick={onChange}
      className={`
        relative inline-flex h-6 w-11 items-center rounded-full transition
        ${enabled ? "bg-blue-600" : "bg-muted"}
      `}
    >
      <span
        className={`
          inline-block h-5 w-5 transform rounded-full bg-white transition
          ${enabled ? "translate-x-5" : "translate-x-1"}
        `}
      />
    </button>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-background p-6 shadow-sm">
      <h2 className="text-lg font-medium">{title}</h2>
      <div className="mt-6">{children}</div>
    </div>
  );
}
