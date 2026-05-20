import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { generateOTP, getOTPExpiryTime } from "@/lib/otp";
import { sendVerificationEmail } from "@/lib/email";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { fullName, email, password, confirmPassword } = await request.json();

    // Validation
    if (!fullName || !email || !password || !confirmPassword) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: "Passwords do not match" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user (inactive)
    const user = await prisma.user.create({
      data: {
        email,
        fullName,
        password: hashedPassword,
        role: "USER",
        emailVerified: false,
      },
    });

    // Generate and save OTP
    const otp = generateOTP();
    const expiresAt = getOTPExpiryTime();

    await prisma.otp.create({
      data: {
        userId: user.id,
        code: otp,
        type: "VERIFICATION",
        expiresAt,
      },
    });

    // Send verification email
    const emailSent = await sendVerificationEmail(email, otp);

    if (!emailSent) {
      // Clean up if email fails
      await prisma.user.delete({ where: { id: user.id } });
      return NextResponse.json(
        { error: "Failed to send verification email" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: "Signup successful! Please verify your email.",
        userId: user.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
