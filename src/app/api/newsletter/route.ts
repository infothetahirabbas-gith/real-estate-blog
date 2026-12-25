import crypto from "node:crypto";
import { getDb } from "@/lib/db";
export async function POST(req: Request) {
  const { email, country, topics, consent } = await req.json().catch(() => ({}));
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  if (!consent) return Response.json({ error: "Consent is required to subscribe." }, { status: 400 });
  const db = getDb();
  const token = crypto.randomBytes(24).toString("hex");
  db.prepare(`INSERT INTO subscribers (email, country, topics, consent_at, token, status) VALUES (?, ?, ?, ?, ?, 'active')
    ON CONFLICT(email) DO UPDATE SET country=excluded.country, topics=excluded.topics, consent_at=excluded.consent_at, status='active'`)
    .run(email.toLowerCase(), country || "", topics || "", new Date().toISOString(), token);
  return Response.json({ ok: true });
}
export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("unsubscribe");
  if (!token) return Response.json({ error: "Missing token" }, { status: 400 });
  const info = getDb().prepare("UPDATE subscribers SET status='unsubscribed' WHERE token = ?").run(token);
  return new Response(info.changes ? "You are unsubscribed. Sorry to see you go." : "Unsubscribe link not recognised.", { headers: { "Content-Type": "text/plain" } });
}
