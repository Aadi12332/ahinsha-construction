"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "./sidebar";
import { isLoggedIn } from "./auth";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  useEffect(() => { if (!isLoggedIn()) router.replace("/login"); }, [router]);
  if (!isLoggedIn()) return null;
  return <><Sidebar/><main className="min-h-screen lg:pl-64"><div className="mx-auto max-w-7xl p-5 md:p-8">{children}</div></main></>;
}