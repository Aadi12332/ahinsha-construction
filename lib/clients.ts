import { sites } from "./data";

export type Client = {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  linkedSite?: string;
};

const initialClients: Client[] = Array.from(
  new Map(
    sites.map((site, index) => [
      site.client,
      {
        id: `C${String(index + 1).padStart(3, "0")}`,
        name: site.client,
        phone: "",
        email: "",
        address: site.location,
        linkedSite: site.name,
      },
    ]),
  ).values(),
);

const globalStore = globalThis as typeof globalThis & {
  __ahinshaClients?: Client[];
};

export const clientStore = globalStore.__ahinshaClients ?? initialClients;
globalStore.__ahinshaClients = clientStore;

export function nextClientId() {
  return `C${String(clientStore.length + 1).padStart(3, "0")}`;
}