import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ahinsha Construction | Billing Management",
  description: "Construction site billing, expenses and client payment management.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}