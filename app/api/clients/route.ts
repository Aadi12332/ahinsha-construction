import { NextResponse } from "next/server";
import { clientStore, nextClientId, type Client } from "@/lib/clients";

export async function GET() {
  return NextResponse.json(clientStore);
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<Client>;
  const name = body.name?.trim();

  if (!name) return NextResponse.json({ message: "Client name is required." }, { status: 400 });
  if (clientStore.some((client) => client.name.toLowerCase() === name.toLowerCase())) {
    return NextResponse.json({ message: "A client with this name already exists." }, { status: 409 });
  }

  const client: Client = { id: nextClientId(), name, phone: body.phone?.trim() || "", email: body.email?.trim() || "", address: body.address?.trim() || "" };
  clientStore.push(client);
  return NextResponse.json(client, { status: 201 });
}