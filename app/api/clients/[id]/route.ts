import { NextResponse } from "next/server";
import { clientStore, type Client } from "@/lib/clients";

type Context = { params: { id: string } };

export async function PATCH(request: Request, { params }: Context) {
  const client = clientStore.find((item) => item.id === params.id);
  if (!client) return NextResponse.json({ message: "Client not found." }, { status: 404 });

  const body = (await request.json()) as Partial<Client>;
  const name = body.name?.trim();
  if (!name) return NextResponse.json({ message: "Client name is required." }, { status: 400 });
  if (clientStore.some((item) => item.id !== client.id && item.name.toLowerCase() === name.toLowerCase())) {
    return NextResponse.json({ message: "A client with this name already exists." }, { status: 409 });
  }

  Object.assign(client, { name, phone: body.phone?.trim() || "", email: body.email?.trim() || "", address: body.address?.trim() || "" });
  return NextResponse.json(client);
}

export async function DELETE(_request: Request, { params }: Context) {
  const index = clientStore.findIndex((client) => client.id === params.id);
  if (index === -1) return NextResponse.json({ message: "Client not found." }, { status: 404 });
  clientStore.splice(index, 1);
  return new NextResponse(null, { status: 204 });
}