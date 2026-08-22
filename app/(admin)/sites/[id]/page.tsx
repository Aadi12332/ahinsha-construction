"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft, Building2, CalendarDays, CreditCard, IndianRupee,
  Loader2, Plus, ReceiptIndianRupee, TrendingDown, Wallet,
} from "lucide-react";
import { inr } from "@/lib/data";

type Ledger = {
  site: {
    id: string; name: string; client: string; location: string;
    contract: number; received: number; spent: number; status: "Active" | "Completed";
  };
  received: number;
  spent: number;
  balance: number;
  pending: number;
  transactions: Array<{
    id: string; date: string; type: "Payment" | "Expense";
    description: string; reference: string; amount: number; category?: string;
  }>;
};

export default function SiteLedgerPage() {
  const params = useParams<{ id: string }>();
  const [data, setData] = useState<Ledger | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch(`/api/sites/${params.id}/ledger`, { cache: "no-store" });
    const json = await res.json();
    if (!res.ok) setError(json.message || "Unable to load ledger.");
    else setData(json);
    setLoading(false);
  }

  useEffect(() => { if (params.id) load(); }, [params.id]);

  if (loading) {
    return <div className="flex min-h-[50vh] items-center justify-center text-slate-500"><Loader2 className="mr-2 animate-spin" /> Loading site ledger...</div>;
  }

  if (error || !data) {
    return <div><Link href="/sites" className="btn-secondary"><ArrowLeft size={16}/> Back to Sites</Link><div className="card mt-5 p-8 text-red-600">{error || "Site not found."}</div></div>;
  }

  const { site } = data;
  const receivedPercent = site.contract ? Math.round((data.received / site.contract) * 100) : 0;

  return (
    <div>
      <Link href="/sites" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-500">
        <ArrowLeft size={16}/> Back to Sites
      </Link>

      <div className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-brand-50 p-3 text-brand-500"><Building2 size={22}/></div>
            <div>
              <h1 className="text-3xl font-bold">{site.name}</h1>
              <p className="mt-1 text-slate-500">{site.client} • {site.location}</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Link href={`/expenses?siteId=${site.id}`} className="btn-secondary"><Plus size={16}/> Add Expense</Link>
          <Link href={`/payments?siteId=${site.id}`} className="btn-primary"><CreditCard size={16}/> Record Payment</Link>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <div className="card p-5"><p className="text-sm text-slate-500">Contract</p><p className="mt-2 text-xl font-bold">{inr(site.contract)}</p></div>
        <div className="card p-5"><p className="text-sm text-slate-500">Received</p><p className="mt-2 text-xl font-bold text-emerald-600">{inr(data.received)}</p></div>
        <div className="card p-5"><p className="text-sm text-slate-500">Total Spent</p><p className="mt-2 text-xl font-bold text-red-600">{inr(data.spent)}</p></div>
        <div className="card p-5"><p className="text-sm text-slate-500">Cash Balance</p><p className={`mt-2 text-xl font-bold ${data.balance >= 0 ? "text-brand-500" : "text-red-600"}`}>{inr(data.balance)}</p></div>
        <div className="card p-5"><p className="text-sm text-slate-500">Client Pending</p><p className="mt-2 text-xl font-bold text-amber-600">{inr(data.pending)}</p></div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="card p-5">
          <div className="flex items-center gap-2"><Wallet size={18} className="text-brand-500"/><h2 className="font-bold">Financial summary</h2></div>
          <div className="mt-5 space-y-4">
            <div><div className="flex justify-between text-sm"><span className="text-slate-500">Collection</span><span className="font-semibold">{receivedPercent}%</span></div><div className="mt-2 h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand-500" style={{width:`${Math.min(100, receivedPercent)}%`}}/></div></div>
            <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-400">Available after expenses</p><p className="mt-1 text-2xl font-bold">{inr(data.balance)}</p></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-emerald-50 p-3"><CreditCard size={16} className="text-emerald-600"/><p className="mt-2 text-xs text-emerald-600">Payments</p><p className="font-bold text-emerald-700">{data.transactions.filter(t=>t.type==="Payment").length}</p></div>
              <div className="rounded-xl bg-red-50 p-3"><TrendingDown size={16} className="text-red-600"/><p className="mt-2 text-xs text-red-600">Expenses</p><p className="font-bold text-red-700">{data.transactions.filter(t=>t.type==="Expense").length}</p></div>
            </div>
          </div>
        </div>

        <div className="card overflow-hidden xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div><h2 className="font-bold">Site Ledger</h2><p className="text-sm text-slate-500">All receipts and expenses for this site.</p></div>
            <ReceiptIndianRupee size={20} className="text-slate-400"/>
          </div>
          <div className="divide-y divide-slate-100">
            {data.transactions.length === 0 && <div className="p-8 text-center text-sm text-slate-500">No transactions yet.</div>}
            {data.transactions.map((t) => (
              <div key={t.id} className="flex items-center gap-4 p-4">
                <div className={`rounded-xl p-2.5 ${t.type==="Payment" ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}>
                  {t.type==="Payment" ? <CreditCard size={17}/> : <ReceiptIndianRupee size={17}/>}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{t.description}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-400"><CalendarDays size={12}/>{t.date} • {t.reference}</p>
                </div>
                <p className={`text-sm font-bold ${t.type==="Payment" ? "text-emerald-600" : "text-red-600"}`}>
                  {t.type==="Payment" ? "+" : "-"}{inr(t.amount)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
