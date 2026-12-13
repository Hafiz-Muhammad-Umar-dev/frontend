import { NextResponse } from "next/server";
import { verifyCredentials, createSessionToken } from "@/lib/auth";

// Simple in-memory rate limiter for login
const loginAttempts = new Map<string, { count: number; lockoutUntil: number }>();

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "unknown";
    const now = Date.now();
    const record = loginAttempts.get(ip);

    if (record && record.lockoutUntil > now) {
      const waitSecs = Math.ceil((record.lockoutUntil - now) / 1000);
      return NextResponse.json(
        { error: `Too many failed login attempts. Please try again in ${waitSecs} seconds.` },
        { status: 429 }
      );
    }

    const { username, password } = await req.json();

    if (!verifyCredentials(username, password)) {
      const current = record ? record.count + 1 : 1;
      const lockoutUntil = current >= 5 ? now + 60 * 1000 : 0; // 1 min lockout after 5 fails
      loginAttempts.set(ip, { count: current, lockoutUntil });

      return NextResponse.json(
        { error: "Invalid username or password" },
        { status: 401 }
      );
    }

    // Reset attempts on success
    loginAttempts.delete(ip);

    const token = createSessionToken();

    const response = NextResponse.json({ success: true, message: "Logged in successfully" });
    response.cookies.set({
      name: "impression_admin_session",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 24 * 60 * 60, // 24 hours
    });

    return response;
  } catch (err) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
