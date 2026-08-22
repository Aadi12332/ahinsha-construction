import { NextResponse } from "next/server";
import { addPayment, payments } from "@/lib/data";

export async function GET(request: Request) {
  const siteId = new URL(request.url).searchParams.get("siteId");
  return NextResponse.json({ payments: siteId ? payments.filter((p) => p.siteId === siteId) : payments });
}

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.siteId || !body.date || !body.amount) {
    return NextResponse.json({ message: "siteId, date and amount are required." }, { status: 400 });
  }
  const payment = addPayment({
    siteId: String(body.siteId),
    date: String(body.date),
    amount: Number(body.amount),
    mode: String(body.mode ?? "Bank Transfer"),
    reference: String(body.reference ?? ""),
  });
  return NextResponse.json({ payment }, { status: 201 });
}
