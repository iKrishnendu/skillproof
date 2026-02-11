import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";
import Profile from "@/lib/models/Profile";
import { signToken } from "@/lib/jwt";
import { registerSchema } from "@/lib/validators/auth";

export async function POST(req: Request) {
  try {
    // 1. Read request body
    const body = await req.json();

    // 2. Validate input
    const result = registerSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { message: "Invalid input" },
        { status: 400 }
      );
    }

    const { name, email, username, password } = result.data;

    // 3. Connect to database
    await connectDB();

    // 4. Normalize + generate username if missing
    const normalizedEmail = email.toLowerCase().trim();
    const normalizedUsername =
      username?.toLowerCase().trim() ||
      (await generateUniqueUsername(name, normalizedEmail));

    // 5. Check existing user
    const userExists = await User.findOne({
      $or: [{ email: normalizedEmail }, { username: normalizedUsername }],
    });

    if (userExists) {
      return NextResponse.json(
        { message: "Email or username already exists" },
        { status: 409 }
      );
    }

    // 6. Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // 7. Create user
    const user = await User.create({
      name,
      email: normalizedEmail,
      username: normalizedUsername,
      password: hashedPassword,
    });

    // 8. Create public profile
    await Profile.create({
      userId: user._id,
      name,
      username: normalizedUsername,
      email: normalizedEmail,
      headline: "",
      location: "",
      website: "",
      isPublic: true,
      education: [],
      experience: [],
    });

    // 9. Generate token
    const token = signToken({ userId: user._id.toString() });

    // 10. Success response
    return NextResponse.json(
      {
        message: "Registration successful",
        token,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("REGISTER ERROR:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

async function generateUniqueUsername(
  name: string,
  email: string
): Promise<string> {
  // Create a simple base from name or email
  const base =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "")
      .slice(0, 12) ||
    email.split("@")[0].toLowerCase().replace(/[^a-z0-9]+/g, "");

  let candidate = base || "user";
  let counter = 0;

  // Ensure uniqueness by checking existing users
  while (await User.exists({ username: candidate })) {
    counter += 1;
    candidate = `${base || "user"}${counter}`;
  }

  return candidate;
}
