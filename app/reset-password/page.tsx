"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";

function ResetPasswordForm() {
  const params = useSearchParams();
  const router = useRouter();
  const [otp, setOtp] = useState(params.get("otp") || "");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 6 || password !== confirm) { setMsg("Passwords must match and be at least 6 characters."); return; }
    const res = await fetch("/api/auth/reset-password", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ email: params.get("email"), otp, password })});
    const data = await res.json(); setMsg(data.message);
    if (res.ok) setTimeout(()=>router.push("/login"), 800);
  }
  return <div className="flex min-h-screen items-center justify-center bg-slate-950 p-5"><div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
    <h1 className="text-2xl font-bold">Set new password</h1><p className="mt-1 text-sm text-slate-500">Verify the OTP and choose a new password.</p>
    <form onSubmit={submit} className="mt-6 space-y-4">
      <div><label className="label">OTP</label><input className="input text-center tracking-[0.4em]" value={otp} onChange={e=>setOtp(e.target.value)}/></div>
      <div><label className="label">New password</label><input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)}/></div>
      <div><label className="label">Confirm password</label><input type="password" className="input" value={confirm} onChange={e=>setConfirm(e.target.value)}/></div>
      <button className="btn-primary w-full">Reset password</button>
    </form>
    {msg && <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">{msg}</p>}
    <Link href="/login" className="mt-4 block text-center text-sm text-brand-600">Back to login</Link>
  </div></div>;
}

export default function ResetPassword() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-slate-950 p-5 text-white">Loading...</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}