"use client";

import { useEffect, useState } from "react";
import { Building2, Mail, MapPin, Pencil, Phone, Plus, Search, Trash2, X } from "lucide-react";
import type { Client } from "@/lib/clients";

type ClientForm = Omit<Client, "id" | "linkedSite">;
const emptyForm: ClientForm = { name: "", phone: "", email: "", address: "" };

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState<ClientForm>(emptyForm);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/clients")
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load clients.");
        setClients(await response.json());
      })
      .catch((reason: Error) => setError(reason.message))
      .finally(() => setLoading(false));
  }, []);

  function openCreateModal() {
    setEditingClient(null);
    setForm(emptyForm);
    setError("");
    setIsModalOpen(true);
  }

  function openEditModal(client: Client) {
    setEditingClient(client);
    setForm({ name: client.name, phone: client.phone, email: client.email, address: client.address });
    setError("");
    setIsModalOpen(true);
  }

  function closeModal() {
    if (!saving) setIsModalOpen(false);
  }

  async function saveClient(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const response = await fetch(editingClient ? `/api/clients/${editingClient.id}` : "/api/clients", {
      method: editingClient ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      setError(data.message || "Unable to save client.");
      setSaving(false);
      return;
    }
    setClients((current) => editingClient ? current.map((client) => client.id === data.id ? data : client) : [...current, data]);
    setSaving(false);
    setIsModalOpen(false);
  }

  async function deleteClient(client: Client) {
    if (!window.confirm(`Delete ${client.name}? This cannot be undone.`)) return;
    const response = await fetch(`/api/clients/${client.id}`, { method: "DELETE" });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      setError(data.message || "Unable to delete client.");
      return;
    }
    setClients((current) => current.filter((item) => item.id !== client.id));
  }

  const filteredClients = clients.filter((client) =>
    `${client.name} ${client.phone} ${client.email} ${client.address}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center"><div><h1 className="text-3xl font-bold">Clients</h1><p className="mt-1 text-slate-500">Client directory linked with construction sites.</p></div><button onClick={openCreateModal} className="btn-primary"><Plus size={18} /> Add Client</button></div>
      <div className="card mt-6 p-4"><div className="relative max-w-md"><Search className="absolute left-3 top-3 text-slate-400" size={18} /><input className="input pl-10" placeholder="Search clients..." value={query} onChange={(event) => setQuery(event.target.value)} /></div></div>
      {error && !isModalOpen && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</p>}
      {loading ? <p className="mt-8 text-center text-sm text-slate-500">Loading clients...</p> : filteredClients.length === 0 ? <div className="card mt-5 p-10 text-center text-sm text-slate-500">No clients found.</div> : <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filteredClients.map((client) => <ClientCard key={client.id} client={client} onEdit={openEditModal} onDelete={deleteClient} />)}</div>}

      {isModalOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-5" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}><div role="dialog" aria-modal="true" aria-labelledby="client-modal-title" className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"><div className="flex items-start justify-between"><div><h2 id="client-modal-title" className="text-xl font-bold">{editingClient ? "Edit Client" : "Add Client"}</h2><p className="mt-1 text-sm text-slate-500">Keep contact and billing details in one place.</p></div><button aria-label="Close" onClick={closeModal} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><X size={19} /></button></div><form onSubmit={saveClient} className="mt-5 space-y-4"><div><label className="label" htmlFor="client-name">Client name</label><input id="client-name" required autoFocus className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Rakesh Sharma" /></div><div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="client-phone">Phone number</label><input id="client-phone" type="tel" className="input" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="+91 98765 43210" /></div><div><label className="label" htmlFor="client-email">Email</label><input id="client-email" type="email" className="input" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="client@example.com" /></div></div><div><label className="label" htmlFor="client-address">Address</label><textarea id="client-address" rows={3} className="input resize-none" value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} placeholder="Full billing or site address" /></div>{error && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-600">{error}</p>}<div className="flex gap-3 pt-2"><button type="button" onClick={closeModal} className="btn-secondary flex-1">Cancel</button><button disabled={saving} className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-60">{saving ? "Saving..." : editingClient ? "Save Changes" : "Add Client"}</button></div></form></div></div>}
    </div>
  );
}

function ClientCard({ client, onEdit, onDelete }: { client: Client; onEdit: (client: Client) => void; onDelete: (client: Client) => void }) {
  const initials = client.name.split(" ").map((part) => part[0]).join("").slice(0, 2);
  return <div className="card p-5"><div className="flex items-start justify-between gap-3"><div className="flex items-center gap-3"><div className="rounded-full bg-brand-100 p-3 font-bold text-brand-700">{initials}</div><div><h2 className="font-bold">{client.name}</h2><p className="text-sm text-slate-500">{client.address || "Address not added"}</p></div></div><div className="flex gap-1"><button aria-label={`Edit ${client.name}`} title="Edit client" onClick={() => onEdit(client)} className="rounded-lg p-2 text-slate-400 hover:bg-brand-50 hover:text-brand-600"><Pencil size={16} /></button><button aria-label={`Delete ${client.name}`} title="Delete client" onClick={() => onDelete(client)} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={16} /></button></div></div><div className="mt-5 space-y-2 rounded-xl bg-slate-50 p-4 text-sm">{client.linkedSite && <p className="flex items-center gap-2 font-semibold"><Building2 size={15} />{client.linkedSite}</p>}<p className="flex items-center gap-2 text-slate-600"><Phone size={15} />{client.phone || "Phone not added"}</p><p className="flex items-center gap-2 text-slate-600"><Mail size={15} />{client.email || "Email not added"}</p><p className="flex items-center gap-2 text-slate-600"><MapPin size={15} />{client.address || "Address not added"}</p></div><button onClick={() => onEdit(client)} className="btn-secondary mt-4 w-full"><Pencil size={16} /> Edit client</button></div>;
}