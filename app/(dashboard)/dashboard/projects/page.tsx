"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, FolderGit2, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { apiFetch } from "@/lib/client/api";
import { ProjectData } from "@/(dashboard)/project/types";
import { useToast } from "@/components/ui/Toast";

type ProjectListItem = {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  isPublished?: boolean;
  order?: number;
  updatedAt?: string;
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectListItem[]>([]);
  const { toast } = useToast();

  const isEmpty = projects.length === 0;

  const sortedProjects = useMemo(() => sortProjects(projects), [projects]);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const data = await apiFetch<{ projects: ProjectData[] }>(
          "/api/projects",
        );

        if (!active) return;
        setProjects(
          data.projects.map((project, index) => ({
            id: project.id || "",
            name: project.name,
            description:
              project.description ||
              project.explanation?.split("\n").filter(Boolean)[0] ||
              "Project details",
            techStack: project.techStack || [],
            isPublished: project.isPublished,
            order: typeof project.order === "number" ? project.order : index,
            updatedAt: project.updatedAt,
          })),
        );
      } catch (error) {
        if (!active) return;
        console.error(error);
        setProjects([]);
        toast({
          title: "Load failed",
          description: "Unable to load projects right now.",
          variant: "error",
        });
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [toast]);

  async function handleTogglePublish(project: ProjectListItem) {
    const next = !project.isPublished;
    setProjects((prev) =>
      prev.map((item) =>
        item.id === project.id ? { ...item, isPublished: next } : item,
      ),
    );

    try {
      await apiFetch(`/api/projects/${project.id}`, {
        method: "PATCH",
        body: JSON.stringify({ isPublished: next }),
      });
      toast({
        title: next ? "Project published" : "Project set to draft",
        description: next
          ? "It will now appear on your public profile."
          : "It is hidden from your public profile.",
        variant: "success",
      });
    } catch (error) {
      console.error(error);
      setProjects((prev) =>
        prev.map((item) =>
          item.id === project.id ? { ...item, isPublished: !next } : item,
        ),
      );
      toast({
        title: "Update failed",
        description: "Unable to change visibility.",
        variant: "error",
      });
    }
  }

  async function handleMove(projectId: string, direction: -1 | 1) {
    const current = sortedProjects.findIndex(
      (project) => project.id === projectId,
    );
    const target = current + direction;

    if (current < 0 || target < 0 || target >= sortedProjects.length) {
      return;
    }

    const currentProject = sortedProjects[current];
    const targetProject = sortedProjects[target];
    const previousProjects = sortedProjects;

    const nextProjects = [...sortedProjects];
    nextProjects[current] = { ...targetProject };
    nextProjects[target] = { ...currentProject };

    const reindexedProjects = nextProjects.map((project, index) => ({
      ...project,
      order: index,
    }));

    setProjects(reindexedProjects);

    try {
      const updates = reindexedProjects
        .map((project, index) => {
          const previous = previousProjects.find(
            (item) => item.id === project.id,
          );
          if (!previous || previous.order === index) return null;
          return apiFetch(`/api/projects/${project.id}`, {
            method: "PATCH",
            body: JSON.stringify({ order: index }),
          });
        })
        .filter(Boolean);

      await Promise.all(updates);
    } catch (error) {
      console.error(error);
      setProjects(previousProjects);
      toast({
        title: "Reorder failed",
        description: "Could not update project order.",
        variant: "error",
      });
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start flex-col sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Show real work - APIs, systems, and engineering decisions.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Use the arrows to choose which project appears first on your public
            profile.
          </p>
        </div>

        <Link href="/project/new">
          <Button>
            <Plus className="size-4" />
            Add project
          </Button>
        </Link>
      </div>

      {/* Content */}
      {isEmpty ? (
        <EmptyState />
      ) : (
        <ProjectList
          projects={sortedProjects}
          onMove={handleMove}
          onTogglePublish={handleTogglePublish}
        />
      )}
    </div>
  );
}

/* ---------------- Empty state ---------------- */

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-background p-12 text-center shadow-sm">
      <div className="mb-6 flex size-14 items-center justify-center rounded-xl bg-muted">
        <FolderGit2 className="size-6 text-blue-600" />
      </div>

      <h2 className="text-xl font-medium">No projects added yet</h2>

      <p className="mt-3 max-w-md text-base text-muted-foreground">
        Add real projects that demonstrate backend thinking - APIs, data models,
        trade-offs, and reliability work.
      </p>

      <Link href="/project/new" className="mt-6">
        <Button>
          <Plus className="size-4" />
          Add your first project
        </Button>
      </Link>
    </div>
  );
}

/* ---------------- Project list ---------------- */

function ProjectList({
  projects,
  onMove,
  onTogglePublish,
}: {
  projects: ProjectListItem[];
  onMove: (projectId: string, direction: -1 | 1) => void;
  onTogglePublish: (project: ProjectListItem) => void;
}) {
  return (
    <div className="grid gap-4">
      {projects.map((project, index) => (
        <div
          key={project.id}
          className="rounded-2xl bg-background p-6 shadow-sm transition hover:shadow-md"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                  Order #{index + 1}
                </span>

                <Link
                  href={`/project/${project.id}/edit`}
                  className="text-lg font-medium hover:underline"
                >
                  {project.name}
                </Link>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    project.isPublished
                      ? "bg-blue-50 text-blue-700"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {project.isPublished ? "Published" : "Draft"}
                </span>
              </div>

              <p className="text-base text-muted-foreground">
                {project.description}
              </p>
            </div>

            <div className="flex flex-col items-end gap-3">
              <span className="text-sm text-muted-foreground">
                Updated {formatDate(project.updatedAt)}
              </span>

              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  onClick={() => onTogglePublish(project)}
                >
                  {project.isPublished ? "Unpublish" : "Publish"}
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    onClick={() => onMove(project.id, -1)}
                    disabled={index === 0}
                    className="h-9 w-9 p-0"
                    aria-label="Move project up"
                  >
                    <ArrowUp className="size-4" />
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => onMove(project.id, 1)}
                    disabled={index === projects.length - 1}
                    className="h-9 w-9 p-0"
                    aria-label="Move project down"
                  >
                    <ArrowDown className="size-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-muted px-3 py-1 text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function sortProjects(projects: ProjectListItem[]) {
  return [...projects].sort((a, b) => {
    const aOrder =
      typeof a.order === "number" ? a.order : Number.MAX_SAFE_INTEGER;
    const bOrder =
      typeof b.order === "number" ? b.order : Number.MAX_SAFE_INTEGER;
    if (aOrder !== bOrder) return aOrder - bOrder;
    const aTime = new Date(a.updatedAt ?? 0).getTime();
    const bTime = new Date(b.updatedAt ?? 0).getTime();
    return bTime - aTime;
  });
}

function formatDate(value?: string) {
  if (!value) return "N/A";
  const date = new Date(value);
  return date.toLocaleDateString();
}
