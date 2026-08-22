"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  Building2,
  CreditCard,
  ReceiptIndianRupee,
  TrendingDown,
  Wallet,
} from "lucide-react";
import { sites, expenses, payments, inr } from "@/lib/data";
import { StatCard, Progress, Badge } from "@/components/ui";

function getGreeting() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    return "Good morning";
  }

  if (hour >= 12 && hour < 17) {
    return "Good afternoon";
  }

  if (hour >= 17 && hour < 24) {
    return "Good evening";
  }

  return "Good night";
}

function getNameFromEmail() {
  if (typeof window === "undefined") {
    return "Admin";
  }

  const email = localStorage.getItem("ahinsha_email");

  if (!email) {
    return "Admin";
  }

  const username = email.split("@")[0];

  if (!username) {
    return "Admin";
  }

  // adityaj698 -> adityaj
  // aditya.jain -> Aditya
  // aditya_jain -> Aditya
  // aditya -> Aditya
  const name = username
    .split(/[._-]/)[0]
    .replace(/[0-9]+$/, "");

  return name
    ? name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()
    : "Admin";
}

export default function Dashboard() {
  const [greeting, setGreeting] = useState("Good morning");
  const [userName, setUserName] = useState("Admin");

  useEffect(() => {
    setGreeting(getGreeting());
    setUserName(getNameFromEmail());
  }, []);

  const totalContract = sites.reduce((a, s) => a + s.contract, 0);
  const received = sites.reduce((a, s) => a + s.received, 0);
  const spent = sites.reduce((a, s) => a + s.spent, 0);
  const balance = received - spent;

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-3xl font-bold tracking-tight">
          {greeting}, {userName} 👋
        </h1>

        <p className="mt-1 text-slate-500">
          Here’s the financial pulse of your construction sites.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Contract Value"
          value={inr(totalContract)}
          icon={Building2}
          note={`${sites.length} active/completed sites`}
        />

        <StatCard
          title="Client Received"
          value={inr(received)}
          icon={CreditCard}
          note={`${Math.round(
            (received / totalContract) * 100,
          )}% of contract value`}
        />

        <StatCard
          title="Total Expenses"
          value={inr(spent)}
          icon={TrendingDown}
          note="Across all sites"
        />

        <StatCard
          title="Available Balance"
          value={inr(balance)}
          icon={Wallet}
          note="Received minus expenses"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="card xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h2 className="font-bold">Site financial overview</h2>
              <p className="text-sm text-slate-500">
                Track money received vs. money spent.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {sites.map((s) => (
              <div key={s.id} className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold">{s.name}</p>
                    <p className="text-xs text-slate-400">
                      {s.client} • {s.location}
                    </p>
                  </div>

                  <Badge
                    tone={s.status === "Completed" ? "green" : "orange"}
                  >
                    {s.status}
                  </Badge>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-slate-400">Contract</p>
                    <p className="font-semibold">{inr(s.contract)}</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">Received</p>
                    <p className="font-semibold text-emerald-600">
                      {inr(s.received)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">Spent</p>
                    <p className="font-semibold text-red-600">
                      {inr(s.spent)}
                    </p>
                  </div>
                </div>

                <div className="mt-3">
                  <Progress value={(s.spent / s.received) * 100} />

                  <p className="mt-1 text-right text-xs text-slate-400">
                    {Math.round((s.spent / s.received) * 100)}% of received
                    amount spent
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="border-b border-slate-100 p-5">
            <h2 className="font-bold">Recent activity</h2>
          </div>

          <div className="divide-y divide-slate-100">
            {[
              ...payments.map((p) => ({ ...p, type: "Payment" })),
              ...expenses.map((e) => ({ ...e, type: "Expense" })),
            ]
              .sort((a, b) => b.date.localeCompare(a.date))
              .slice(0, 6)
              .map((x: any) => (
                <div key={x.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`rounded-lg p-2 ${
                        x.type === "Payment"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-brand-50 text-brand-600"
                      }`}
                    >
                      {x.type === "Payment" ? (
                        <CreditCard size={16} />
                      ) : (
                        <ReceiptIndianRupee size={16} />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">
                        {x.type === "Payment"
                          ? "Client payment received"
                          : x.description}
                      </p>

                      <p className="text-xs text-slate-400">{x.date}</p>
                    </div>

                    <p
                      className={`text-sm font-bold ${
                        x.type === "Payment"
                          ? "text-emerald-600"
                          : "text-red-600"
                      }`}
                    >
                      {x.type === "Payment" ? "+" : "-"}
                      {inr(x.amount)}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}