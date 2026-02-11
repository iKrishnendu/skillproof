import { NextResponse } from "next/server";

import { connectDB } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import Profile from "@/lib/models/Profile";
import Project from "@/lib/models/Project";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;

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

    // 3. Find profile
    const profile = await Profile.findOne({ userId: auth.userId });
    if (!profile) {
      return NextResponse.json(
        { message: "Profile not found" },
        { status: 404 }
      );
    }

    // 4. Find project
    const project = await Project.findOne({
      _id: projectId,
      profileId: profile._id,
    }).lean();

    if (!project) {
      return NextResponse.json(
        { message: "Project not found" },
        { status: 404 }
      );
    }

    // 5. Return project
    return NextResponse.json(
      {
        project: {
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
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET PROJECT ERROR:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;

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
      order,
      isPublished,
    } = body;
    const name = rawName || title;

    // 3. Connect DB
    await connectDB();

    // 4. Find profile
    const profile = await Profile.findOne({ userId: auth.userId });
    if (!profile) {
      return NextResponse.json(
        { message: "Profile not found" },
        { status: 404 }
      );
    }

    // 5. Find project
    const project = await Project.findOne({
      _id: projectId,
      profileId: profile._id,
    });

    if (!project) {
      return NextResponse.json(
        { message: "Project not found" },
        { status: 404 }
      );
    }

    // 6. Update fields
    if (name !== undefined) {
      project.name = name;
      project.title = name;
    }
    if (description !== undefined) project.description = description;
    if (Array.isArray(techStack)) project.techStack = techStack;
    if (apiList !== undefined) project.apiList = apiList;
    if (explanation !== undefined) project.explanation = explanation;
    if (liveUrl !== undefined) project.liveUrl = liveUrl;
    if (docUrl !== undefined) project.docUrl = docUrl;
    if (githubUrl !== undefined) project.githubUrl = githubUrl;
    if (order !== undefined && Number.isFinite(Number(order))) {
      project.order = Number(order);
    }
    if (isPublished !== undefined) project.isPublished = Boolean(isPublished);
    if (!project.name && project.title) {
      project.name = project.title;
    }
    await project.save();

    // 7. Return updated project
    return NextResponse.json(
      {
        message: "Project updated successfully",
        project: {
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
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("UPDATE PROJECT ERROR:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;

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

    // 3. Find profile
    const profile = await Profile.findOne({ userId: auth.userId });
    if (!profile) {
      return NextResponse.json(
        { message: "Profile not found" },
        { status: 404 }
      );
    }

    // 4. Delete project
    const result = await Project.deleteOne({
      _id: projectId,
      profileId: profile._id,
    });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { message: "Project not found" },
        { status: 404 }
      );
    }

    // 5. Success response
    return NextResponse.json(
      { message: "Project deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE PROJECT ERROR:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
