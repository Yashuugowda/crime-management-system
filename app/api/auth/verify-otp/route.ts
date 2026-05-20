import { prisma } from "@/lib/prisma";
import { isOTPExpired } from "@/lib/otp";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { userId, otp } = await request.json();

    if (!userId || !otp) {
      return NextResponse.json(
        { error: "User ID and OTP are required" },
        { status: 400 }
      );
    }

    // Find OTP record
    const otpRecord = await prisma.otp.findUnique({
      where: { userId },
    });

    if (!otpRecord) {
      return NextResponse.json(
        { error: "OTP not found" },
        { status: 404 }
      );
    }

    // Check if OTP is expired
    if (isOTPExpired(otpRecord.expiresAt)) {
      return NextResponse.json(
        { error: "OTP has expired" },
        { status: 400 }
      );
    }

    // Check if OTP is already used
    if (otpRecord.used) {
      return NextResponse.json(
        { error: "OTP has already been used" },
        { status: 400 }
      );
    }

    // Check if OTP matches
    if (otpRecord.code !== otp) {
      return NextResponse.json(
        { error: "Invalid OTP" },
        { status: 400 }
      );
    }

    // Mark OTP as used and verify email
    await prisma.otp.update({
      where: { userId },
      data: { used: true },
    });

    await prisma.user.update({
      where: { id: userId },
      data: { emailVerified: true },
    });

    return NextResponse.json(
      { message: "Email verified successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
