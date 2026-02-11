import { NextResponse } from "next/server";

import { connectDB } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";
import Profile from "@/lib/models/Profile";
import User from "@/lib/models/User";

export async function PATCH(req: Request) {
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
      name,
      username,
      email,
      headline,
      location,
      website,
      isPublic,
      education,
      experience,
    } = body;

    // 3. Connect DB
    await connectDB();

    // 4. Load user + profile
    const user = await User.findById(auth.userId);
    const profile = await Profile.findOne({ userId: auth.userId });

    if (!user || !profile) {
      return NextResponse.json(
        { message: "Profile not found" },
        { status: 404 }
      );
    }

    // 5. Check for unique username/email (if changed)
    const nextUsername = username?.toLowerCase().trim();
    const nextEmail = email?.toLowerCase().trim();

    if (nextUsername && nextUsername !== user.username) {
      const exists = await User.exists({
        username: nextUsername,
        _id: { $ne: user._id },
      });
      if (exists) {
        return NextResponse.json(
          { message: "Username already in use" },
          { status: 409 }
        );
      }
    }

    if (nextEmail && nextEmail !== user.email) {
      const exists = await User.exists({
        email: nextEmail,
        _id: { $ne: user._id },
      });
      if (exists) {
        return NextResponse.json(
          { message: "Email already in use" },
          { status: 409 }
        );
      }
    }

    // 6. Update user
    if (name) user.name = name;
    if (nextUsername) user.username = nextUsername;
    if (nextEmail) user.email = nextEmail;
    await user.save();

    // 7. Update profile
    if (name) profile.name = name;
    if (nextUsername) profile.username = nextUsername;
    if (nextEmail) profile.email = nextEmail;
    if (headline !== undefined) profile.headline = headline;
    if (location !== undefined) profile.location = location;
    if (website !== undefined) profile.website = website;
    if (isPublic !== undefined) profile.isPublic = Boolean(isPublic);
    if (Array.isArray(education)) profile.education = education;
    if (Array.isArray(experience)) profile.experience = experience;
    await profile.save();

    // 8. Success response
    return NextResponse.json(
      {
        message: "Profile updated",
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
    console.error("PROFILE UPDATE ERROR:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
