import { NextResponse } from "next/server";
import { createSite, sites } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ sites });
}

export async function POST(request: Request) {
  const body = await request.json();
  const required = ["name", "client", "location", "contract", "status"];
  for (const key of required) {
    if (body[key] === undefined || body[key] === "") {
      return NextResponse.json({ message: `${key} is required.` }, { status: 400 });
    }
  }

  const site = createSite({
    name: String(body.name),
    client: String(body.client),
    location: String(body.location),
    contract: Number(body.contract),
    received: Number(body.received ?? 0),
    spent: Number(body.spent ?? 0),
    status: body.status === "Completed" ? "Completed" : "Active",
  });

  return NextResponse.json({ site }, { status: 201 });
}
