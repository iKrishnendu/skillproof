"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { apiFetch } from "@/lib/client/api";
import { useToast } from "@/components/ui/Toast";

type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  details: string;
};

const emptyExperience: ExperienceItem = {
  company: "",
  role: "",
  period: "",
  details: "",
};

export default function ExperiencePage() {
  const [experience, setExperience] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const data = await apiFetch<{ profile: { experience?: ExperienceItem[] } }>(
          "/api/profile/me"
        );

        if (!active) return;
        setExperience(data.profile.experience || []);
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
      await apiFetch("/api/profile", {
        method: "PATCH",
        body: JSON.stringify({ experience }),
      });

      toast({
        title: "Experience updated",
        description: "Your experience section has been saved.",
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

  function updateExperience(index: number, next: ExperienceItem) {
    setExperience((prev) => {
      const updated = [...prev];
      updated[index] = next;
      return updated;
    });
  }

  function addExperience() {
    setExperience((prev) => [...prev, { ...emptyExperience }]);
  }

  function removeExperience(index: number) {
    setExperience((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Experience</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Highlight roles, ownership, and impact.
          </p>
        </div>

        <Button onClick={handleSave} disabled={loading}>
          {loading ? "Saving..." : "Save changes"}
        </Button>
      </div>

      <div className="rounded-2xl bg-background p-6 shadow-sm space-y-6">
        {experience.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Add your work experience to show impact and ownership.
          </p>
        )}

        {experience.map((item, index) => (
          <div
            key={`experience-${index}`}
            className="rounded-2xl bg-muted/40 p-5 space-y-4"
          >
            <Input
              label="Company"
              value={item.company}
              onChange={(e) =>
                updateExperience(index, {
                  ...item,
                  company: e.target.value,
                })
              }
            />
            <Input
              label="Role"
              value={item.role}
              onChange={(e) =>
                updateExperience(index, { ...item, role: e.target.value })
              }
            />
            <Input
              label="Period"
              placeholder="e.g. 2023 - Present"
              value={item.period}
              onChange={(e) =>
                updateExperience(index, { ...item, period: e.target.value })
              }
            />
            <Textarea
              label="Highlights"
              rows={3}
              value={item.details}
              onChange={(e) =>
                updateExperience(index, {
                  ...item,
                  details: e.target.value,
                })
              }
            />

            <Button
              variant="ghost"
              className="w-fit text-red-600 hover:bg-red-50"
              onClick={() => removeExperience(index)}
            >
              Remove experience
            </Button>
          </div>
        ))}

        <Button variant="outline" className="w-fit" onClick={addExperience}>
          Add experience
        </Button>
      </div>
    </div>
  );
}
