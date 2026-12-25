"use client";
import { useState } from "react";
export default function ContactForm() {
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/contact/", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: fd.get("name"), email: fd.get("email"), subject: fd.get("subject"), message: fd.get("message") }) });
    setMsg(res.ok ? "Message received. Thank you, we read every submission." : "Please complete all fields with a valid email.");
    if (res.ok) (e.target as HTMLFormElement).reset();
  }
  const input = "mt-1 w-full rounded-lg border border-[#e5ddcb] bg-white px-3 py-2.5";
  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="text-sm font-semibold">Your name<input name="name" required className={input} /></label>
        <label className="text-sm font-semibold">Email<input name="email" type="email" required className={input} /></label>
      </div>
      <label className="text-sm font-semibold">Subject
        <select name="subject" className={input}><option>Correction</option><option>Write for us</option><option>Advertising</option><option>Partnership</option><option>Accessibility</option><option>Other</option></select>
      </label>
      <label className="text-sm font-semibold">Message<textarea name="message" required rows={6} className={input} /></label>
      <button className="justify-self-start bg-[#b98a2f] hover:bg-[#9a7424] text-white font-semibold px-6 py-3 rounded-xl transition-colors">Send message</button>
      {msg && <p role="status" className="text-sm font-medium">{msg}</p>}
    </form>
  );
}
