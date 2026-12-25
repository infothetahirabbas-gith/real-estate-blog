import { checkCredentials, makeSession } from "@/lib/auth";
export async function POST(req: Request) {
  const { email, password } = await req.json().catch(() => ({}));
  if (!checkCredentials(email || "", password || "")) return Response.json({ error: "Invalid credentials." }, { status: 401 });
  return Response.json({ ok: true }, { headers: { "Set-Cookie": `admin_session=${makeSession(email)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=43200` } });
}
