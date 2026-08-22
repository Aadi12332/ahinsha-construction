"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";
import { isLoggedIn, login } from "@/components/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  useEffect(() => {
    if (isLoggedIn()) {
      router.replace("/dashboard");
    }
  }, [router]);

  function submit(e: React.FormEvent) {
    e.preventDefault();

    if (login(email, password)) {
      localStorage.setItem("ahinsha_email", email);
      router.replace("/dashboard");
    } else {
      setError("Invalid email or password.");
    }
  }

  if (isLoggedIn()) return null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-5">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl bg-white md:grid-cols-2">
        <div className="hidden bg-brand-600 p-10 text-white md:flex md:flex-col md:justify-between">
          <div>
            <img
              src="/images/ac-logo.png"
              alt="Ahinsha Construction"
              className="mb-5 w-[120px] rounded-lg bg-white p-3"
            />

            <h1 className="text-4xl font-bold">
              Ahinsha <br /> Construction
            </h1>

            <p className="mt-4 text-brand-100">
              Manage sites, client receipts and every rupee spent on
              construction.
            </p>
          </div>

          <p className="text-sm text-brand-100">
            • Billing Management <br /> • Internal Admin Panel
          </p>
        </div>

        <form onSubmit={submit} className="p-7 md:p-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Welcome back
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Sign in to your admin account.
          </p>

          {/* Email */}
          <div className="mt-7">
            <label className="label">Email</label>

            <div className="relative">
              <Mail
                className="absolute left-3 top-3 text-slate-400"
                size={18}
              />

              <input
                type="email"
                required
                className="input pl-10"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="Enter your email"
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
                type={showPassword ? "text" : "password"}
                required
                className="input pl-10 pr-11"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter your password"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-2 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="mt-3 rounded-lg bg-red-50 p-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn-primary mt-6 w-full"
          >
            Sign in
          </button>

          <Link
            href="/forgot-password"
            className="mt-4 block text-center text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            Forgot password?
          </Link>
        </form>
      </div>
    </div>
  );
}