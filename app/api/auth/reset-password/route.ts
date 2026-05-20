import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { isOTPExpired } from "@/lib/otp";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { userId, otp, newPassword, confirmPassword } = await request.json();

    // Validation
    if (!userId || !otp || !newPassword || !confirmPassword) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        { error: "Passwords do not match" },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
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

    // Hash new password
    const hashedPassword = await hashPassword(newPassword);

    // Update password and mark OTP as used
    await prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });

    await prisma.otp.update({
      where: { userId },
      data: { used: true },
    });

    return NextResponse.json(
      { message: "Password reset successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Reset password error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
