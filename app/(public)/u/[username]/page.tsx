"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import {
  ShieldCheck,
  Github,
  ChevronDown,
  ExternalLink,
  FileText,
  MapPin,
  Globe,
  Mail,
  Briefcase,
  GraduationCap,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { apiFetch } from "@/lib/client/api";

type EducationItem = {
  school: string;
  degree: string;
  period: string;
  details: string;
};

type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  details: string;
};

type PublicProfile = {
  name: string;
  username: string;
  headline: string;
  location: string;
  website: string;
  email: string;
  education: EducationItem[];
  experience: ExperienceItem[];
};

type PublicProject = {
  id: string;
  title: string;
  stack: string[];
  liveUrl?: string;
  docUrl?: string;
  githubUrl?: string;
  proof: string;
};

export default function PublicProfilePage() {
  const params = useParams<{ username: string }>();
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [projects, setProjects] = useState<PublicProject[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "private" | "missing">(
    "loading"
  );

  const username = useMemo(() => params?.username || "", [params]);

  useEffect(() => {
    if (!username) return;

    let active = true;

    async function load() {
      try {
        // 1. Fetch public profile
        const data = await apiFetch<{
          profile: PublicProfile;
          projects: PublicProject[];
        }>(`/api/profile/${username}`);

        if (!active) return;
        setProfile(data.profile);
        setProjects(data.projects || []);
        setStatus("ready");
      } catch (error) {
        if (!active) return;
        const message =
          error instanceof Error ? error.message.toLowerCase() : "";
        setStatus(message.includes("private") ? "private" : "missing");
        setProfile(null);
        setProjects([]);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [username]);

  if (status === "private") {
    return (
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-5xl px-4 py-10 sm:py-12 space-y-16">
          <section className="rounded-3xl bg-background p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col gap-6 sm:flex-row">
              <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-muted">
                <Lock className="size-9 text-blue-600" />
              </div>
              <div className="space-y-3">
                <h1 className="text-2xl sm:text-3xl font-medium">
                  This profile is protected
                </h1>
                <p className="text-base text-muted-foreground">
                  The owner has set this profile to private.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  }

  if (status === "missing") {
    return (
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-5xl px-4 py-10 sm:py-12 space-y-16">
          <section className="rounded-3xl bg-background p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col gap-6 sm:flex-row">
              <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-muted">
                <ShieldCheck className="size-9 text-blue-600" />
              </div>
              <div className="space-y-3">
                <h1 className="text-2xl sm:text-3xl font-medium">
                  Profile not found
                </h1>
                <p className="text-base text-muted-foreground">
                  This profile does not exist or is no longer available.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  }

  const displayProfile: PublicProfile = profile || {
    name: "",
    username,
    headline: "",
    location: "",
    website: "",
    email: "",
    education: [],
    experience: [],
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-5xl px-4 py-10 sm:py-12 space-y-16">
        {/* ---------------- PROFILE CARD ---------------- */}
        <section className="rounded-3xl bg-background p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col gap-6 sm:flex-row">
            {/* Avatar */}
            <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-muted">
              <ShieldCheck className="size-9 text-blue-600" />
            </div>

            {/* Info */}
            <div className="space-y-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-medium">
                  {displayProfile.name || "Unnamed developer"}
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground">
                  /u/{displayProfile.username}
                </p>
              </div>

              <p className="text-lg sm:text-xl">
                {displayProfile.headline || "Backend-focused engineer."}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-6 text-sm sm:text-base text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4" />
                  {displayProfile.location || "Location"}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Globe className="size-4" />
                  {displayProfile.website || "Website"}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Mail className="size-4" />
                  {displayProfile.email || "Email"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- PROJECTS ---------------- */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-medium">Verified Projects</h2>
            <span className="rounded-full bg-muted px-4 py-1 text-sm">
              {projects.length} Projects
            </span>
          </div>

          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </section>

        {/* ---------------- EXPERIENCE ---------------- */}
        {displayProfile.experience.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center gap-2">
              <Briefcase className="size-5 text-blue-600" />
              <h2 className="text-2xl font-medium">Experience</h2>
            </div>

            <div className="grid gap-4">
              {displayProfile.experience.map((item, index) => (
                <div
                  key={`exp-${index}`}
                  className="rounded-3xl bg-background p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-medium">
                        {item.role || "Role"}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.company || "Company"}
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {item.period || "Period"}
                    </span>
                  </div>

                  {item.details && (
                    <p className="mt-3 text-base text-muted-foreground">
                      {item.details}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ---------------- EDUCATION ---------------- */}
        {displayProfile.education.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-5 text-blue-600" />
              <h2 className="text-2xl font-medium">Education</h2>
            </div>

            <div className="grid gap-4">
              {displayProfile.education.map((item, index) => (
                <div
                  key={`edu-${index}`}
                  className="rounded-3xl bg-background p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-medium">
                        {item.school || "School"}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.degree || "Degree"}
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {item.period || "Period"}
                    </span>
                  </div>

                  {item.details && (
                    <p className="mt-3 text-base text-muted-foreground">
                      {item.details}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ---------------- CTA ---------------- */}
        <footer className="pt-16 text-center">
          <ShieldCheck className="mx-auto size-9 text-blue-600" />
          <p className="mt-4 text-lg text-muted-foreground">
            Verified developer portfolios focused on proof of technical skill.
          </p>

          <div className="mt-6">
            <Button>Create Your Profile</Button>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* ---------------- PROJECT CARD ---------------- */

function ProjectCard({ project }: { project: PublicProject }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="rounded-3xl bg-background p-6 sm:p-8 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl sm:text-2xl font-medium">{project.title}</h3>

          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-muted px-3 py-1 text-xs sm:text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-2">
          {project.liveUrl && (
            <Button
              variant="ghost"
              onClick={() =>
                window.open(project.liveUrl, "_blank", "noopener,noreferrer")
              }
            >
              <ExternalLink className="size-4" />
              Live
            </Button>
          )}

          {project.docUrl && (
            <Button
              variant="ghost"
              onClick={() =>
                window.open(project.docUrl, "_blank", "noopener,noreferrer")
              }
            >
              <FileText className="size-4" />
              Docs
            </Button>
          )}

          {project.githubUrl && (
            <Button
              variant="ghost"
              onClick={() =>
                window.open(project.githubUrl, "_blank", "noopener,noreferrer")
              }
            >
              <Github className="size-4" />
              Source
            </Button>
          )}
        </div>
      </div>

      {/* Proof box */}
      <div className="rounded-2xl bg-muted/40 p-4 sm:p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium tracking-wide text-muted-foreground">
            Explanation
          </p>

          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 text-sm"
          >
            {expanded ? "Show less" : "Expand"}
            <ChevronDown
              className={`size-4 transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Animated content */}
        <div
          className={`
            overflow-hidden transition-all duration-500 ease-in-out
            ${expanded ? "max-h-[800px] opacity-100 mt-4" : "max-h-0 opacity-0"}
          `}
        >
          <div
            className={`
              rounded-xl bg-background p-4 sm:p-6
              transform transition-all duration-500
              ${expanded ? "translate-y-0" : "-translate-y-2"}
            `}
          >
            <pre className="whitespace-pre-wrap text-sm sm:text-base font-mono text-muted-foreground">
              {project.proof}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
