import crypto from "node:crypto";
import { cookies } from "next/headers";
const secret = () => process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD || "dev-only-secret";
export function makeSession(email: string) {
  const payload = Buffer.from(JSON.stringify({ email, exp: Date.now() + 1000 * 60 * 60 * 12 })).toString("base64url");
  const sig = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}
export async function currentAdmin(): Promise<string | null> {
  const c = (await cookies()).get("admin_session")?.value;
  if (!c) return null;
  const [payload, sig] = c.split(".");
  if (!payload || !sig) return null;
  const expected = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return data.exp > Date.now() ? data.email : null;
  } catch { return null; }
}
export function checkCredentials(email: string, password: string) {
  const envEmail = process.env.ADMIN_EMAIL;
  const envPass = process.env.ADMIN_PASSWORD;
  if (!envEmail || !envPass) {
    // Development defaults only; production login stays disabled until env is set.
    if (process.env.NODE_ENV === "production") return false;
    return email === "admin@example.com" && password === "change-me";
  }
  return email === envEmail && password === envPass;
}
