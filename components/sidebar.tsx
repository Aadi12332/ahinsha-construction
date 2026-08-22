"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Receipt,
  WalletCards,
  Users,
  Settings,
  LogOut,
  HardHat,
} from "lucide-react";
import { logout } from "./auth";

const nav = [
  ["/dashboard", "Dashboard", LayoutDashboard],
  ["/sites", "Sites", Building2],
  ["/expenses", "Expenses", Receipt],
  ["/payments", "Client Payments", WalletCards],
  ["/clients", "Clients", Users],
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 bg-white lg:flex lg:flex-col">
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
        <div className="">
          <img
            src="/images/ac-logo.png"
            alt="Ahinsha Construction"
            className="w-[100px]"
          />
        </div>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {nav.map(([href, label, Icon]) => (
          <Link
            key={href as string}
            href={href as string}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${path === href ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-50"}`}
          >
            <Icon size={18} />
            {label as string}
          </Link>
        ))}
      </nav>
      <div className="border-t border-slate-100 p-4">
        {/* <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"><Settings size={18}/> Settings</button> */}
        <button
          onClick={logout}
          className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  );
}
