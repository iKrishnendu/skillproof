"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, ExternalLink, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { apiFetch } from "@/lib/client/api";

type Profile = {
  name: string;
  username: string;
  headline: string;
  location?: string;
  website?: string;
  education?: { school: string }[];
  experience?: { company: string }[];
  isPublic?: boolean;
  updatedAt?: string;
};

export default function DashboardOverviewPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projectCount, setProjectCount] = useState(0);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        // 1. Load profile
        const profileRes = await apiFetch<{ profile: Profile }>(
          "/api/profile/me"
        );

        // 2. Load projects
        const projectsRes = await apiFetch<{ projects: { id: string }[] }>(
          "/api/projects"
        );

        if (!active) return;
        setProfile(profileRes.profile);
        setProjectCount(projectsRes.projects.length);
      } catch {
        if (!active) return;
        setProfile(null);
        setProjectCount(0);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  const profileUrl = profile?.username ? `/u/${profile.username}` : "/u/...";
  const focus = profile?.headline || "Backend systems";
  const lastUpdate = useMemo(() => {
    if (!profile?.updatedAt) return "N/A";
    const updated = new Date(profile.updatedAt);
    const today = new Date();
    const isToday = updated.toDateString() === today.toDateString();
    return isToday ? "Today" : updated.toLocaleDateString();
  }, [profile?.updatedAt]);

  const completeness = useMemo(() => {
    const checks = [
      Boolean(profile?.name),
      Boolean(profile?.username),
      Boolean(profile?.headline),
      Boolean(profile?.location),
      Boolean(profile?.website),
      Boolean(profile?.experience && profile.experience.length > 0),
      Boolean(profile?.education && profile.education.length > 0),
      projectCount > 0,
    ];
    const score = Math.round(
      (checks.filter(Boolean).length / checks.length) * 100
    );
    return `${score}%`;
  }, [profile, projectCount]);

  const missingItems = useMemo(() => {
    const items: { label: string; href: string }[] = [];

    if (!profile?.name) {
      items.push({
        label: "Add your display name",
        href: "/dashboard/settings",
      });
    }
    if (!profile?.username) {
      items.push({
        label: "Set your username",
        href: "/dashboard/settings",
      });
    }
    if (!profile?.headline) {
      items.push({
        label: "Add a primary focus headline",
        href: "/dashboard/settings",
      });
    }
    if (!profile?.location) {
      items.push({
        label: "Add your location",
        href: "/dashboard/settings",
      });
    }
    if (!profile?.website) {
      items.push({
        label: "Add your website",
        href: "/dashboard/settings",
      });
    }
    if (!profile?.experience || profile.experience.length === 0) {
      items.push({
        label: "Add experience",
        href: "/dashboard/experience",
      });
    }
    if (!profile?.education || profile.education.length === 0) {
      items.push({
        label: "Add education",
        href: "/dashboard/education",
      });
    }
    if (projectCount === 0) {
      items.push({
        label: "Add your first project",
        href: "/project/new",
      });
    }

    return items;
  }, [profile, projectCount]);

  const nextStep = missingItems[0] || null;
  const remainingSteps = missingItems.length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Developer Dashboard
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Keep your profile tight, readable, and proof-driven.
          </p>
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile overview */}
        <Card>
          <CardHeader
            title="Profile overview"
            badge={profile?.isPublic === false ? "Private" : "Public"}
          />

          <dl className="mt-4 space-y-3 text-base">
            <Row label="Profile URL" value={profileUrl} mono />
            <Row label="Focus" value={focus} />
            <Row label="Projects" value={`${projectCount}`} />
          </dl>
        </Card>

        {/* Recruiter readiness */}
        <Card>
          <CardHeader
            title="Recruiter-ready format"
            icon={<CheckCircle2 className="size-5 text-blue-600" />}
          />

          <dl className="mt-4 space-y-3 text-base">
            <Row label="Last update" value={lastUpdate} />
            <Row label="Profile completeness" value={completeness} />
          </dl>
        </Card>

        {/* Quick actions */}
        <Card>
          <CardHeader title="Quick actions" />

          <div className="mt-5 flex flex-col gap-3">
            <Link href="/project/new">
              <Button className="w-full justify-center">
                <Plus className="size-4" />
                Add new project
              </Button>
            </Link>

            <Link href={profileUrl} target="_blank">
              <Button variant="outline" className="w-full justify-center">
                <ExternalLink className="size-4" />
                View public profile
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Next steps" />
        <div className="mt-4 space-y-3">
          {remainingSteps === 0 ? (
            <p className="text-base text-muted-foreground">
              Your profile is in great shape. Keep it updated with new work.
            </p>
          ) : (
            <div className="space-y-3">
              <div className="text-sm text-muted-foreground">
                Step 1 of {remainingSteps}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/40 p-4">
                <span className="text-base font-medium">
                  {nextStep?.label}
                </span>
                <Link href={nextStep?.href || "/dashboard"}>
                  <Button variant="outline">Fix now</Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

/* ---------------- small UI helpers ---------------- */

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-background p-6 shadow-sm">{children}</div>
  );
}

function CardHeader({
  title,
  badge,
  icon,
}: {
  title: string;
  badge?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        {icon}
        <h2 className="text-lg font-medium">{title}</h2>
      </div>

      {badge && (
        <span className="rounded-full bg-muted px-3 py-1 text-sm font-medium">
          {badge}
        </span>
      )}
    </div>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd
        className={
          mono ? "font-mono text-foreground" : "font-medium text-foreground"
        }
      >
        {value}
      </dd>
    </div>
  );
}
