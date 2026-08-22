"use client";
import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, ShieldCheck } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("adityaj698@gmail.com");
  const [sent, setSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/forgot-password", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ email }) });
    const data = await res.json();
    if (res.ok) { setOtp(data.otp); setSent(true); setMessage(data.message); } else setMessage(data.message);
  }

  return <div className="flex min-h-screen items-center justify-center bg-slate-950 p-5">
    <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
      <Link href="/login" className="inline-flex items-center gap-2 text-sm text-slate-500"><ArrowLeft size={16}/> Back to login</Link>
      <div className="mt-7 rounded-2xl bg-brand-50 p-3 text-brand-600 w-fit"><ShieldCheck size={24}/></div>
      <h1 className="mt-5 text-2xl font-bold">Reset password</h1>
      <p className="mt-1 text-sm text-slate-500">Enter your admin email and we'll generate an OTP.</p>
      <form onSubmit={submit} className="mt-6">
        <label className="label">Email</label><div className="relative"><Mail className="absolute left-3 top-3 text-slate-400" size={18}/><input className="input pl-10" value={email} onChange={e=>setEmail(e.target.value)}/></div>
        <button className="btn-primary mt-4 w-full">Send OTP</button>
      </form>
      {message && <p className="mt-4 text-sm text-slate-600">{message}</p>}
      {sent && <div className="mt-4 rounded-2xl border border-brand-200 bg-brand-50 p-5 text-center"><p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Development OTP</p><p className="mt-1 text-4xl font-black tracking-[0.35em] text-brand-700">{otp}</p><p className="mt-2 text-xs text-brand-700">In production, return this only through your secure OTP service.</p><Link href={`/reset-password?email=${encodeURIComponent(email)}&otp=${otp}`} className="btn-primary mt-4">Continue</Link></div>}
    </div>
  </div>;
}