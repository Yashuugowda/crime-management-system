import { prisma } from "@/lib/prisma";
import { generateOTP, getOTPExpiryTime } from "@/lib/otp";
import { sendVerificationEmail } from "@/lib/email";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { userId, email } = await request.json();

    if (!userId || !email) {
      return NextResponse.json(
        { error: "User ID and email are required" },
        { status: 400 }
      );
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Generate new OTP
    const otp = generateOTP();
    const expiresAt = getOTPExpiryTime();

    // Delete old OTP
    await prisma.otp.deleteMany({
      where: { userId },
    });

    // Create new OTP
    await prisma.otp.create({
      data: {
        userId,
        code: otp,
        type: "VERIFICATION",
        expiresAt,
      },
    });

    // Send email
    const emailSent = await sendVerificationEmail(email, otp);

    if (!emailSent) {
      return NextResponse.json(
        { error: "Failed to send OTP" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "OTP sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Resend OTP error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
