"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, ExternalLink, LogOut, Menu } from "lucide-react";
import { Button } from "./../ui/Button";
import { apiFetch } from "@/lib/client/api";
import { clearAuthToken } from "@/lib/client/auth";

type Profile = {
  username: string;
};

export default function DashboardHeader({
  onMenuClick,
}: {
  onMenuClick?: () => void;
}) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const router = useRouter();

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const data = await apiFetch<{ profile: Profile }>("/api/profile/me");
        if (!active) return;
        setProfile(data.profile);
      } catch {
        if (!active) return;
        setProfile(null);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  function handleLogout() {
    clearAuthToken();
    router.push("/login");
  }

  const profileUrl = profile?.username ? `/u/${profile.username}` : "/u/...";

  return (
    <header className="relative bg-background/80 backdrop-blur">
      {/* subtle divider */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-border" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          {onMenuClick && (
            <button
              type="button"
              onClick={onMenuClick}
              className="grid size-10 place-items-center rounded-lg bg-muted text-foreground sm:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
          )}

          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-lg bg-muted">
              <ShieldCheck className="size-5 text-blue-600" />
            </div>

            <div className="leading-tight">
              <div className="text-base font-semibold tracking-tight">
                SkillProof
              </div>
              <div className="text-sm text-muted-foreground">Dashboard</div>
            </div>
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex">
            <Button
              variant="outline"
              onClick={() =>
                window.open(profileUrl, "_blank", "noopener,noreferrer")
              }
              className="whitespace-nowrap px-3 py-2 text-sm"
              aria-label="View public profile"
            >
              <ExternalLink className="size-4" />
              <span>View public profile</span>
            </Button>
          </div>

          <Button
            variant="ghost"
            onClick={handleLogout}
            className="whitespace-nowrap px-2 py-2 text-xs sm:px-3 sm:text-sm"
            aria-label="Log out"
          >
            <LogOut className="size-4" />
            <span>Log out</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
