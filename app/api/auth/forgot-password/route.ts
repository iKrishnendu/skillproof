import { NextResponse } from "next/server";
import crypto from "crypto";

import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";
import { sendPasswordResetEmail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    // 1. Read request body
    const body = await req.json();
    const { email } = body;

    // 2. Basic validation
    if (!email) {
      return NextResponse.json(
        { message: "Email is required" },
        { status: 400 }
      );
    }

    // 3. Connect database
    await connectDB();

    // 4. Find user
    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    // 5. Always respond success (avoid user enumeration)
    if (!user) {
      return NextResponse.json(
        { message: "If an account exists, a reset link was sent" },
        { status: 200 }
      );
    }

    // 6. Create reset token
    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");

    // 7. Store token + expiry
    user.resetTokenHash = tokenHash;
    user.resetTokenExpires = new Date(Date.now() + 1000 * 60 * 30);
    await user.save();

    // 8. Send email
    const appUrl = process.env.APP_URL || "http://localhost:3000";
    const resetUrl = `${appUrl}/reset-password?token=${rawToken}`;
    await sendPasswordResetEmail({ to: user.email, resetUrl });

    // 9. Success response
    return NextResponse.json(
      {
        message: "If an account exists, a reset link was sent",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("FORGOT PASSWORD ERROR:", error);

    return NextResponse.json(
      {
        message:
          error instanceof Error &&
          error.message.toLowerCase().includes("smtp")
            ? "Email service is not configured"
            : "Internal server error",
      },
      { status: 500 }
    );
  }
}
