"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { HardHat, LockKeyhole, Mail } from "lucide-react";
import { login } from "@/components/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("adityaj698@gmail.com");
  const [password, setPassword] = useState("Aditya@123");
  const [error, setError] = useState("");
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (login(email, password)) {
      localStorage.setItem("ahinsha_email", email);
      router.push("/dashboard");
    } else setError("Invalid email or password.");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-5">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
        <div className="hidden bg-brand-600 p-10 text-white md:flex md:flex-col md:justify-between">
          <div>
                 <img
  src="/images/ac-logo.png"
  alt="Ahinsha Construction"
  className="w-[120px] mb-5 bg-white p-2 rounded-xl"
/>
            <h1 className="text-4xl font-bold">Ahinsha Construction</h1>
            <p className="mt-4 text-brand-100">
              Manage sites, client receipts and every rupee spent on
              construction.
            </p>
          </div>
          <p className="text-sm text-brand-100">
            Billing Management • Internal Admin Panel
          </p>
        </div>
        <form onSubmit={submit} className="p-7 md:p-10">
          <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
          <p className="mt-1 text-sm text-slate-500">
            Sign in to your admin account.
          </p>
          <div className="mt-7">
            <label className="label">Email</label>
            <div className="relative">
              <Mail
                className="absolute left-3 top-3 text-slate-400"
                size={18}
              />
              <input
                className="input pl-10"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="label">Password</label>
            <div className="relative">
              <LockKeyhole
                className="absolute left-3 top-3 text-slate-400"
                size={18}
              />
              <input
                type="password"
                className="input pl-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          {error && (
            <p className="mt-3 rounded-lg bg-red-50 p-2 text-sm text-red-600">
              {error}
            </p>
          )}
          <button className="btn-primary mt-6 w-full">Sign in</button>
          <Link
            href="/forgot-password"
            className="mt-4 block text-center text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            Forgot password?
          </Link>
          <div className="mt-6 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
            <b>Demo credentials:</b>
            <br />
            adityaj698@gmail.com / Aditya@123
          </div>
        </form>
      </div>
    </div>
  );
}
