import crypto from "crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE = "impression_admin_session";
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin1122";
const SESSION_SECRET = process.env.SESSION_SECRET || "impression-super-secret-key-2026";

export function verifyCredentials(user: string, pass: string): boolean {
  return user === ADMIN_USERNAME && pass === ADMIN_PASSWORD;
}

export function createSessionToken(): string {
  const payload = {
    user: ADMIN_USERNAME,
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  };
  const data = JSON.stringify(payload);
  const signature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(data)
    .digest("hex");
  return Buffer.from(JSON.stringify({ data, signature })).toString("base64");
}

export function verifySessionToken(token?: string): boolean {
  if (!token) return false;
  try {
    const decoded = JSON.parse(Buffer.from(token, "base64").toString("utf8"));
    const { data, signature } = decoded;
    const expectedSig = crypto
      .createHmac("sha256", SESSION_SECRET)
      .update(data)
      .digest("hex");
    if (signature !== expectedSig) return false;

    const payload = JSON.parse(data);
    if (payload.exp < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}

export function isAdminAuthenticated(): boolean {
  try {
    const cookieStore = cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE);
    return verifySessionToken(sessionCookie?.value);
  } catch {
    return false;
  }
}
