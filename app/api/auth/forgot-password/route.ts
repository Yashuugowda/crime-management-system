import { prisma } from "@/lib/prisma";
import { generateOTP, getOTPExpiryTime } from "@/lib/otp";
import { sendResetPasswordEmail } from "@/lib/email";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { error: "If email exists, OTP will be sent" },
        { status: 200 }
      );
    }

    // Generate OTP
    const otp = generateOTP();
    const expiresAt = getOTPExpiryTime();

    // Delete existing OTP for this user
    await prisma.otp.deleteMany({
      where: {
        userId: user.id,
        type: "RESET_PASSWORD",
      },
    });

    // Create new OTP
    await prisma.otp.create({
      data: {
        userId: user.id,
        code: otp,
        type: "RESET_PASSWORD",
        expiresAt,
      },
    });

    // Send email
    await sendResetPasswordEmail(email, otp);

    return NextResponse.json(
      {
        message: "If email exists, OTP will be sent",
        userId: user.id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
