import { NextResponse } from "next/server";

import { connectDB } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import Profile from "@/lib/models/Profile";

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

    // 3. Find profile
    const profile = await Profile.findOne({
      userId: auth.userId,
    }).lean();

    if (!profile) {
      return NextResponse.json(
        { message: "Profile not found" },
        { status: 404 }
      );
    }

    // 4. Return profile
    return NextResponse.json(
      {
        profile: {
          id: profile._id.toString(),
          name: profile.name,
          username: profile.username,
          email: profile.email,
          headline: profile.headline || "",
          location: profile.location || "",
          website: profile.website || "",
          isPublic: profile.isPublic !== false,
          education: profile.education || [],
          experience: profile.experience || [],
          updatedAt: profile.updatedAt,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PROFILE ME ERROR:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
