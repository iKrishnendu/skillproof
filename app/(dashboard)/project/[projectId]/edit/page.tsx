"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProjectEditorLayout from "@/components/project/ProjectEditorLayout";
import ProjectForm from "@/components/project/ProjectForm";
import ProjectPreview from "@/components/project/ProjectPreview";
import { ProjectData } from "../../types";
import { apiFetch } from "@/lib/client/api";
import { useToast } from "@/components/ui/Toast";

const emptyProject: ProjectData = {
  name: "",
  description: "",
  githubUrl: "",
  techStack: [],
  apiList: "",
  explanation: "",
  liveUrl: "",
  docUrl: "",
  isPublished: false,
};

export default function EditProjectPage() {
  const params = useParams<{ projectId: string }>();
  const router = useRouter();
  const [project, setProject] = useState<ProjectData>(emptyProject);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!params?.projectId) return;
    let active = true;

    async function load() {
      try {
        // 1. Load project
        const data = await apiFetch<{ project: ProjectData }>(
          `/api/projects/${params.projectId}`
        );

        if (!active) return;
        setProject({
          ...emptyProject,
          ...data.project,
        });
        setIsLoaded(true);
      } catch (error) {
        if (!active) return;
        console.error("LOAD PROJECT ERROR:", error);
        router.push("/dashboard/projects");
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [params?.projectId, router]);

  async function handleSave() {
    if (!params?.projectId) return;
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
      // 1. Update project
      await apiFetch<{ project: ProjectData }>(
        `/api/projects/${params.projectId}`,
        {
          method: "PATCH",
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

      toast({
        title: "Project updated",
        description: "Your changes were saved.",
        variant: "success",
      });
    } catch (error) {
      console.error("UPDATE PROJECT ERROR:", error);
      toast({
        title: "Update failed",
        description:
          error instanceof Error ? error.message : "Failed to update project.",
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
      title={isLoaded ? "Edit Project" : "Loading Project"}
    />
  );
}
