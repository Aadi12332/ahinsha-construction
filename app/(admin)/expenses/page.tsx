"use client";
import { useState } from "react";
import { Plus, ReceiptIndianRupee, Search } from "lucide-react";
import { expenses, sites, inr } from "@/lib/data";

export default function ExpensesPage() {
  const [q, setQ] = useState("");
  const [show, setShow] = useState(false);
const filtered = expenses.filter((e) => {
  const siteName =
    sites.find((s) => s.id === e.siteId)?.name?.toLowerCase() ?? "";

  const search = q.toLowerCase().trim();

  const amount = String(e.amount);
  const formattedAmount = inr(e.amount).toLowerCase();
  const date = e.date.toLowerCase();
  const category = e.category.toLowerCase();
  const description = e.description.toLowerCase();
  const vendor = e.vendor.toLowerCase();

  return (
    siteName.includes(search) ||
    amount.includes(search) ||
    formattedAmount.includes(search) ||
    category.includes(search) ||
    date.includes(search) ||
    description.includes(search) ||
    vendor.includes(search)
  );
});
  return (
    <div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold">Daily Expenses</h1>
          <p className="mt-1 text-slate-500">
            Record every material, labour and site expense.
          </p>
        </div>
        <button onClick={() => setShow(true)} className="btn-primary">
          <Plus size={18} /> Add Expense
        </button>
      </div>
      <div className="card mt-6 overflow-hidden">
        <div className="border-b border-slate-100 p-4">
         <div className="relative max-w-xl">
  <Search
    className="absolute left-3 top-3 text-slate-400"
    size={18}
  />

  <input
    className="input pl-10"
    placeholder="Search site, amount, category, date..."
    value={q}
    onChange={(e) => setQ(e.target.value)}
  />

  {q && (
    <button
      type="button"
      onClick={() => setQ("")}
      className="absolute right-3 top-2.5 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
    >
      ✕
    </button>
  )}
</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-4">Date</th>
                <th className="p-4">Site</th>
                <th className="p-4">Category</th>
                <th className="p-4">Description</th>
                <th className="p-4">Vendor</th>
                <th className="p-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50">
                  <td className="p-4">{e.date}</td>
                  <td className="p-4 font-medium">
                    {sites.find((s) => s.id === e.siteId)?.name}
                  </td>
                  <td className="p-4">
                    <span className="rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                      {e.category}
                    </span>
                  </td>
                  <td className="p-4">{e.description}</td>
                  <td className="p-4 text-slate-500">{e.vendor}</td>
                  <td className="p-4 text-right font-bold text-red-600">
                    -{inr(e.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-5">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex justify-between">
              <div>
                <h2 className="text-xl font-bold">Add Expense</h2>
                <p className="text-sm text-slate-500">
                  Create a site expense entry.
                </p>
              </div>
              <button onClick={() => setShow(false)} className="text-slate-400">
                ✕
              </button>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div>
                <label className="label">Site</label>
                <select className="input">
                  {sites.map((s) => (
                    <option key={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Date</label>
                <input
                  type="date"
                  className="input"
                  defaultValue="2026-08-22"
                />
              </div>
              <div>
                <label className="label">Category</label>
                <input
                  className="input"
                  placeholder="Type or add category"
                />
              </div>
              <div>
                <label className="label">Amount</label>
                <input className="input" placeholder="₹ 0" />
              </div>
              <div className="md:col-span-2">
                <label className="label">Description</label>
                <textarea
                  className="input min-h-24"
                  placeholder="What was purchased or paid?"
                />
              </div>
              <div className="md:col-span-2">
                <label className="label">Vendor / Payee</label>
                <input className="input" placeholder="Vendor name" />
              </div>
            </div>
            <button
              onClick={() => setShow(false)}
              className="btn-primary mt-5 w-full"
            >
              <ReceiptIndianRupee size={17} /> Save Expense
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
