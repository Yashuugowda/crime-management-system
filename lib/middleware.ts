import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";

export const authMiddleware = (request: NextRequest) => {
  const token = request.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const payload = verifyToken(token);

  if (!payload) {
    return NextResponse.json(
      { error: "Invalid token" },
      { status: 401 }
    );
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("userId", payload.userId);
  requestHeaders.set("userRole", payload.role);
  requestHeaders.set("userEmail", payload.email);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
};

export const roleMiddleware = (allowedRoles: string[]) => {
  return (request: NextRequest) => {
    const role = request.headers.get("userRole");

    if (!role || !allowedRoles.includes(role)) {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    return NextResponse.next();
  };
};
