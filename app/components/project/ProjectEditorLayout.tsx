"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function ProjectEditorLayout({
  form,
  preview,
  onSave,
  onCancel,
  isSaving,
  isPublished,
  onTogglePublish,
  title = "Add New Project",
}: {
  form: React.ReactNode;
  preview: React.ReactNode;
  onSave?: () => void;
  onCancel?: () => void;
  isSaving?: boolean;
  isPublished?: boolean;
  onTogglePublish?: (next: boolean) => void;
  title?: string;
}) {
  const [localPublished, setLocalPublished] = useState(false);
  const published = isPublished ?? localPublished;

  function handleToggle() {
    const next = !published;
    if (onTogglePublish) {
      onTogglePublish(next);
    } else {
      setLocalPublished(next);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      {/* ================= PAGE HEADER ================= */}
      <div className="mb-12 flex items-start flex-col sm:justify-between gap-6">
        {/* Left: Title */}
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Add a real project and show how you think as an engineer.
          </p>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* Draft / Publish toggle */}
          <button
            type="button"
            onClick={handleToggle}
            className={`
              flex items-center gap-2 rounded-xl px-4 py-4 text-sm font-medium transition
              ${
                published
                  ? "bg-blue-600 text-white"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }
            `}
          >
            <span>{published ? "Published" : "Draft"}</span>

            <span
              className={`
                relative inline-flex h-5 w-9 items-center rounded-full transition
                ${published ? "bg-white/30" : "bg-border"}
              `}
            >
              <span
                className={`
                  inline-block h-4 w-4 rounded-full bg-white transition
                  ${published ? "translate-x-4" : "translate-x-1"}
                `}
              />
            </span>
          </button>

          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={onSave} disabled={isSaving}>
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>

      {/* ================= EDITOR GRID ================= */}
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr] items-start">
        {/* LEFT: Form */}
        <div className="space-y-12">{form}</div>

        {/* RIGHT: Preview */}
        <div>
          <div className="rounded-2xl bg-background p-6 shadow-sm">
            {preview}
          </div>
        </div>
      </div>
    </div>
  );
}
