export type Site = {
  id: string;
  name: string;
  client: string;
  location: string;
  contract: number;
  received: number;
  spent: number;
  status: "Active" | "Completed";
};

export type Expense = {
  id: string;
  siteId: string;
  date: string;
  category: string;
  description: string;
  vendor: string;
  amount: number;
};

export type Payment = {
  id: string;
  siteId: string;
  date: string;
  amount: number;
  mode: string;
  reference: string;
};

export const sites: Site[] = [
  { id: "S001", name: "Sharma Residence", client: "Rakesh Sharma", location: "Indore", contract: 1850000, received: 1120000, spent: 785000, status: "Active" },
  { id: "S002", name: "Mehta Commercial", client: "Amit Mehta", location: "Bhopal", contract: 3250000, received: 2100000, spent: 1685000, status: "Active" },
  { id: "S003", name: "Patel Villa", client: "Neha Patel", location: "Ujjain", contract: 2450000, received: 2450000, spent: 2290000, status: "Completed" },
];

export const expenses: Expense[] = [
  { id: "E001", siteId: "S001", date: "2026-08-21", category: "Cement", description: "UltraTech cement - 80 bags", vendor: "Shree Building Mart", amount: 35200 },
  { id: "E002", siteId: "S001", date: "2026-08-20", category: "Labour", description: "Masonry labour - weekly", vendor: "Raju Labour Team", amount: 48500 },
  { id: "E003", siteId: "S002", date: "2026-08-21", category: "Steel", description: "TMT bars - 1.2 ton", vendor: "Arihant Steel", amount: 81200 },
  { id: "E004", siteId: "S002", date: "2026-08-19", category: "Electrical", description: "Wiring and conduits", vendor: "Sharma Electricals", amount: 27400 },
  { id: "E005", siteId: "S003", date: "2026-08-18", category: "Tiles", description: "Floor tiles", vendor: "Classic Ceramics", amount: 62500 },
];

export const payments: Payment[] = [
  { id: "P001", siteId: "S001", date: "2026-08-18", amount: 250000, mode: "Bank Transfer", reference: "UTR874392" },
  { id: "P002", siteId: "S002", date: "2026-08-15", amount: 500000, mode: "Bank Transfer", reference: "UTR874811" },
  { id: "P003", siteId: "S003", date: "2026-07-28", amount: 350000, mode: "Cheque", reference: "CHQ-1198" },
];

export const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

// Server-side demo store for CRUD APIs. Replace with DB/Prisma in production.
export function getSiteById(id: string) {
  return sites.find((s) => s.id === id);
}

export function createSite(input: Omit<Site, "id">): Site {
  const id = `S${String(sites.length + 1).padStart(3, "0")}`;
  const site = { id, ...input };
  sites.push(site);
  return site;
}

export function updateSite(id: string, input: Partial<Omit<Site, "id">>): Site | null {
  const site = getSiteById(id);
  if (!site) return null;
  Object.assign(site, input);
  return site;
}

export function deleteSite(id: string): boolean {
  const index = sites.findIndex((s) => s.id === id);
  if (index < 0) return false;
  sites.splice(index, 1);
  for (let i = expenses.length - 1; i >= 0; i--) {
    if (expenses[i].siteId === id) expenses.splice(i, 1);
  }
  for (let i = payments.length - 1; i >= 0; i--) {
    if (payments[i].siteId === id) payments.splice(i, 1);
  }
  return true;
}

export function getSiteLedger(siteId: string) {
  const site = getSiteById(siteId);
  if (!site) return null;

  const siteExpenses = expenses.filter((e) => e.siteId === siteId);
  const sitePayments = payments.filter((p) => p.siteId === siteId);

  const received = sitePayments.reduce((sum, p) => sum + p.amount, 0);
  const spent = siteExpenses.reduce((sum, e) => sum + e.amount, 0);

  const transactions = [
    ...sitePayments.map((p) => ({
      id: p.id, date: p.date, type: "Payment" as const,
      description: `Client payment — ${p.mode}`,
      reference: p.reference, amount: p.amount,
    })),
    ...siteExpenses.map((e) => ({
      id: e.id, date: e.date, type: "Expense" as const,
      description: e.description, reference: e.vendor, amount: e.amount,
      category: e.category,
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  return {
    site,
    received,
    spent,
    balance: received - spent,
    pending: Math.max(0, site.contract - received),
    transactions,
  };
}

export function addExpense(input: Omit<Expense, "id">): Expense {
  const id = `E${String(expenses.length + 1).padStart(3, "0")}`;
  const expense = { id, ...input };
  expenses.push(expense);
  return expense;
}

export function addPayment(input: Omit<Payment, "id">): Payment {
  const id = `P${String(payments.length + 1).padStart(3, "0")}`;
  const payment = { id, ...input };
  payments.push(payment);
  return payment;
}

