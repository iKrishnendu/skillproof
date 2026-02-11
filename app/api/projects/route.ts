import { NextResponse } from "next/server";

import { connectDB } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import Profile from "@/lib/models/Profile";
import Project from "@/lib/models/Project";

export async function GET(req: Request) {
  try {
    // 1. Verify user
    const auth = verifyAuth(req);

    if (!auth || typeof auth !== "object" || !("userId" in auth)) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. Connect DB
    await connectDB();

    // 3. Find profile for logged-in user
    const profile = await Profile.findOne({
      userId: auth.userId,
    });

    if (!profile) {
      return NextResponse.json(
        { message: "Profile not found" },
        { status: 404 }
      );
    }

    // 4. Load projects
    const rawProjects = await Project.find({
      profileId: profile._id,
    })
      .sort({ order: 1, updatedAt: -1 })
      .lean();

    let projects = rawProjects;

    const needsOrder = rawProjects.some(
      (project) => typeof project.order !== "number"
    );

    if (needsOrder && rawProjects.length > 0) {
      const normalized = [...rawProjects].sort((a, b) => {
        const aTime = new Date(a.updatedAt ?? 0).getTime();
        const bTime = new Date(b.updatedAt ?? 0).getTime();
        return bTime - aTime;
      });

      await Project.bulkWrite(
        normalized.map((project, index) => ({
          updateOne: {
            filter: { _id: project._id },
            update: { $set: { order: index } },
          },
        }))
      );

      projects = normalized.map((project, index) => ({
        ...project,
        order: index,
      }));
    }

    // 5. Return list
    return NextResponse.json(
      {
        projects: projects.map((project) => ({
          id: project._id.toString(),
          name: project.name || project.title,
          description: project.description || "",
          techStack: project.techStack || [],
          apiList: project.apiList || "",
          explanation: project.explanation || "",
          githubUrl: project.githubUrl || "",
          liveUrl: project.liveUrl || "",
          docUrl: project.docUrl || "",
          order: project.order ?? undefined,
          isPublished: project.isPublished === true,
          createdAt: project.createdAt,
          updatedAt: project.updatedAt,
        })),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("LIST PROJECTS ERROR:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    // 1. Verify user
    const auth = verifyAuth(req);

    if (!auth || typeof auth !== "object" || !("userId" in auth)) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. Read request body
    const body = await req.json();
    const {
      name: rawName,
      title,
      description,
      techStack,
      apiList,
      explanation,
      liveUrl,
      docUrl,
      githubUrl,
      isPublished,
    } = body;
    const name = rawName || title;

    if (!name) {
      return NextResponse.json(
        { message: "Project name is required" },
        { status: 400 }
      );
    }

    // 3. Connect DB
    await connectDB();

    // 4. Find profile for logged-in user
    const profile = await Profile.findOne({
      userId: auth.userId,
    });

    if (!profile) {
      return NextResponse.json(
        { message: "Profile not found" },
        { status: 404 }
      );
    }

    // 5. Create project
    const projectCount = await Project.countDocuments({
      profileId: profile._id,
    });

    const project = await Project.create({
      profileId: profile._id,
      name,
      title: name,
      description,
      techStack: Array.isArray(techStack) ? techStack : [],
      apiList: apiList || "",
      explanation: explanation || "",
      liveUrl,
      docUrl,
      githubUrl,
      order: projectCount,
      isPublished: Boolean(isPublished),
    });

    return NextResponse.json(
      {
        message: "Project created successfully",
        project: {
          id: project._id.toString(),
          name: project.name,
          description: project.description || "",
          techStack: project.techStack || [],
          apiList: project.apiList || "",
          explanation: project.explanation || "",
          githubUrl: project.githubUrl || "",
          liveUrl: project.liveUrl || "",
          docUrl: project.docUrl || "",
          order: project.order ?? undefined,
          isPublished: project.isPublished === true,
          createdAt: project.createdAt,
          updatedAt: project.updatedAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE PROJECT ERROR:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
