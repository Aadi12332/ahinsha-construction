"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus, Search, MapPin, Users, IndianRupee, Pencil, Trash2,
  Eye, X, Building2, Loader2,
} from "lucide-react";
import { sites, inr, Site } from "@/lib/data";
import { Badge, Progress } from "@/components/ui";

type FormState = {
  name: string;
  client: string;
  location: string;
  contract: string;
  status: "Active" | "Completed";
};

const emptyForm: FormState = {
  name: "", client: "", location: "", contract: "", status: "Active",
};

export default function SitesPage() {
  const [items, setItems] = useState<Site[]>(sites);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Site | null>(null);
  const [deleting, setDeleting] = useState<Site | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function refresh() {
    setLoading(true);
    try {
      const res = await fetch("/api/sites", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setItems(data.sites);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, []);

  function openAdd() {
    setEditing(null);
    setForm(emptyForm);
    setError("");
    setOpen(true);
  }

  function openEdit(site: Site) {
    setEditing(site);
    setForm({
      name: site.name,
      client: site.client,
      location: site.location,
      contract: String(site.contract),
      status: site.status,
    });
    setError("");
    setOpen(true);
  }

  async function saveSite(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const res = await fetch(editing ? `/api/sites/${editing.id}` : "/api/sites", {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          contract: Number(form.contract),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Unable to save site.");
        return;
      }
      setOpen(false);
      await refresh();
    } finally {
      setSaving(false);
    }
  }

  async function removeSite() {
    if (!deleting) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/sites/${deleting.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Unable to delete site.");
        return;
      }
      setDeleting(null);
      await refresh();
    } finally {
      setSaving(false);
    }
  }

  const filtered = items.filter((s) =>
    (s.name + " " + s.client + " " + s.location)
      .toLowerCase()
      .includes(q.toLowerCase()),
  );

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold">Construction Sites</h1>
          <p className="mt-1 text-slate-500">
            Manage budgets, clients and site-level finances.
          </p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus size={18} /> Add Site
        </button>
      </div>

      <div className="card mt-6 p-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input
            className="input pl-10"
            placeholder="Search sites, clients..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
      </div>

      {loading && (
        <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
          <Loader2 size={16} className="animate-spin" /> Loading sites...
        </div>
      )}

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {filtered.map((s) => {
          const spendPercent = s.received > 0 ? (s.spent / s.received) * 100 : 0;
          return (
            <div className="card p-5" key={s.id}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-brand-50 p-2 text-brand-500">
                      <Building2 size={18} />
                    </div>
                    <h2 className="font-bold">{s.name}</h2>
                  </div>
                  <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
                    <Users size={14} /> {s.client}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                    <MapPin size={14} /> {s.location}
                  </p>
                </div>

                <Badge tone={s.status === "Completed" ? "green" : "orange"}>
                  {s.status}
                </Badge>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Contract</p>
                  <p className="mt-1 font-bold">{inr(s.contract)}</p>
                </div>
                <div className="rounded-xl bg-emerald-50 p-3">
                  <p className="text-xs text-emerald-600">Received</p>
                  <p className="mt-1 font-bold text-emerald-700">{inr(s.received)}</p>
                </div>
                <div className="rounded-xl bg-red-50 p-3">
                  <p className="text-xs text-red-500">Spent</p>
                  <p className="mt-1 font-bold text-red-700">{inr(s.spent)}</p>
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex justify-between text-xs text-slate-500">
                  <span>Spend vs received</span>
                  <span>{Math.round(spendPercent)}%</span>
                </div>
                <Progress value={spendPercent} />
              </div>

              <div className="mt-4 grid grid-cols-[1fr_auto_auto] gap-2">
                <Link href={`/sites/${s.id}`} className="btn-primary">
                  <Eye size={16} /> View site ledger
                </Link>
                <button
                  onClick={() => openEdit(s)}
                  className="btn-secondary px-3"
                  title="Edit site"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => setDeleting(s)}
                  className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-white px-3 text-red-600 hover:bg-red-50"
                  title="Delete site"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="card mt-5 p-10 text-center text-slate-500">
          No sites found.
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <form onSubmit={saveSite} className="w-full max-w-xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div>
                <h2 className="text-xl font-bold">{editing ? "Edit Site" : "Add New Site"}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {editing ? "Update site and contract information." : "Create a new construction site."}
                </p>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
                <X size={20} />
              </button>
            </div>

            <div className="grid gap-4 p-6 md:grid-cols-2">
              <div>
                <label className="label">Site name *</label>
                <input required className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Sharma Residence" />
              </div>
              <div>
                <label className="label">Client *</label>
                <input required className="input" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} placeholder="Client name" />
              </div>
              <div>
                <label className="label">Location *</label>
                <input required className="input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="City / area" />
              </div>
              <div>
                <label className="label">Contract amount *</label>
                <div className="relative">
                  <IndianRupee size={16} className="absolute left-3 top-3 text-slate-400" />
                  <input required min="0" type="number" className="input pl-9" value={form.contract} onChange={(e) => setForm({ ...form, contract: e.target.value })} placeholder="0" />
                </div>
              </div>
              <div>
                <label className="label">Status</label>
                <select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as FormState["status"] })}>
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            {error && <p className="mx-6 rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</p>}

            <div className="flex justify-end gap-3 border-t border-slate-100 p-6">
              <button type="button" onClick={() => setOpen(false)} className="btn-secondary">Cancel</button>
              <button disabled={saving} className="btn-primary">
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
                {editing ? "Update Site" : "Create Site"}
              </button>
            </div>
          </form>
        </div>
      )}

      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2 size={20} />
            </div>
            <h2 className="mt-4 text-xl font-bold">Delete {deleting.name}?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              This will permanently remove the site and its linked demo expenses/payments from the current server store.
            </p>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setDeleting(null)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={removeSite} disabled={saving} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700">
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                Delete Site
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
