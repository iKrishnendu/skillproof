"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProjectEditorLayout from "@/components/project/ProjectEditorLayout";
import ProjectForm from "@/components/project/ProjectForm";
import ProjectPreview from "@/components/project/ProjectPreview";
import { ProjectData } from "../types";
import { apiFetch } from "@/lib/client/api";
import { useToast } from "@/components/ui/Toast";

const initialData: ProjectData = {
  name: "Payments API",
  description: "A reliable payments service with idempotent writes and retries.",
  githubUrl: "",
  techStack: ["Node.js", "PostgreSQL", "Redis"],
  apiList: `GET /v1/invoices
POST /v1/invoices
POST /v1/webhooks/stripe`,
  explanation: `## What it does
A payments service with idempotent writes and retries.

## Why it matters
Designed to stay reliable under real traffic.`,
  liveUrl: "",
  docUrl: "",
  isPublished: false,
};

export default function AddProjectPage() {
  const [project, setProject] = useState<ProjectData>(initialData);
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  async function handleSave() {
    if (!project.name.trim()) {
      toast({
        title: "Missing project name",
        description: "Please enter a project name before saving.",
        variant: "error",
      });
      return;
    }

    setIsSaving(true);

    try {
      // 1. Create project
      const data = await apiFetch<{ project: { id: string } }>(
        "/api/projects",
        {
          method: "POST",
          body: JSON.stringify({
            name: project.name,
            description: project.description,
            techStack: project.techStack,
            apiList: project.apiList,
            explanation: project.explanation,
            githubUrl: project.githubUrl,
            liveUrl: project.liveUrl,
            docUrl: project.docUrl,
            isPublished: project.isPublished,
          }),
        }
      );

      // 2. Redirect to edit page
      toast({
        title: "Project created",
        description: "Your project has been saved.",
        variant: "success",
      });
      router.push(`/project/${data.project.id}/edit`);
    } catch (error) {
      console.error("CREATE PROJECT ERROR:", error);
      toast({
        title: "Create failed",
        description:
          error instanceof Error ? error.message : "Failed to create project.",
        variant: "error",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <ProjectEditorLayout
      form={<ProjectForm value={project} onChange={setProject} />}
      preview={<ProjectPreview data={project} />}
      onSave={handleSave}
      onCancel={() => router.push("/dashboard/projects")}
      isSaving={isSaving}
      isPublished={Boolean(project.isPublished)}
      onTogglePublish={(next) =>
        setProject((prev) => ({ ...prev, isPublished: next }))
      }
    />
  );
}
