"use client";
import { useState } from "react";
export default function LoginPage() {
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/login/", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }) });
    if (res.ok) window.location.href = "/admin/";
    else setMsg("Invalid credentials. In local development use the documented dev login; in production set ADMIN_EMAIL and ADMIN_PASSWORD.");
  }
  const input = "mt-1 w-full rounded-lg border border-[#e5ddcb] bg-white px-3 py-2.5";
  return (
    <div className="wrap py-16 max-w-md">
      <h1 className="font-display text-4xl font-bold">Editor sign in</h1>
      <form onSubmit={submit} className="grid gap-4 mt-8 rounded-3xl border border-[#e5ddcb] bg-white p-6">
        <label className="text-sm font-semibold">Email<input name="email" type="email" required className={input} /></label>
        <label className="text-sm font-semibold">Password<input name="password" type="password" required className={input} /></label>
        <button className="bg-[#b98a2f] hover:bg-[#9a7424] text-white font-semibold px-6 py-3 rounded-xl">Sign in</button>
        {msg && <p role="alert" className="text-sm text-red-700">{msg}</p>}
      </form>
    </div>
  );
}
