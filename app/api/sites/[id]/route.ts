import { NextResponse } from "next/server";
import { deleteSite, getSiteById, updateSite } from "@/lib/data";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Ctx) {
  const { id } = await context.params;
  const site = getSiteById(id);
  if (!site) return NextResponse.json({ message: "Site not found." }, { status: 404 });
  return NextResponse.json({ site });
}

export async function PATCH(request: Request, context: Ctx) {
  const { id } = await context.params;
  const body = await request.json();
  const site = updateSite(id, {
    ...(body.name !== undefined && { name: String(body.name) }),
    ...(body.client !== undefined && { client: String(body.client) }),
    ...(body.location !== undefined && { location: String(body.location) }),
    ...(body.contract !== undefined && { contract: Number(body.contract) }),
    ...(body.status !== undefined && { status: body.status === "Completed" ? "Completed" : "Active" }),
  });
  if (!site) return NextResponse.json({ message: "Site not found." }, { status: 404 });
  return NextResponse.json({ site });
}

export async function DELETE(_request: Request, context: Ctx) {
  const { id } = await context.params;
  if (!deleteSite(id)) return NextResponse.json({ message: "Site not found." }, { status: 404 });
  return NextResponse.json({ message: "Site and linked ledger entries deleted." });
}
