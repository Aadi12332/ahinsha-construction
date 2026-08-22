import { NextResponse } from "next/server";
import { getSiteLedger } from "@/lib/data";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const ledger = getSiteLedger(id);
  if (!ledger) return NextResponse.json({ message: "Site not found." }, { status: 404 });
  return NextResponse.json(ledger);
}
