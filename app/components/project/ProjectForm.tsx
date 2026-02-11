"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { Textarea } from "../ui/Textarea";
import { ProjectData } from "@/(dashboard)/project/types";

export default function ProjectForm({
  value,
  onChange,
}: {
  value: ProjectData;
  onChange: (data: ProjectData) => void;
}) {
  const [stackInput, setStackInput] = useState("");

  // Sync local edits upward
  useEffect(() => {
    onChange(value);
  }, [value, onChange]);

  function addTechFromInput() {
    if (!stackInput.trim()) return;

    const newTags = stackInput
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    const uniqueTags = Array.from(new Set([...value.techStack, ...newTags]));

    onChange({
      ...value,
      techStack: uniqueTags,
    });

    setStackInput("");
  }

  function removeTech(item: string) {
    onChange({
      ...value,
      techStack: value.techStack.filter((t) => t !== item),
    });
  }

  return (
    <div className="rounded-2xl bg-background p-8 shadow-sm space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Project details</h1>
        <p className="mt-2 text-base text-muted-foreground">
          Keep it recruiter-readable. Be specific about ownership.
        </p>
      </div>

      {/* Project name */}
      <Input
        label="Project name"
        value={value.name}
        onChange={(e) => onChange({ ...value, name: e.target.value })}
        required
      />

      {/* Description */}
      <Textarea
        label="Short description"
        rows={3}
        value={value.description || ""}
        onChange={(e) => onChange({ ...value, description: e.target.value })}
        hint="One or two sentences describing what the project does."
      />

      {/* GitHub */}
      <Input
        label="GitHub repository URL"
        type="url"
        value={value.githubUrl}
        onChange={(e) => onChange({ ...value, githubUrl: e.target.value })}
      />

      {/* Live / Docs */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Live demo URL"
          type="url"
          value={value.liveUrl || ""}
          onChange={(e) => onChange({ ...value, liveUrl: e.target.value })}
        />
        <Input
          label="Docs URL"
          type="url"
          value={value.docUrl || ""}
          onChange={(e) => onChange({ ...value, docUrl: e.target.value })}
        />
      </div>

      {/* Tech stack */}
      <div className="space-y-3">
        <label className="text-sm font-medium">Tech stack</label>

        <div className="flex w-full gap-3">
          <Input
            className="w-full"
            placeholder="Type tags, comma-separated (e.g., Node.js, Postgres, Redis)"
            value={stackInput}
            onChange={(e) => setStackInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addTechFromInput();
              }
            }}
          />

          <Button type="button" variant="outline" onClick={addTechFromInput}>
            <Plus className="size-4" />
            Add
          </Button>
        </div>

        {value.techStack.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {value.techStack.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-xl bg-muted px-3 py-1 text-sm"
              >
                {item}
                <button
                  type="button"
                  onClick={() => removeTech(item)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* API list */}
      <Textarea
        label="API list"
        rows={5}
        value={value.apiList}
        onChange={(e) => onChange({ ...value, apiList: e.target.value })}
        hint="One endpoint per line. Keep it human-readable."
      />

      {/* Explanation */}
      <Textarea
        label="Project explanation (Markdown supported)"
        rows={10}
        value={value.explanation}
        onChange={(e) => onChange({ ...value, explanation: e.target.value })}
      />
    </div>
  );
}
