"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { apiFetch } from "@/lib/client/api";
import { useToast } from "@/components/ui/Toast";

type EducationItem = {
  school: string;
  degree: string;
  period: string;
  details: string;
};

const emptyEducation: EducationItem = {
  school: "",
  degree: "",
  period: "",
  details: "",
};

export default function EducationPage() {
  const [education, setEducation] = useState<EducationItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const data = await apiFetch<{ profile: { education?: EducationItem[] } }>(
          "/api/profile/me"
        );

        if (!active) return;
        setEducation(data.profile.education || []);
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
        body: JSON.stringify({ education }),
      });

      toast({
        title: "Education updated",
        description: "Your education section has been saved.",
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

  function updateEducation(index: number, next: EducationItem) {
    setEducation((prev) => {
      const updated = [...prev];
      updated[index] = next;
      return updated;
    });
  }

  function addEducation() {
    setEducation((prev) => [...prev, { ...emptyEducation }]);
  }

  function removeEducation(index: number) {
    setEducation((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Education</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Add academic background and relevant details.
          </p>
        </div>

        <Button onClick={handleSave} disabled={loading}>
          {loading ? "Saving..." : "Save changes"}
        </Button>
      </div>

      <div className="rounded-2xl bg-background p-6 shadow-sm space-y-6">
        {education.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Add your education to complete your profile.
          </p>
        )}

        {education.map((item, index) => (
          <div
            key={`education-${index}`}
            className="rounded-2xl bg-muted/40 p-5 space-y-4"
          >
            <Input
              label="School"
              value={item.school}
              onChange={(e) =>
                updateEducation(index, {
                  ...item,
                  school: e.target.value,
                })
              }
            />
            <Input
              label="Degree"
              value={item.degree}
              onChange={(e) =>
                updateEducation(index, { ...item, degree: e.target.value })
              }
            />
            <Input
              label="Period"
              placeholder="e.g. 2019 - 2023"
              value={item.period}
              onChange={(e) =>
                updateEducation(index, { ...item, period: e.target.value })
              }
            />
            <Textarea
              label="Notes"
              rows={3}
              value={item.details}
              onChange={(e) =>
                updateEducation(index, {
                  ...item,
                  details: e.target.value,
                })
              }
            />

            <Button
              variant="ghost"
              className="w-fit text-red-600 hover:bg-red-50"
              onClick={() => removeEducation(index)}
            >
              Remove education
            </Button>
          </div>
        ))}

        <Button variant="outline" className="w-fit" onClick={addEducation}>
          Add education
        </Button>
      </div>
    </div>
  );
}
