import { NextResponse } from "next/server";
import { addExpense, expenses } from "@/lib/data";

export async function GET(request: Request) {
  const siteId = new URL(request.url).searchParams.get("siteId");
  return NextResponse.json({ expenses: siteId ? expenses.filter((e) => e.siteId === siteId) : expenses });
}

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.siteId || !body.date || !body.amount || !body.description) {
    return NextResponse.json({ message: "siteId, date, amount and description are required." }, { status: 400 });
  }
  const expense = addExpense({
    siteId: String(body.siteId),
    date: String(body.date),
    category: String(body.category ?? "Other"),
    description: String(body.description),
    vendor: String(body.vendor ?? ""),
    amount: Number(body.amount),
  });
  return NextResponse.json({ expense }, { status: 201 });
}
