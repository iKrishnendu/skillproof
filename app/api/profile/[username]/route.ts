import { NextResponse } from "next/server";

import { connectDB } from "@/lib/db";
import Profile from "@/lib/models/Profile";
import Project from "@/lib/models/Project";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  try {
    const { username: rawUsername } = await params;
    if (!rawUsername) {
      return NextResponse.json(
        { message: "Username is required" },
        { status: 400 }
      );
    }
    const username = rawUsername.toLowerCase();

    // 1. Connect DB
    await connectDB();

    // 2. Find profile by username
    const profile = await Profile.findOne({ username }).lean();

    if (!profile) {
      return NextResponse.json(
        { message: "Profile not found" },
        { status: 404 }
      );
    }

    // 3. Respect visibility
    if (profile.isPublic === false) {
      return NextResponse.json(
        { message: "This profile is private" },
        { status: 403 }
      );
    }

    // 4. Load published projects
    const projects = await Project.find({
      profileId: profile._id,
      isPublished: true,
    })
      .sort({ order: 1, updatedAt: -1 })
      .lean();

    const sortedProjects = [...projects].sort((a, b) => {
      const aOrder =
        typeof a.order === "number" ? a.order : Number.MAX_SAFE_INTEGER;
      const bOrder =
        typeof b.order === "number" ? b.order : Number.MAX_SAFE_INTEGER;
      if (aOrder !== bOrder) return aOrder - bOrder;
      const aTime = new Date(a.updatedAt ?? 0).getTime();
      const bTime = new Date(b.updatedAt ?? 0).getTime();
      return bTime - aTime;
    });

    // 5. Return public profile
    return NextResponse.json(
      {
        profile: {
          name: profile.name,
          username: profile.username,
          email: profile.email,
          headline: profile.headline || "",
          location: profile.location || "",
          website: profile.website || "",
          education: profile.education || [],
          experience: profile.experience || [],
        },
        projects: sortedProjects.map((project) => ({
          id: project._id.toString(),
          title: project.name || project.title,
          stack: project.techStack || [],
          liveUrl: project.liveUrl || "",
          docUrl: project.docUrl || "",
          githubUrl: project.githubUrl || "",
          proof: buildProof(project.apiList, project.explanation),
        })),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PROFILE ERROR:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

function buildProof(apiList?: string, explanation?: string): string {
  const parts = [];

  if (apiList && apiList.trim()) {
    parts.push(apiList.trim());
  }

  if (explanation && explanation.trim()) {
    parts.push(explanation.trim());
  }

  return parts.join("\n\n");
}
