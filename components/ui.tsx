import { LucideIcon } from "lucide-react";

export function StatCard({ title, value, icon: Icon, note }: { title: string; value: string; icon: LucideIcon; note?: string }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
          {note && <p className="mt-1 text-xs text-slate-400">{note}</p>}
        </div>
        <div className="rounded-xl bg-brand-50 p-3 text-brand-600"><Icon size={20} /></div>
      </div>
    </div>
  );
}

export function Progress({ value }: { value: number }) {
  return <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand-500" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>;
}

export function Badge({ children, tone = "orange" }: { children: React.ReactNode; tone?: "orange" | "green" | "slate" }) {
  const cls = tone === "green" ? "bg-emerald-50 text-emerald-700" : tone === "slate" ? "bg-slate-100 text-slate-600" : "bg-brand-50 text-brand-700";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${cls}`}>{children}</span>;
}