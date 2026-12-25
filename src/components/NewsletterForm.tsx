"use client";
import { useState } from "react";
export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMsg("");
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/newsletter/", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: fd.get("email"), country: fd.get("country"), topics: fd.get("topics"), consent: fd.get("consent") === "on" }) });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    setMsg(res.ok ? "Subscribed. Your preferences are saved and every email will carry an unsubscribe link." : (data.error || "Something went wrong. Please try again."));
    if (res.ok) (e.target as HTMLFormElement).reset();
  }
  return (
    <form onSubmit={submit} className={compact ? "flex flex-col gap-3" : "grid gap-3 sm:grid-cols-[1fr_auto]"}>
      <div className="grid gap-3">
        <label className="text-sm font-semibold">Email address
          <input name="email" type="email" required placeholder="you@example.com" className="mt-1 w-full rounded-lg border border-[#e5ddcb] bg-white px-3 py-2.5 text-[#0d1b2a]" />
        </label>
        {!compact && (
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="text-sm font-semibold">Country edition
              <select name="country" className="mt-1 w-full rounded-lg border border-[#e5ddcb] bg-white px-3 py-2.5 text-[#0d1b2a]">
                <option value="">Global</option><option>United States</option><option>United Kingdom</option><option>Canada</option><option>Australia</option>
              </select>
            </label>
            <label className="text-sm font-semibold">Topics
              <select name="topics" className="mt-1 w-full rounded-lg border border-[#e5ddcb] bg-white px-3 py-2.5 text-[#0d1b2a]">
                <option>All topics</option><option>Buying and mortgages</option><option>Investing</option><option>Renting and landlords</option><option>Market insights</option><option>Home design</option>
              </select>
            </label>
          </div>
        )}
        <label className="flex gap-2 text-xs leading-relaxed opacity-90">
          <input name="consent" type="checkbox" required className="mt-0.5" />
          <span>I consent to receive the newsletter by email. I can unsubscribe at any time.</span>
        </label>
      </div>
      <button disabled={busy} className="self-start bg-[#b98a2f] hover:bg-[#9a7424] disabled:opacity-60 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors">
        {busy ? "Saving..." : "Subscribe free"}
      </button>
      {msg && <p role="status" className="text-sm font-medium sm:col-span-2">{msg}</p>}
    </form>
  );
}
