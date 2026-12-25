import { getDb } from "@/lib/db";
export async function POST(req: Request) {
  const { name, email, subject, message } = await req.json().catch(() => ({}));
  if (!name || !email || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
    return Response.json({ error: "Complete all fields with a valid email." }, { status: 400 });
  getDb().prepare("INSERT INTO contact_messages (name, email, subject, message, created_at) VALUES (?, ?, ?, ?, ?)")
    .run(String(name).slice(0, 200), String(email).slice(0, 200), String(subject || "").slice(0, 200), String(message).slice(0, 5000), new Date().toISOString());
  return Response.json({ ok: true });
}
